/*
 * Whether the questions a page prints are the questions its graph states.
 *
 * A page that answers questions states them in its FAQ node too, so an
 * answer engine reads the same questions and answers a reader does. A node
 * that drifts from the page is a claim the page does not make, and a page
 * whose questions are missing from the graph is an answer a crawler never
 * reads. The home page in each language answers the questions a buyer asks
 * on a first call (spec, user story 20), so it must print some.
 *
 * Every assertion reads the emitted export: the questions as the page's
 * main element prints them (each one the trigger of a question that opens),
 * and the FAQ node of the page's graph.
 */
import { expect, test } from "bun:test";
import { homeOf } from "../src/content";
import {
  decodeEntities,
  fileFor,
  type GraphNode,
  indexableRoutes,
  mainOf,
  nodesOfType,
  readExport,
} from "./export";

/* Markup as a reader reads it: the tags gone, the spaces folded. */
function textOf(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

/* The questions a page's main element prints, in order. */
function printedQuestions(main: string): string[] {
  return [...main.matchAll(/<button\b[^>]*data-slot="accordion-trigger"[^>]*>([\s\S]*?)<\/button>/g)].map(
    ([, inner]) => textOf(inner),
  );
}

/* The questions and answers a page's FAQ node states, in order. */
function statedQuestions(document: string): { q: string; a: string }[] {
  return nodesOfType(document, "FAQPage").flatMap((node) =>
    ((node.mainEntity as GraphNode[]) ?? []).map((question) => ({
      q: String(question.name),
      a: String((question.acceptedAnswer as GraphNode).text),
    })),
  );
}

for (const route of indexableRoutes) {
  test(`${route.path} states the questions it prints, and only those, in its FAQ node`, () => {
    const document = readExport(route.file);
    const main = mainOf(route.file);
    const stated = statedQuestions(document);
    expect(stated.map((item) => item.q)).toEqual(printedQuestions(main));
    const text = textOf(main);
    for (const item of stated) {
      expect(text).toContain(item.a);
    }
  });
}

for (const locale of ["lt", "en"] as const) {
  test(`${homeOf(locale).path} answers a buyer's questions`, () => {
    expect(printedQuestions(mainOf(fileFor(homeOf(locale).path))).length).toBeGreaterThan(0);
  });
}
