import type { Locale, Localized } from "./locale";
import { siteUrl } from "./site";

/* ---------------------------------------------------------------------------
 * Page records
 *
 * A page record is the one place a page's language, path, title, description
 * and copy date are written, and it names its twin: the same page in the
 * other language. Everything a machine reads follows from it: the canonical
 * URL, the `hreflang` alternates, the header's language switch, the unfurl
 * fields, the sitemap entry with its date, the line in `llms.txt` and the
 * page's own graph nodes. The suite walks the same list, so a page added
 * here is covered with no test edit.
 *
 * Records come in pairs (`twinPages`), so a page cannot exist in one
 * language and not the other.
 *
 * The date is the day the copy on this page last changed, read with
 * `git log -1 --date=short -- <file>`, so editing the words on a page means
 * editing its date in the same commit. Nothing else sets it: a date stamped
 * at build time tells a crawler that every page changed on every deploy.
 * ------------------------------------------------------------------------- */
export type PageRecord = {
  /* The language the page is written in, which its `<html lang>` states. */
  locale: Locale;
  /* The path a crawler asks for, as the canonical URL states it. */
  path: string;
  /* The page's own title, written for a search result. `pageMetadata` puts
   * the brand after it, so keep the two under about 60 characters. */
  title: string;
  /* The words a link to the page uses: the header, the footer, a crumb. */
  name: string;
  /* The sentence under the title in a search result, and in an unfurl. */
  description: string;
  /* The day the copy on this page last changed. */
  date: string;
  /* The path of the same page in the other language. */
  twin: string;
};

/* What a record states before it is paired with its twin. */
export type PageFields = Omit<PageRecord, "locale" | "twin">;

/* One page in both languages, each record naming the other as its twin. */
export function twinPages(fields: Localized<PageFields>): Localized<PageRecord> {
  return {
    lt: { ...fields.lt, locale: "lt", twin: fields.en.path },
    en: { ...fields.en, locale: "en", twin: fields.lt.path },
  };
}

/*
 * A page's absolute URL. Each home page is a bare path with no trailing
 * slash (`https://www.kastproductions.com`, `…/en`), and every other path
 * maps straight across. The canonical tag, the alternates, the sitemap and
 * the graph all state a page's URL, and a crawler reads two spellings of one
 * page as two pages, so all of them follow this one rule.
 */
export function pageUrl(path: string): string {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}
