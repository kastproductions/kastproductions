/*
 * What each page says about itself. The site-wide nodes are the same wherever a
 * crawler lands, so this file reads the ones a route adds on top: the page with
 * the date its copy last changed and its language, and the way here from the
 * home page of that language. No page states an offer: the fee is set after
 * the trial (ADR-0008), so a price in the graph would be one the page cannot
 * hold to.
 *
 * The route list comes from the page records, so a pair added there is
 * covered with no edit here. Dates are read out of the records rather than
 * written down a second time: the suite tracks the copy instead of pinning it.
 */
import { expect, test } from "bun:test";
import { homeOf, pageUrl } from "../src/content";
import {
  type GraphNode,
  graphNodes,
  indexableRoutes,
  nodesOfType,
  readExport,
  type Route,
  siteUrl,
} from "./export";

function only(found: GraphNode[], type: string, path: string): GraphNode {
  if (found.length !== 1) {
    throw new Error(`${path} declares ${found.length} ${type} nodes; it promises one.`);
  }
  return found[0];
}

/*
 * The key a node of this page carries. Every identifier in the graph keys off
 * the site URL with the slash after the host, which the identifier test below
 * holds the whole graph to. A page below the root carries that slash in its
 * path already; the Lithuanian home page's own address ends at the host, so
 * its key is the one place the two spellings part.
 */
function keyFor(route: Route, fragment: string): string {
  return `${route.path === "/" ? `${siteUrl}/` : route.url}#${fragment}`;
}

for (const route of indexableRoutes) {
  test(`${route.path} describes itself as a page`, () => {
    const page = only(nodesOfType(readExport(route.file), "WebPage"), "WebPage", route.path);
    expect(page.url).toBe(route.url);
    expect(page["@id"]).toBe(keyFor(route, "webpage"));
    /* It belongs to the site the layout declares, rather than restating it. */
    expect(page.isPartOf).toEqual({ "@id": `${siteUrl}/#website` });
  });

  test(`${route.path} states the date its copy last changed`, () => {
    const page = only(nodesOfType(readExport(route.file), "WebPage"), "WebPage", route.path);
    /* The date comes off the page record, which is the one place it is written.
     * A date the build stamps tells a crawler that every page changed on every
     * deploy, and a crawler that learns our dates are worthless stops reading
     * them: the reason `sitemap.test.ts` checks the sitemap for a clock too. */
    expect(page.dateModified).toBe(route.date);
  });

  test(`${route.path} spells the site URL one way in every identifier`, () => {
    const stated = JSON.stringify(graphNodes(readExport(route.file)));
    const ids = [...stated.matchAll(/"@id":"([^"]+)"/g)].map(([, id]) => id);
    expect(ids.length).toBeGreaterThan(0);
    /* An identifier is a key rather than an address, and two spellings of one
     * key are two entities to a crawler: a page keyed as `…com#webpage` beside
     * a company keyed as `…com/#organization` describes two sites. Every key
     * carries the slash after the host. */
    expect(ids.filter((id) => !id.startsWith(`${siteUrl}/`))).toEqual([]);
  });

  test(`${route.path} states the language it is written in`, () => {
    const page = only(nodesOfType(readExport(route.file), "WebPage"), "WebPage", route.path);
    expect(page.inLanguage).toBe(route.locale);
  });

  test(`${route.path} states no offer and no price`, () => {
    /* A Service with an `offers` price, or any node that names a price, is
     * a number the site does not print and the client is never quoted. */
    const stated = JSON.stringify(graphNodes(readExport(route.file)));
    expect(stated).not.toMatch(/"offers"|"price"|"minPrice"|"priceSpecification"|"Offer"/);
  });

  /* A home page is where every trail starts, and a crumb trail of one item
   * claims a depth this site does not have. */
  if (route.path === homeOf(route.locale).path) continue;

  test(`${route.path} says how a reader got here from the home page of its language`, () => {
    const trail = only(
      nodesOfType(readExport(route.file), "BreadcrumbList"),
      "BreadcrumbList",
      route.path,
    );
    const items = trail.itemListElement as GraphNode[];
    expect(items.map((item) => item.item)).toEqual([pageUrl(homeOf(route.locale).path), route.url]);
    expect(items.map((item) => item.position)).toEqual([1, 2]);
  });
}
