/*
 * The structured data graph: what a crawler is told about the company in
 * machine-readable form. It lives in one module so that every page serialises
 * its graph the same way, and so a page can add the nodes that are true only on
 * that page without restating the ones that are true everywhere.
 *
 * A node states only what the company can support. A claim we cannot back is
 * worse than no claim: it fails validation and costs trust.
 */
import {
  aboutPage,
  brand,
  companyProfiles,
  contactEmail,
  founder,
  founderProfiles,
  homeOf,
  type Locale,
  localized,
  location,
  type PageRecord,
  pageUrl,
  siteUrl,
  termsPage,
  work,
} from "@/content";

/* A question a page answers, in the words it prints. */
export type Question = { q: string; a: string };

/* A schema.org node. The shape is free-form on purpose: schema.org vocabulary
 * is wider than any type we would write here, and the graph is data, not code. */
export type GraphNode = Record<string, unknown>;

/*
 * The key a node carries: the page's URL, then a fragment naming the node. One
 * function writes every key in the graph, so the site URL is spelled one way
 * throughout: `https://www.kastproductions.com/#organization` for a node true
 * of the whole site, `…/apie#webpage` for a node about a page below it.
 *
 * `pageUrl` leaves the home page's trailing slash off, because a canonical tag
 * has to name one address and that is the address this site names. A key is not
 * an address, though, and two spellings of one key are two entities to whoever
 * reads the graph, so the home page's key keeps the slash the site-wide keys
 * carry. Nodes point at each other by key, so a page node can say it belongs to
 * the company without repeating the company.
 */
function nodeId(path: string, fragment: string): string {
  return `${path === "/" ? `${siteUrl}/` : pageUrl(path)}#${fragment}`;
}

/* The three nodes true of the whole site key off its root, in both
 * languages: one company, one founder and one site, whichever language a
 * crawler reads them in. */
export const organizationId = nodeId("/", "organization");
export const founderId = nodeId("/", "founder");
export const websiteId = nodeId("/", "website");
export const serviceId = nodeId("/", "service");

/*
 * The logo a search engine may show beside the company. It has to be a raster
 * image of at least 512 pixels square, so it is a committed PNG in `public/`
 * drawn from `src/app/icon.svg`. The SVG stays as the favicon, where a browser
 * wants a vector and a crawler never looks. Regenerate the PNG with:
 *
 *   rsvg-convert -w 512 -h 512 src/app/icon.svg -o public/logo.png
 */
const logo = { path: "/logo.png", width: 512, height: 512 };

/* Where the company works, and so where the one Service is offered. */
const lithuania: GraphNode = { "@type": "Country", name: "Lithuania" };

