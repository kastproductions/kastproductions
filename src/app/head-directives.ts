/*
 * What a page tells a machine in its head, derived from that page's record:
 * the title and the description a search result prints, the canonical URL,
 * the picture a link unfurls with, and what we ask a crawler to do with the
 * page. None of it is a word a reader sees on the page, so none of it belongs
 * in the content module (`src/content/`), which holds the copy.
 *
 * Every page builds its `metadata` with `pageMetadata`, and states nothing
 * beside it. Next.js merges metadata shallowly, so a page that declares an
 * `openGraph` object of its own replaces the inherited one, the image with
 * it, and a page that says nothing about robots takes whatever the layout
 * says. The layout is the wrong place for both: the framework's not-found
 * route inherits from it, and that route has to say `noindex` and nothing
 * else.
 */
import type { Metadata } from "next";
import {
  brand,
  defaultLocale,
  homeOf,
  type Locale,
  type Localized,
  openGraphLocale,
  type PageRecord,
  pageUrl,
} from "@/content";

/*
 * The unfurl image of a page's language, named by the route that renders it
 * (`src/app/unfurl-card.tsx`): Lithuanian pages unfurl with `/unfurl.png`,
 * English ones with `/en/unfurl.png`.
 *
 * The URL carries a version query. Slack, X and Facebook key their unfurl
 * caches on the image URL and hold it for months, so a redrawn image under
 * an unchanged URL keeps unfurling the old picture. Whoever redesigns the
 * card bumps the `v` in the same commit, and every scraper then fetches the
 * new picture; the static host ignores the query.
 *
 * The picture is the same on every page of a language, and it states that
 * language's home page heading, but its `alt` names the page being shared:
 * a reader who hears the card read out hears which page the link goes to.
 */
const unfurlPath: Localized<string> = { lt: "/unfurl.png", en: "/en/unfurl.png" };
const unfurlVersion = 2;

/* The card's size, which the drawing in `unfurl-card.tsx` reads too, so the
 * size the head states is the size of the file. */
export const unfurlSize = { width: 1200, height: 630 } as const;

function openGraphImage(locale: Locale) {
  return {
    url: `${unfurlPath[locale]}?v=${unfurlVersion}`,
    ...unfurlSize,
    type: "image/png",
  } as const;
}

/* What we ask a crawler to do with a page we publish. */
const indexedRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
} as const;

/*
 * The title a page states, which is the page's own title with the brand after
 * it, the way a search result reads. A home page states its title whole,
 * brand and all, because it is the site's title in that language as well.
 */
function headTitle(page: PageRecord): string {
  return page.path === homeOf(page.locale).path ? page.title : `${page.title} | ${brand}`;
}

/*
 * The page in each language, as `hreflang` alternates: the page itself, its
 * twin, and `x-default`, which names the Lithuanian page for a searcher
 * whose language is neither (ADR-0009). Each twin states the same three, so
 * the pair names each other both ways, which is the only way a search engine
 * pairs them. The page's head and its sitemap entry both state this, so a
 * crawler reads one pairing from either.
 */
export function languageAlternates(page: PageRecord): Record<string, string> {
  const own = pageUrl(page.path);
  const twin = pageUrl(page.twin);
  return {
    [page.locale]: own,
    [page.locale === "lt" ? "en" : "lt"]: twin,
    "x-default": page.locale === defaultLocale ? own : twin,
  };
}

/*
 * Everything one page tells a machine, from its record. A page assigns this
 * to its `metadata` and writes nothing else: the title, the description, the
 * canonical URL, the language alternates, the indexing directive and every
 * unfurl field follow the record, so a page cannot state one title to a
 * search engine and another to a scraper.
 *
 * The title is absolute rather than a template the layout fills in, because
 * the home page's title already names the brand and a template would name it
 * twice. One rule, `headTitle`, then answers for every page.
 */
export function pageMetadata(page: PageRecord): Metadata {
  const title = headTitle(page);
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: page.path, languages: languageAlternates(page) },
    robots: indexedRobots,
    openGraph: {
      images: [{ ...openGraphImage(page.locale), alt: title }],
      type: "website",
      url: page.path,
      siteName: brand,
      locale: openGraphLocale[page.locale],
      alternateLocale: openGraphLocale[page.locale === "lt" ? "en" : "lt"],
      title,
      description: page.description,
    },
  };
}
