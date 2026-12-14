/*
 * The content module: every fact the copy carries, every word more than one
 * page prints, and the page records, in both languages. It is split by
 * concern so that work on one part does not touch another:
 *
 *   locale.ts   the two languages, and `localized`, which type-checks a
 *               translation key for key
 *   site.ts     facts written once (brand, mailbox, founder, register entry,
 *               clients, references), the trial action, the price rule
 *               and the chrome's words
 *   records.ts  the page record, `twinPages` and `pageUrl`
 *   home.ts     the home page's record and words
 *   work.ts     the kinds of work, and the work pages' records
 *   work-documents.ts  the made-up document each work page shows
 *   pages.ts    the records of the about, contact and legal pages
 *
 * What a page tells a machine rather than a reader is not here: that is
 * `src/app/head-directives.ts` and `src/app/structured-data.ts`.
 */
import { homePage } from "./home";
import type { Locale } from "./locale";
import { aboutPage, contactPage, legalPages } from "./pages";
import type { PageRecord } from "./records";
import { workPages } from "./work";

export * from "./home";
export * from "./locale";
export * from "./pages";
export * from "./records";
export * from "./site";
export * from "./work";
export * from "./work-documents";

/*
 * Every page a crawler should index, in both languages: the home page, the
 * work pages, about and contact, then the legal pages. The sitemap,
 * `llms.txt` and the suite walk this list, so a pair of records added here is
 * listed for a crawler and guarded by the suite in that one edit.
 */
export const indexablePages: PageRecord[] = [
  homePage,
  ...workPages,
  aboutPage,
  contactPage,
  ...legalPages,
].flatMap((page) => [page.lt, page.en]);

/* The home page of one language. */
export const homeOf = (locale: Locale): PageRecord => homePage[locale];