const organization = (locale: Locale): GraphNode => ({
  "@type": "Organization",
  "@id": organizationId,
  name: brand,
  url: siteUrl,
  email: contactEmail,
  description: homeOf(locale).description,
  founder: { "@id": founderId },
  /* The city we work from. There is no street address and no telephone, which
   * is why this is an Organization and not a LocalBusiness subtype: nobody
   * walks in, and a subtype we cannot furnish invites validation it fails. */
  address: {
    "@type": "PostalAddress",
    addressLocality: location.city,
    addressCountry: location.countryCode,
  },
  areaServed: lithuania,
  /* The mailbox people already write to. */
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: contactEmail,
  },
  /* The company's own public profiles, so a crawler can corroborate that the
   * entity exists off this website. The founder's personal profiles are his,
   * and stay on the Person node. */
  sameAs: companyProfiles,
  knowsAbout: [
    "Bookkeeping",
    "Invoice processing",
    "Payroll",
    "Order administration",
    "Financial reporting",
    "KYC and AML checks",
    "AI agents",
  ],
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}${logo.path}`,
    width: logo.width,
    height: logo.height,
  },
});

const person = (locale: Locale): GraphNode => ({
  "@type": "Person",
  "@id": founderId,
  name: founder,
  jobTitle: "Founder",
  /* The page that describes him, so a crawler that follows the node lands
   * where the founder is written about and not on the home page. */
  url: pageUrl(aboutPage[locale].path),
  worksFor: { "@id": organizationId },
  sameAs: founderProfiles,
});

const website = (locale: Locale): GraphNode => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: brand,
  description: homeOf(locale).description,
  publisher: { "@id": organizationId },
  inLanguage: ["lt", "en"],
});

/* What the one Service is called, in the words of CONTEXT.md ("Finished
 * work"). A machine reads it and no page prints it, so it is written here
 * rather than in the content module. */
const serviceName = localized({
  lt: "Atliktas buhalterinis ir administracinis darbas",
  en: "Finished back-office work",
});

/*
 * The one thing the company sells (ADR-0008): the finished work, in
 * Lithuania, for a monthly fee set after the trial. The kinds of work are
 * its types, in the reader's language. There is no `offers`: the fee is set
 * from the volume the trial shows, so any price here would be one no client
 * is quoted. The terms page states how the service is sold.
 */
const service = (locale: Locale): GraphNode => ({
  "@type": "Service",
  "@id": serviceId,
  name: serviceName[locale],
  description: homeOf(locale).description,
  url: pageUrl(homeOf(locale).path),
  provider: { "@id": organizationId },
  areaServed: lithuania,
  serviceType: work.map((item) => item.name[locale]),
  termsOfService: pageUrl(termsPage[locale].path),
});

/* The nodes that are true on every route, in the language a page is read
 * in. Each language's root layout renders these, and a page adds its own on
 * top rather than repeating them. */
export const siteNodes = (locale: Locale): GraphNode[] => [
  organization(locale),
  person(locale),
  website(locale),
  service(locale),
];

/*
 * One question the page answers, in the words it prints. Both strings come off
 * the same list the page renders, so an answer engine that lifts the answer
 * lifts what a reader reads.
 */
function question(item: Question): GraphNode {
  return {
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  };
}

/*
 * The page itself, as a node. It points at the site and the company by `@id`
 * rather than restating either: the layout already said both, on this route
 * and on every other one.
 *
 * A page that answers questions says so on this node rather than on a second
 * node beside it: two nodes claiming one address are two pages to whoever
 * reads the graph, and only one of them is real.
 */
function webPage(page: PageRecord, questions?: Question[]): GraphNode {
  return {
    "@type": questions ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": nodeId(page.path, "webpage"),
    url: pageUrl(page.path),
    name: page.title,
    description: page.description,
    /* The day this page's copy last changed, off the page record, which is the
     * one place it is written. Never the clock the build runs on: a date
     * stamped at build time tells a crawler that every page changed on every
     * deploy, and a crawler that learns our dates are worthless stops reading
     * them. */
    dateModified: page.date,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: page.locale,
    /* The trail from the home page to this one, on every page but the home
     * page, which is where the trail starts. */
    ...(page.path === homeOf(page.locale).path
      ? {}
      : { breadcrumb: { "@id": nodeId(page.path, "breadcrumbs") } }),
    ...(questions ? { mainEntity: questions.map(question) } : {}),
  };
}

/*
 * Where the page sits: the home page of its language, then the page. Two
 * levels is the whole depth of this site, and a crumb trail that claims more
 * than that is wrong.
 */
function breadcrumbs(page: PageRecord): GraphNode {
  return {
    "@type": "BreadcrumbList",
    "@id": nodeId(page.path, "breadcrumbs"),
    itemListElement: [
      { "@type": "ListItem", position: 1, name: brand, item: pageUrl(homeOf(page.locale).path) },
      { "@type": "ListItem", position: 2, name: page.title, item: pageUrl(page.path) },
    ],
  };
}

/*
 * The nodes one page adds to the site-wide ones, from that page's record and
 * from what the page prints: the page itself with the questions it answers,
 * and the trail back to the home page of its language.
 *
 * A page states no question where it answers none, so it passes only what it
 * has. A home page carries no trail, because it is where every trail starts,
 * and a crumb trail of one item claims a depth this site does not have. No
 * page states an offer: the fee is set after the trial (ADR-0008), so there
 * is no price to state.
 */
export function pageNodes(
  page: PageRecord,
  printed: { questions?: Question[] } = {},
): GraphNode[] {
  return [
    webPage(page, printed.questions),
    ...(page.path === homeOf(page.locale).path ? [] : [breadcrumbs(page)]),
  ];
}

/*
 * A graph, ready for the inner HTML of a `<script type="application/ld+json">`.
 * `<` becomes `\u003c` so no string in the graph can close the script tag.
 */
export function graphHtml(nodes: GraphNode[]): string {
  const graph = { "@context": "https://schema.org", "@graph": nodes };
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
