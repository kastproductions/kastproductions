/*
 * The Ledger's anti-slop rules (ADR-0011, spec "Rules"), where the built
 * HTML can show them.
 *
 * The owner called the last design generated-looking, and the audit named
 * the tells: rounded cards on soft shadows, pill badges and buttons, a
 * centred hero, tinted bands. Breaking one of these rules is a bug, so the
 * rules a page's markup can carry are held here, on every page: no rounded
 * corner and no shadow, the hero heading set flush left, at most one
 * full-bleed colour block (the closing trial), and a range of numbers set
 * with an en dash. The home page closes on that block, and its hero
 * artefact says it is an example and names the person who checked it;
 * `tests/examples.test.ts` holds every other artefact to the same.
 *
 * Every assertion reads the emitted export, never a component.
 */
import { expect, test } from "bun:test";
import { chrome, founder, homeOf } from "../src/content";
import { decodeEntities, everyPage, fileFor, linkHrefs, mainOf, readExport } from "./export";

/* Every class name a document sets, scripts left out. */
function classesOf(html: string): string[] {
  return [...html.replace(/<script\b[\s\S]*?<\/script>/g, "").matchAll(/\bclass="([^"]*)"/g)].flatMap(
    ([, value]) => value.split(/\s+/).filter(Boolean),
  );
}

/* A utility with its variants stripped: `md:hover:rounded-lg` is `rounded-lg`. */
const utility = (name: string) => name.split(":").at(-1) ?? name;

for (const file of everyPage) {
  test(`${file} rounds no corner and lifts nothing on a shadow`, () => {
    const classes = classesOf(readExport(file)).map(utility);
    expect(classes.filter((name) => /^rounded(-|$)/.test(name))).toEqual([]);
    expect(classes.filter((name) => /^shadow(-|$)/.test(name))).toEqual([]);
  });
}

/* The markup of one section of a page's main, by its id. */
function sectionOf(main: string, id: string): string {
  const found = new RegExp(`<section\\b[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</section>`).exec(main);
  if (!found) throw new Error(`the page has no section with id ${id}.`);
  return found[1];
}

/* The text a reader reads in a piece of markup. */
const textOf = (html: string) =>
  decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

for (const file of everyPage) {
  test(`${file} sets its hero flush left`, () => {
    const hero = sectionOf(mainOf(file), "hero");
    expect(hero).toMatch(/<h1\b/);
    /* Nothing in the hero centres its text, and the heading itself is not
     * pushed to the middle of its column. */
    expect(classesOf(hero).map(utility)).not.toContain("text-center");
    const heading = /<h1\b[^>]*\bclass="([^"]*)"/.exec(hero)?.[1] ?? "";
    const own = heading.split(/\s+/).map(utility);
    expect(own).not.toContain("mx-auto");
    expect(own).not.toContain("self-center");
  });

  test(`${file} carries at most one full-bleed colour block, and only the closing trial`, () => {
    const blocks = [...mainOf(file).matchAll(/<(\w+)\b[^>]*\bclass="([^"]*)"[^>]*>/g)].filter(([, , value]) =>
      value.split(/\s+/).map(utility).includes("bg-pen"),
    );
    expect(blocks.length).toBeLessThanOrEqual(1);
    for (const [tag] of blocks) expect(tag).toMatch(/\sid="trial"/);
  });

  test(`${file} writes a range of numbers with an en dash, never a hyphen`, () => {
    /* "1–14 diena", not "1-14 diena". A date such as 2026-11-28 is not a
     * range, so a run of digits joined to another by a hyphen on both sides
     * is left alone. */
    expect(/(?<![\d-])\d{1,3}-\d{1,3}(?![\d-])/.exec(textOf(mainOf(file)))?.[0] ?? null).toBeNull();
  });
}

for (const locale of ["lt", "en"] as const) {
  const home = homeOf(locale);

  test(`${home.path} closes on the full-bleed trial block`, () => {
    const trial = /<section\b[^>]*\sid="trial"[^>]*>/.exec(mainOf(fileFor(home.path)))?.[0] ?? "";
    expect(classesOf(trial).map(utility)).toContain("bg-pen");
  });

  test(`${home.path} shows its hero artefact as an example, checked by the founder`, () => {
    const hero = sectionOf(mainOf(fileFor(home.path)), "hero");
    const artefact = /<figure\b[^>]*\sdata-example\b[^>]*>([\s\S]*?)<\/figure>/.exec(hero);
    expect(artefact).not.toBeNull();
    const text = textOf(artefact?.[1] ?? "");
    expect(text).toContain(chrome[locale].example);
    expect(text).toContain(founder);
  });
}

/* The value one custom property takes in the emitted stylesheets, followed
 * through `var()` to a hex colour. */
const css = [...new Set(everyPage.flatMap((file) => linkHrefs(readExport(file), "stylesheet")))]
  .map((href) => readExport(href.replace(/^\//, "")))
  .join("\n");

function colour(name: string): string {
  const value = new RegExp(`--${name}:\\s*([^;}]+)`).exec(css)?.[1].trim();
  if (!value) throw new Error(`the stylesheet sets no --${name}.`);
  const reference = /^var\(--([\w-]+)\)$/.exec(value)?.[1];
  return reference ? colour(reference) : value;
}

/* WCAG 2 contrast between two hex colours. */
function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const full = hex.length === 4 ? hex.replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3") : hex;
    const [r, g, bl] = [1, 3, 5].map((at) => {
      const channel = parseInt(full.slice(at, at + 2), 16) / 255;
      return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

test("the red pen reads at AA as type on the paper, and the paper reads on it", () => {
  expect(contrast(colour("pen"), colour("paper"))).toBeGreaterThanOrEqual(4.5);
  expect(contrast(colour("pen-foreground"), colour("pen"))).toBeGreaterThanOrEqual(4.5);
});

test("secondary copy is never lighter than 4.5:1, on the paper or on a document's sheet", () => {
  for (const surface of ["paper", "sheet"]) {
    expect(contrast(colour("faint"), colour(surface))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colour("prose"), colour(surface))).toBeGreaterThanOrEqual(4.5);
  }
});
