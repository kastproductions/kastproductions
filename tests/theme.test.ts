/*
 * The visual world every page wears, as the browser receives it.
 *
 * ADR-0013 keeps one light theme. A reader whose system asks for dark mode
 * gets the same page, so the stylesheet the export ships must hold no second
 * theme: no `dark` class, no dark colour scheme, and no rule that answers a
 * dark system preference. The one family, Archivo, which sets headings,
 * spine labels and reading text at three widths, loads from the export
 * itself, because a request to Google at runtime is a request a reader did
 * not agree to, and must carry every Lithuanian letter, because half the
 * site is written in Lithuanian. There are no mono strings.
 *
 * Every assertion reads the emitted export: the HTML of every page and the
 * stylesheets that HTML links.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "bun:test";
import { chrome, references } from "../src/content";
import {
  everyPage,
  exportRoot,
  linkHrefs,
  localeOf,
  metaContents,
  readExport,
  siteUrl,
} from "./export";

/* Every stylesheet any page links, read once. A page that links none is a
 * page with no world, which is a failure. */
function stylesheets(): Map<string, string> {
  const sheets = new Map<string, string>();
  for (const file of everyPage) {
    const hrefs = linkHrefs(readExport(file), "stylesheet");
    if (hrefs.length === 0) {
      throw new Error(`${file} links no stylesheet.`);
    }
    for (const href of hrefs) {
      if (!sheets.has(href)) sheets.set(href, readExport(href.replace(/^\//, "")));
    }
  }
  return sheets;
}

const sheets = stylesheets();
const css = [...sheets.values()].join("\n");

test("the stylesheet holds no dark theme", () => {
  /* The class that turned the variables over, and the variant built on it. */
  expect(css).not.toMatch(/\.dark\b/);
  /* A colour scheme of dark tells the browser to draw its own controls and
   * scrollbars dark on a light page. */
  expect(css).not.toMatch(/color-scheme:\s*dark/);
  /* A rule that answers a dark system preference is a second theme. */
  expect(css).not.toMatch(/prefers-color-scheme:\s*dark/);
});

for (const file of everyPage) {
  test(`${file} sets no element in the dark theme`, () => {
    const classes = [...readExport(file).matchAll(/\bclass="([^"]*)"/g)].flatMap(([, value]) =>
      value.split(/\s+/),
    );
    expect(classes).not.toContain("dark");
  });
}

/* One @font-face rule as the stylesheet states it. */
type FontFace = { family: string; weight: string; src: string[]; ranges: [number, number][] };

/* Every @font-face in every stylesheet, with each `src` resolved against the
 * stylesheet that states it, the way a browser resolves it. */
function fontFaces(): FontFace[] {
  return [...sheets].flatMap(([href, sheet]) => [...sheet.matchAll(/@font-face\s*{([^}]*)}/g)].map(([, body]) => {
    const value = (name: string) =>
      new RegExp(`${name}:\\s*([^;]+)`).exec(body)?.[1].trim().replace(/^["']|["']$/g, "") ?? "";
    const ranges = value("unicode-range")
      .split(",")
      .filter(Boolean)
      .map((range): [number, number] => {
        /* A range is `U+start-end`, one code point, or a wildcard such as
         * `U+??`, which stands for every value its question marks can take. */
        const [start, end] = range.trim().replace(/^U\+/i, "").split("-");
        if (end === undefined && start.includes("?")) {
          return [parseInt(start.replaceAll("?", "0"), 16), parseInt(start.replaceAll("?", "F"), 16)];
        }
        return [parseInt(start, 16), parseInt(end ?? start, 16)];
      });
    return {
      family: value("font-family"),
      weight: value("font-weight"),
      src: [...body.matchAll(/url\(([^)]+)\)/g)].map(([, url]) => {
        const resolved = new URL(url.replace(/^["']|["']$/g, ""), `${siteUrl}${href}`);
        return resolved.origin === siteUrl ? resolved.pathname : resolved.href;
      }),
      ranges,
    };
  }));
}

const faces = fontFaces();

for (const family of ["Archivo"]) {
  test(`${family} loads from the export`, () => {
    const own = faces.filter((face) => face.family === family);
    expect(own.length).toBeGreaterThan(0);
    for (const face of own) {
      for (const src of face.src) {
        /* A file the export holds, never a URL on another host. */
        expect(src).toStartWith("/");
        expect(existsSync(join(exportRoot, decodeURIComponent(src)))).toBe(true);
      }
    }
  });
}

test("no page and no stylesheet asks Google for a font", () => {
  for (const file of everyPage) {
    expect(readExport(file)).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  }
  expect(css).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
});

/* Every letter Lithuanian adds to the Latin alphabet, in both cases. */
const lithuanianLetters = "ąčęėįšųūžĄČĘĖĮŠŲŪŽ";

for (const family of ["Archivo"]) {
  test(`${family} carries every Lithuanian letter and every letter of every reference's name`, () => {
    /* The face is a variable font, so one face per subset carries every
     * weight and width. A letter outside every range they state falls to another face,
     * and a heading set half in one face and half in another reads as a
     * fault. */
    const own = faces.filter((face) => face.family === family);
    const covered = (code: number) =>
      own.some((face) => face.ranges.some(([start, end]) => code >= start && code <= end));
    const letters = [...lithuanianLetters, ...references.flatMap(({ name }) => [...name])];
    expect(letters.filter((letter) => !covered(letter.codePointAt(0) ?? 0))).toEqual([]);
  });
}

test("no page sets a mono string, and no stylesheet loads a mono face", () => {
  /* ADR-0010 and ADR-0013: the strings a machine wrote are gone from the
   * offer, and every word on the page is a person's. */
  for (const file of everyPage) {
    const classes = [...readExport(file).matchAll(/\bclass="([^"]*)"/g)].flatMap(([, value]) =>
      value.split(/\s+/),
    );
    expect(classes).not.toContain("font-mono");
  }
  expect(faces.filter((face) => /mono/i.test(face.family))).toEqual([]);
});

test("the browser chrome takes the paper colour the manifest states", () => {
  /* A phone tints its toolbar with the theme colour and paints the splash
   * screen with the manifest's colours. Three places, one paper. */
  const manifest = JSON.parse(readExport("manifest.webmanifest")) as {
    theme_color: string;
    background_color: string;
  };
  for (const file of everyPage) {
    expect(metaContents(readExport(file), "theme-color")).toEqual([manifest.theme_color]);
  }
  expect(manifest.background_color).toBe(manifest.theme_color);
  /* The page colour, which globals.css states as --paper: white. */
  expect(manifest.theme_color.toLowerCase()).toBe("#ffffff");
});

/* A colour written straight into a class or a style, rather than read from a
 * theme token: a hex value, or a colour function, in an arbitrary value. */
const statedColour = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color-mix)\(/i;

for (const file of everyPage) {
  test(`${file} states no colour outside the theme tokens`, () => {
    /* An ornament is read like the rest of the page: an SVG paints with a
     * token class or `currentColor`, so a fill, a stroke or a stop colour
     * written as a value is a colour outside the tokens. */
    const document = readExport(file);
    const painted = [...document.matchAll(/\b(fill|stroke|stop-color|color)="([^"]*)"/g)].map(
      ([, , value]) => value,
    );
    expect(painted.filter((value) => statedColour.test(value))).toEqual([]);
    const classes = [...document.matchAll(/\bclass="([^"]*)"/g)].flatMap(([, value]) =>
      value.split(/\s+/).filter((name) => name.includes("[")),
    );
    const styles = [...document.matchAll(/\bstyle="([^"]*)"/g)].map(([, value]) => value);
    expect(classes.filter((name) => statedColour.test(name))).toEqual([]);
    expect(styles.filter((value) => statedColour.test(value))).toEqual([]);
  });
}

for (const file of everyPage) {
  test(`${file} opens with a skip link to its main content`, () => {
    const document = readExport(file);
    /* The first link in the body is the first stop of the Tab key. The
     * framework writes an empty hidden element before it, which takes no
     * focus. */
    const body = /<body\b[^>]*>[\s\S]*?(<a\b[^>]*>[\s\S]*?<\/a>)/.exec(document);
    expect(body?.[1]).toMatch(/href="#main"/);
    expect(body?.[1]).toContain(chrome[localeOf(file)].skip);
    expect(document).toMatch(/<main\b[^>]*\bid="main"/);
  });

  test(`${file} draws no illustration`, () => {
    /* ADR-0013: the pages carry no drawn pictures. The one SVG a page may
     * hold is an icon built with lucide-react: one of its own, or the
     * checker's tick (`CheckTick`), which its factory draws. The binders
     * are set in markup, not drawn. */
    const svgs = readExport(file).match(/<svg\b[^>]*>/g) ?? [];
    for (const tag of svgs) {
      expect(tag).toMatch(/\bclass="[^"]*\blucide\b/);
    }
  });
}
