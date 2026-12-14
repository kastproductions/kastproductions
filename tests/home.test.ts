/*
 * The home page, in each language, as a reader receives it.
 *
 * The home page makes the outreach email's promise believable in the order a
 * buyer doubts it (ADR-0013, DESIGN.md "The home page's forms"): what
 * you get, which work (the shelf), the fit test, how the trial and the month run, who checks and who signs, where the data
 * stays, what it costs against the hire, who is behind it, the questions,
 * and one action. A section out of order answers a doubt before it is
 * raised, or after the reader has left, so the order is held here by the
 * sections' ids, never by their words.
 *
 * Every assertion reads the emitted export. The work pages come from the
 * page records, so each one ticket 03 adds is held to being linked from the
 * home page of its language with no edit here.
 */
import { expect, test } from "bun:test";
import { homeOf, workPageList, workPages } from "../src/content";
import { decodeEntities, fileFor, mainOf } from "./export";

/* The text a reader reads in a piece of markup. */
const textOf = (html: string) =>
  decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/* The ids of the sections a page's main element holds, in document order. */
function sectionIds(main: string): string[] {
  return [...main.matchAll(/<section\b[^>]*\sid="([^"]*)"/g)].map(([, id]) => id);
}

/* The markup of one section of a page's main, by its id. */
function sectionOf(main: string, id: string): string {
  const found = new RegExp(`<section\\b[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</section>`).exec(main);
  if (!found) throw new Error(`the page has no section with id ${id}.`);
  return found[1];
}

const order = [
  "hero",
  "work",
  "fit",
  "how",
  "checks",
  "data",
  "price",
  "founder",
  "questions",
  "trial",
];

for (const locale of ["lt", "en"] as const) {
  const home = homeOf(locale);

  test(`${home.path} tells the offer in the spec's order`, () => {
    expect(sectionIds(mainOf(fileFor(home.path)))).toEqual(order);
  });

  test(`${home.path} files the six functions as binders on the shelf under the hero`, () => {
    /* ADR-0013: the work stands on the shelf straight after the first
     * screen, one binder for each function, each the link to its page. */
    const shelf = sectionOf(mainOf(fileFor(home.path)), "work");
    expect(shelf.match(/\sdata-entrance\b/g)?.length).toBe(1);
    for (const { record } of workPageList) {
      expect(decodeEntities(shelf)).toContain(`href="${record[locale].path}"`);
    }
  });

  test(`${home.path} shows one example document beside who checks: a day's work log`, () => {
    /* `tests/examples.test.ts` holds every example to its label and to
     * naming its checker; this holds the checks section to one artefact, a
     * log of one table with a line for each piece of work that day, from
     * more than one function (ADR-0012). */
    const checks = sectionOf(mainOf(fileFor(home.path)), "checks");
    expect(checks.match(/\sdata-example\b/g)?.length).toBe(1);
    expect(checks.match(/<table\b/g)?.length).toBe(1);
    expect(checks.match(/<tr\b/g)?.length ?? 0).toBeGreaterThanOrEqual(6);
  });

  test(`${home.path} opens on no accounting-specific word`, () => {
    /* The owner read the old hero as an accounting service (ADR-0012). The
     * work index lower down may still name finance; the first screen may
     * not. */
    const hero = textOf(sectionOf(mainOf(fileFor(home.path)), "hero"));
    expect(/buhalter|apskait|bookkeep|accounting/i.exec(hero)?.[0] ?? null).toBeNull();
  });

  test(`${home.path} names, on each function's row, the sectors where its work exists`, () => {
    /* The owner's point (ADR-0012): the work is the same in any sector, so
     * each row says where it lives. A row runs its sectors into one line,
     * where only the first keeps its capital, so case is ignored. */
    const work = sectionOf(mainOf(fileFor(home.path)), "work");
    for (const { workFunction, record } of workPageList) {
      const row = [...work.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)]
        .map(([, item]) => item)
        .find((item) => decodeEntities(item).includes(`href="${record[locale].path}"`));
      const text = textOf(row ?? "").toLocaleLowerCase(locale);
      for (const sector of workFunction.sectors) expect(text).toContain(sector[locale].toLocaleLowerCase(locale));
    }
  });

  test(`${home.path} gives every cost of a hire its counterpart in the price ledger`, () => {
    /* A ledger with a blank cell reads as unfinished: each row of the hire's
     * costs says what the finished work puts against it. */
    const cells = [...sectionOf(mainOf(fileFor(home.path)), "price").matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)];
    expect(cells.length).toBeGreaterThan(0);
    for (const [, cell] of cells) {
      expect(decodeEntities(cell.replace(/<[^>]+>/g, "")).trim()).not.toBe("");
    }
  });

  test(`${home.path} links every work page of its language`, () => {
    const main = decodeEntities(mainOf(fileFor(home.path)));
    for (const page of workPages) {
      expect(main).toContain(`href="${page[locale].path}"`);
    }
  });
}
