/*
 * The six work pages, as a buyer who clicked from the outreach reads them, in
 * both languages.
 *
 * A finance lead lands on the page for their own kind of work and has to be
 * able to do three things without a call: follow what the agent does in
 * order, see an example of what comes back, and start the trial with a mail
 * that already says which work they mean. A page that loses its steps, its
 * example or its subject still builds, so these read the export.
 *
 * The pages come from `workPageList` in the content module, so a work page
 * added there is checked here with no edit. Nothing here pins page copy: the
 * work's name and the hrefs come out of the content module.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "bun:test";
import { contactEmail, homeOf, locales, workPageList } from "../src/content";
import { decodeEntities, fileFor, mainOf } from "./export";

/* Every href an anchor in a page's main carries, decoded. */
function hrefsIn(main: string): string[] {
  return [...main.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map(([, href]) => decodeEntities(href));
}

/* The subject of a mailto, decoded, or `undefined` where it has none. */
function subjectOf(href: string): string | undefined {
  const found = /[?&]subject=([^&]*)/.exec(href);
  return found ? decodeURIComponent(found[1]) : undefined;
}

test("six kinds of work have a page in each language", () => {
  expect(workPageList).toHaveLength(6);
});

for (const { work, record } of workPageList) {
  for (const locale of locales) {
    const page = record[locale];
    const name = work.name[locale];

    test(`${page.path}: the agent's steps are a numbered sequence`, () => {
      /* A reader judging the work follows it in order, so the steps are an
       * ordered list a screen reader announces as one, and long enough to be
       * a sequence rather than a sentence. */
      const lists = [...mainOf(fileFor(page.path)).matchAll(/<ol\b[^>]*>([\s\S]*?)<\/ol>/g)];
      expect(lists.length).toBeGreaterThan(0);
      const longest = Math.max(...lists.map(([, list]) => list.match(/<li\b/g)?.length ?? 0));
      expect(longest).toBeGreaterThanOrEqual(3);
    });

    test(`${page.path}: shows a document of that work in its hero`, () => {
      /* The first screen shows the work itself, as the home page shows an
       * invoice: one made-up document beside the heading. Its label and its
       * checker are held by examples.test.ts; here the hero has to hold it. */
      const hero = /<section\b[^>]*\sid="hero"[^>]*>([\s\S]*?)<\/section>/.exec(mainOf(fileFor(page.path)));
      expect(hero?.[1].match(/<figure\b[^>]*\sdata-example(=|\s|>)/g)?.length).toBe(1);
    });

    test(`${page.path}: every trial mail names the work`, () => {
      const mails = hrefsIn(mainOf(fileFor(page.path))).filter((href) =>
        href.startsWith(`mailto:${contactEmail}`),
      );
      expect(mails.length).toBeGreaterThan(0);
      for (const href of mails) {
        expect(subjectOf(href) ?? "").toContain(name);
      }
    });

    test(`${page.path}: leads back to the full list of work in its language`, () => {
      const home = homeOf(locale).path;
      const back = hrefsIn(mainOf(fileFor(page.path))).filter(
        (href) => href === home || href.startsWith(`${home}#`),
      );
      expect(back.length).toBeGreaterThan(0);
    });
  }
}

test("the old payment recovery page lands on invoice processing", () => {
  /* Chasing an overdue payment is part of invoice processing, so a link to
   * the old page leads to the Lithuanian page for that work. */
  const config = JSON.parse(readFileSync(join(import.meta.dir, "..", "vercel.json"), "utf8")) as {
    redirects: { source: string; destination: string }[];
  };
  const invoices = workPageList.find(({ record }) => record.en.path === "/en/invoice-processing");
  expect(invoices).toBeDefined();
  const found = config.redirects.find((redirect) => redirect.source === "/failed-payment-recovery");
  expect(found?.destination).toBe(invoices?.record.lt.path);
});
