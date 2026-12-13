/*
 * Whether every synthetic part of the site says it is an example.
 *
 * There is no client and no case study for this offer yet, so every hand-back
 * the site shows is made up. A reader who takes one for a real client's
 * documents has been misled, so each carries a visible label in the page's
 * own language: "Pavyzdys" on a Lithuanian page, "Example" on an English one.
 * A page marks a synthetic block with `data-example`, and this suite holds
 * every such block to carrying that badge.
 */
import { expect, test } from "bun:test";
import { chrome } from "../src/content";
import { decodeEntities, everyPage, localeOf, mainOf } from "./export";

type Block = { text: string; badges: string[] };

/* The marked blocks in a page's main, and the main's text outside them. */
function readBlocks(html: string): { blocks: Block[]; outside: string } {
  const blocks: Block[] = [];
  const open: Block[] = [];
  let badge: string[] | null = null;
  let outside = "";

  new HTMLRewriter()
    .on("[data-example]", {
      element(element) {
        const block: Block = { text: "", badges: [] };
        blocks.push(block);
        open.push(block);
        element.onEndTag(() => {
          open.pop();
        });
      },
    })
    .on('[data-slot="badge"]', {
      element(element) {
        const text: string[] = [];
        badge = text;
        open.at(-1)?.badges.push("");
        const owner = open.at(-1);
        element.onEndTag(() => {
          if (owner) owner.badges[owner.badges.length - 1] = text.join("").trim();
          badge = null;
        });
      },
    })
    .on("*", {
      text(chunk) {
        badge?.push(chunk.text);
        if (open.length > 0) {
          for (const block of open) block.text += chunk.text;
        } else {
          outside += chunk.text;
        }
      },
    })
    .transform(html);

  return {
    blocks: blocks.map((block) => ({ ...block, text: decodeEntities(block.text) })),
    outside: decodeEntities(outside),
  };
}

for (const file of everyPage) {
  test(`${file}: every synthetic part carries the example label in its language`, () => {
    const { blocks } = readBlocks(mainOf(file));
    const label = chrome[localeOf(file)].example.toLowerCase();
    for (const block of blocks) {
      expect(block.badges.map((text) => text.toLowerCase())).toContain(label);
    }
  });
}
