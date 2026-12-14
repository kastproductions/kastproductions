/*
 * Whether the site moves only as ADR-0013 allows.
 *
 * A page carries at most one entrance on load, and it moves one thing: on
 * the home page the six binders come down onto the shelf, one after
 * another; on each work page the checker's ballpoint ticks draw themselves
 * on the hero's document. The container of an entrance marks itself
 * `data-entrance`, and everything that moves on load sits inside it. A
 * reader who asks for reduced motion gets the end state at once, so the
 * stylesheet turns every animation off for them, and nothing that moves is
 * hidden at rest: with its animation gone, it stands in place.
 *
 * Every assertion reads the emitted export: the HTML of every page and the
 * stylesheets it links.
 */
import { expect, test } from "bun:test";
import { homeOf } from "../src/content";
import { everyPage, fileFor, linkHrefs, readExport } from "./export";

type Motion = { entrances: number; risers: { inside: boolean; classes: string; style: string }[] };

/* The entrances a page marks, and every element that draws, with whether it
 * sits inside an entrance. */
function readMotion(html: string): Motion {
  const motion: Motion = { entrances: 0, risers: [] };
  let depth = 0;
  new HTMLRewriter()
    .on("[data-entrance]", {
      element(element) {
        motion.entrances += 1;
        depth += 1;
        element.onEndTag(() => {
          depth -= 1;
        });
      },
    })
    .on("[class*='animate-tick'], [class*='animate-shelve']", {
      element(element) {
        motion.risers.push({
          inside: depth > 0,
          classes: element.getAttribute("class") ?? "",
          style: element.getAttribute("style") ?? "",
        });
      },
    })
    .transform(html);
  return motion;
}

const stylesheets = [
  ...new Set(everyPage.flatMap((file) => linkHrefs(readExport(file), "stylesheet"))),
].map((href) => readExport(href.replace(/^\//, "")));

for (const file of everyPage) {
  test(`${file} carries at most one entrance, and nothing draws outside it`, () => {
    const motion = readMotion(readExport(file));
    expect(motion.entrances).toBeLessThanOrEqual(1);
    expect(motion.risers.filter((riser) => !riser.inside)).toEqual([]);
  });

  test(`${file} hides nothing that draws, so reduced motion sees its end state`, () => {
    for (const riser of readMotion(readExport(file)).risers) {
      expect(riser.classes.split(/\s+/)).not.toContain("opacity-0");
      /* A tick hidden by its dash, or a binder by its opacity, would stay
       * hidden with the animation off. */
      expect(riser.style).not.toMatch(/stroke-dashoffset/);
      expect(riser.style).not.toMatch(/opacity:\s*0(?![.\d])/);
    }
  });
}

test("the home page in each language opens on its entrance", () => {
  for (const locale of ["lt", "en"] as const) {
    const motion = readMotion(readExport(fileFor(homeOf(locale).path)));
    expect(motion.entrances).toBe(1);
    expect(motion.risers.length).toBeGreaterThan(0);
  }
});

test("a reader who asks for reduced motion gets no animation", () => {
  const css = stylesheets.join("\n");
  const reduced = [...css.matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*{([\s\S]*?})\s*}/g)]
    .map(([, body]) => body)
    .join("\n");
  expect(reduced).toMatch(/animation:\s*none\s*!important/);
});
