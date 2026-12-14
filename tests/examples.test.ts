/*
 * Whether every synthetic part of the site says it is an example.
 *
 * There is no client and no case study for this offer yet, so every hand-back
 * the site shows is made up. A reader who takes one for a real client's
 * documents has been misled, so each carries a visible label in the page's
 * own language: "Pavyzdys" on a Lithuanian page, "Example" on an English one.
 * A page marks a synthetic block with `data-example`, and this suite holds
 * every such block to carrying that label (`ExampleLabel` in
 * `src/components/document.tsx`, `data-slot="example-label"`).
 *
 * An example is made up, so nobody in it is real but the one who checks it,
 * and that is the company: each names `checker` (KastProductions) on its
 * checker's line, never a person. And a company code or a VAT
 * code printed in one is set from one repeated digit (111111111,
 * LT222222222222), so it can never match a real entry in the register.
 */
import { expect, test } from "bun:test";
import { checker, chrome, founder } from "../src/content";
import { decodeEntities, everyPage, localeOf, mainOf } from "./export";

type Block = { text: string; labels: string[] };

/* The marked blocks in a page's main. */
function readBlocks(html: string): { blocks: Block[] } {
  const blocks: Block[] = [];
  const open: Block[] = [];
  let label: string[] | null = null;

  new HTMLRewriter()
    .on("[data-example]", {
      element(element) {
        const block: Block = { text: "", labels: [] };
        blocks.push(block);
        open.push(block);
        element.onEndTag(() => {
          open.pop();
        });
      },
    })
    .on('[data-slot="example-label"]', {
      element(element) {
        const text: string[] = [];
        label = text;
        open.at(-1)?.labels.push("");
        const owner = open.at(-1);
        element.onEndTag(() => {
          if (owner) owner.labels[owner.labels.length - 1] = text.join("").trim();
          label = null;
        });
      },
    })
    .on("*", {
      text(chunk) {
        label?.push(chunk.text);
        for (const block of open) block.text += chunk.text;
      },
    })
    .transform(html);

  return {
    blocks: blocks.map((block) => ({ ...block, text: decodeEntities(block.text) })),
  };
}

for (const file of everyPage) {
  test(`${file}: every synthetic part carries the example label in its language`, () => {
    const { blocks } = readBlocks(mainOf(file));
    const label = chrome[localeOf(file)].example.toLowerCase();
    for (const block of blocks) {
      expect(block.labels.map((text) => text.toLowerCase())).toContain(label);
    }
  });
}

/* A Lithuanian company code (nine digits) or VAT code (LT and nine or twelve
 * digits), wherever an example prints one. */
const registerCode = /(?<!\d)(?:LT)?\d{9}(?:\d{3})?(?!\d)/g;

for (const file of everyPage) {
  test(`${file}: every synthetic part names the company as its checker, not a person`, () => {
    for (const block of readBlocks(mainOf(file)).blocks) {
      expect(block.text).toContain(checker);
      expect(block.text).not.toContain(founder);
    }
  });

  test(`${file}: every register code in a synthetic part is plainly made up`, () => {
    for (const block of readBlocks(mainOf(file)).blocks) {
      const codes = block.text.match(registerCode) ?? [];
      expect(codes.filter((code) => !/^(?:LT)?(\d)\1+$/.test(code))).toEqual([]);
    }
  });
}
