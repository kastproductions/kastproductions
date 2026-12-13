/*
 * The two languages (ADR-0009), as a reader, a screen reader and a crawler
 * receive them.
 *
 * Every page is written twice, Lithuanian at the root and English under /en,
 * and three things have to hold that no source file shows. The `<html lang>`
 * of the emitted page matches the language it is written in, or a screen
 * reader reads Lithuanian with an English voice. Every page names its twin
 * and `x-default` as `hreflang` alternates, and the twin names it back, or a
 * search engine shows a Lithuanian searcher the English page. And the
 * header's language switch leads to the twin, so a reader who switches does
 * not lose their place.
 *
 * Every assertion reads the emitted export. The route list comes from the
 * page records, so a pair added there is covered with no edit here.
 */
import { expect, test } from "bun:test";
import { defaultLocale, homeOf, trialHref } from "../src/content";
import {
  decodeEntities,
  fileFor,
  indexableRoutes,
  mainOf,
  notFoundFiles,
  readExport,
} from "./export";

/* The `lang` the root element states. */
function htmlLang(document: string): string | undefined {
  return /<html\b[^>]*\slang="([^"]*)"/.exec(document)?.[1];
}

/* Every `hreflang` alternate a document states, as language → URL. A
 * language stated twice is a fault, so it is kept as a list. */
function alternates(document: string): [string, string][] {
  return [...document.matchAll(/<link\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\srel="alternate"/.test(tag) && /\shreflang="/i.test(tag))
    .map((tag) => [
      /\shreflang="([^"]*)"/i.exec(tag)?.[1] ?? "",
      decodeEntities(/\shref="([^"]*)"/.exec(tag)?.[1] ?? ""),
    ]);
}

/* The header, as the build wrote it. */
function headerOf(document: string): string {
  const found = /<header\b[^>]*>([\s\S]*?)<\/header>/.exec(document);
  if (!found) throw new Error("the page emits no header.");
  return found[1];
}

/* The links in a header that lead to a page in another language: an anchor
 * that states the language it leads to. */
function languageLinks(header: string): { href: string; hreflang: string }[] {
  return [...header.matchAll(/<a\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter((tag) => /\shreflang="/i.test(tag))
    .map((tag) => ({
      href: decodeEntities(/\shref="([^"]*)"/.exec(tag)?.[1] ?? ""),
      hreflang: /\shreflang="([^"]*)"/i.exec(tag)?.[1] ?? "",
    }));
}

test("both languages are built", () => {
  /* A suite that read one language only would pass every check below on
   * half a site. */
  const languages = new Set(indexableRoutes.map((route) => route.locale));
  expect([...languages].toSorted()).toEqual(["en", "lt"]);
});

for (const route of indexableRoutes) {
  test(`${route.path} states <html lang="${route.locale}">`, () => {
    expect(htmlLang(readExport(route.file))).toBe(route.locale);
  });

  test(`${route.path} names itself, its twin and x-default as alternates`, () => {
    const twin = indexableRoutes.find((candidate) => candidate.path === route.twin);
    if (!twin) throw new Error(`${route.path} names ${route.twin} as its twin, which is not built.`);
    expect(twin.locale).not.toBe(route.locale);

    const stated = alternates(readExport(route.file));
    const lithuanian = route.locale === "lt" ? route : twin;
    expect(stated.toSorted()).toEqual(
      [
        [route.locale, route.url],
        [twin.locale, twin.url],
        ["x-default", lithuanian.url],
      ].toSorted() as [string, string][],
    );
  });

  test(`${route.path} is named back by its twin`, () => {
    /* A one-way alternate is ignored: a search engine pairs two pages only
     * when each names the other. */
    const back = alternates(readExport(fileFor(route.twin)));
    expect(back).toContainEqual([route.locale, route.url]);
  });

  test(`${route.path} leads to its twin from the language switch in its header`, () => {
    const links = languageLinks(headerOf(readExport(route.file)));
    const twin = indexableRoutes.find((candidate) => candidate.path === route.twin);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toEqual({ href: route.twin, hreflang: twin?.locale ?? "" });
    }
  });
}

for (const file of notFoundFiles) {
  test(`${file} is in the default language and leads to both home pages`, () => {
    /* A wrong address has no language of its own, so the page is in the
     * default one and offers a way into each. */
    const document = readExport(file);
    expect(htmlLang(document)).toBe(defaultLocale);
    for (const locale of ["lt", "en"] as const) {
      expect(document).toContain(`href="${homeOf(locale).path}"`);
    }
  });
}

test("no page prints a euro amount", () => {
  /* The fee is set after the trial from the real volume (ADR-0008), so a
   * number on any page contradicts the fee a client is later quoted. */
  const amount = /€\s?\d|\d\s?€|\bEUR\s?\d|\d\s?EUR\b|\beur(?:ų|ai|o)?\b\s?\d/i;
  for (const route of indexableRoutes) {
    const text = decodeEntities(mainOf(route.file).replace(/<[^>]+>/g, " "));
    expect({ path: route.path, amount: amount.exec(text)?.[0] ?? null }).toEqual({
      path: route.path,
      amount: null,
    });
  }
});

test("both home pages link the trial mail in their own language", () => {
  /* The one action on the site. Its body carries the prompts in the page's
   * language, so a mail started from the English page asks in English. */
  for (const locale of ["lt", "en"] as const) {
    const main = decodeEntities(mainOf(fileFor(homeOf(locale).path)));
    expect(main).toContain(`href="${trialHref(locale)}"`);
  }
});
