/*
 * What the sitemap and the robots file tell a crawler about the site as a
 * whole. `head.test.ts` already checks which routes the sitemap lists and that
 * robots allows crawling and names the sitemap; this file checks that what
 * those two files say is true.
 *
 * Everything here reads the emitted export.
 */
import { expect, test } from "bun:test";
import { indexablePages, pageUrl } from "../src/content";
import { decodeEntities, indexableRoutes, readExport, tagTexts } from "./export";

type Entry = { url: string; lastModified: string | undefined };

/* Every `<url>` block of the sitemap, in the order the file states them. A
 * block with no `<lastmod>` yields no date, which is a fact the suite checks
 * rather than a gap in the parsing. */
function sitemapEntries(): Entry[] {
  return [...readExport("sitemap.xml").matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    url: tagTexts(block, "loc")[0],
    lastModified: tagTexts(block, "lastmod")[0],
  }));
}

/* The date the content module holds for a URL, and `undefined` where it holds
 * none. Every page states its date on its own record, so a page added to the
 * content module is covered here with no test edit. */
function contentDate(url: string): string | undefined {
  return indexablePages.find((page) => pageUrl(page.path) === url)?.date;
}

test("every sitemap entry states the date the content module holds, or no date", () => {
  const stated = sitemapEntries();
  const owned = stated.map(({ url }) => ({ url, lastModified: contentDate(url) }));

  /* A date the content module does not hold is a date nobody maintains. */
  expect(stated).toEqual(owned);
});

test("no sitemap entry states a build time", () => {
  const sitemap = readExport("sitemap.xml");

  /* A build stamp is a clock reading, so the file carries no time of day. Were
   * one there, every deploy would tell a crawler that every page changed, and
   * a crawler that learns our dates are worthless stops reading them. */
  expect(sitemap).not.toMatch(/\d:\d/);

  for (const entry of sitemapEntries()) {
    if (entry.lastModified !== undefined) {
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  }
});

test("the sitemap states no changefreq and no priority", () => {
  const sitemap = readExport("sitemap.xml");

  /* Google reads neither. Both only invite an argument with a crawler about
   * numbers we made up. */
  expect(sitemap).not.toContain("<changefreq>");
  expect(sitemap).not.toContain("<priority>");
});

test("the robots file states no Host directive", () => {
  /* Only Yandex reads it, and it names a host the canonical already names. */
  expect(readExport("robots.txt")).not.toMatch(/^Host:/im);
});

/* Every `hreflang` alternate in a block of markup, as language → URL, sorted
 * so two lists compare whole. The sitemap writes `<xhtml:link>` and a page
 * writes `<link>`, and a crawler reads both the same way. */
function hreflangs(markup: string): [string, string][] {
  return [...markup.matchAll(/<(?:xhtml:)?link\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\srel="alternate"/.test(tag) && /\shreflang="/i.test(tag))
    .map((tag): [string, string] => [
      /\shreflang="([^"]*)"/i.exec(tag)?.[1] ?? "",
      decodeEntities(/\shref="([^"]*)"/.exec(tag)?.[1] ?? ""),
    ])
    .toSorted();
}

test("every sitemap entry names the same language alternates its page does", () => {
  const blocks = [...readExport("sitemap.xml").matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
    ([, block]) => block,
  );

  for (const route of indexableRoutes) {
    const block = blocks.find((candidate) => tagTexts(candidate, "loc")[0] === route.url);
    if (block === undefined) throw new Error(`the sitemap has no entry for ${route.url}.`);

    /* Two sources that pair the languages differently leave a crawler to
     * choose between them. The page's head is checked against its twin in
     * `languages.test.ts`; the sitemap has to say the same. */
    const stated = hreflangs(block);
    expect({ url: route.url, stated }).toEqual({
      url: route.url,
      stated: hreflangs(readExport(route.file)),
    });
  }
});
