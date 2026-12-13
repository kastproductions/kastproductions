# KastProductions

Website for KastProductions, Vilnius, Lithuania. KastProductions delivers finished back-office work to Lithuanian companies: bookkeeping, invoices, payroll, order administration, financial reporting, KYC/AML checks and more. An AI agent does most of the work, the founder checks every result and answers for it, and the client pays one fixed monthly fee, lower than the cost of the role, after a free two-week trial on its real documents. Documents stay in the EU.

The site is Lithuanian at `/` and English under `/en`, with a twin of every page in each language.

Live at [www.kastproductions.com](https://www.kastproductions.com).

Read `PRODUCT.md` (what is sold, to whom, what the site must never claim), `CONTEXT.md` (the words the site and the code use) and `docs/adr/` (the decisions) before changing what the site says.

## Tech Stack

- **Framework**: Next.js 16 (App Router, static export, two root layouts in route groups)
- **Styling**: Tailwind CSS v4 utilities, and shadcn/ui components on Base UI (`components.json`, style `base-nova`). The theme lives in `src/app/globals.css`
- **Fonts**: Newsreader for headings and Schibsted Grotesk for every other word, both through `next/font` with Latin Extended for the Lithuanian letters
- **Language**: TypeScript (strict)
- **Runtime**: Bun

## The design

The design is called Checked (ADR-0010): a white page, near-black ink, headings in a transitional serif (Newsreader) in sentence case, body and controls in one sans (Schibsted Grotesk), and one muted olive (`#55600f`) for the places a person acts and for the mark that says a result was checked. There is one light theme and no drawn picture. `DESIGN.md` is the full system and `PRODUCT.md` the brief; read both before a design change. Every page follows the same rules, and breaking one is a bug.

1. **A band, a unit and a rule are the structure.** A `Band` is one course of the page. A `Unit` splits it into a head column and a body column under one rule that runs the width of the content. Rows and lists sit on hairlines with no box around them. The only things lifted off the page are the example documents (`shadow-sheet`): what a client sends and what comes back.
2. **The olive (`signal`) means someone acts, or something was checked.** It fills the primary button (the trial), sets a link that leads on, colours the check mark and the "Pavyzdys" / "Example" label. A rule, a number or a table cell is never olive.
3. **The serif is for headings only.** The h1 (`text-display`) and a section's h2 (`text-headline`) are Newsreader at a book weight. Everything else, buttons and labels included, is Schibsted Grotesk in sentence case. There are no mono strings.

A heading carries no emphasis of its own: no italic word, no coloured word, and no label above it.

Motion is one entrance, on the home page only: the hero's hand-back panel rises part by part and ends on the founder's check (`data-entrance` in `src/components/hand-back.tsx`). Nothing else moves unless a reader asks it to, and `prefers-reduced-motion` gets the end state at once.

A number in front of a row means the rows are a sequence. Only the steps an agent takes in order earn `<Rows sequence>`.

Every style is a utility in the component that draws it. A font size is a step on the type ramp in `globals.css` (`text-display`, `text-headline`, `text-lede`, `text-body`, `text-note`, `text-label` and the rest, listed in `DESIGN.md`), never an arbitrary value. Colours are the semantic tokens in `globals.css` (`text-prose`, `text-faint`, `border-hairline`, `bg-signal`, and shadcn's own), never a raw value. A shape that recurs across pages is a component in `src/components/section.tsx`, and a control is a shadcn/ui component in `src/components/ui`, themed in its own source. Add or update one with `bunx --bun shadcn@latest add <name>`; check `--diff` first, because every file in `src/components/ui` carries local changes.

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production (static export to ./out)
bun run build

# Build the export, then read it with the test suite
bun run test

# Lint
bun run lint
```

Open [http://localhost:3000](http://localhost:3000) for the Lithuanian site and [http://localhost:3000/en](http://localhost:3000/en) for the English one.

## The two languages

Lithuanian is the default and lives at the root, with Lithuanian paths; English lives under `/en` (ADR-0009). The static export has no middleware, so the language is fixed by where a page's file sits:

- `src/app/(lt)/layout.tsx` is the root layout of every Lithuanian page and `src/app/(en)/layout.tsx` of every English one. Route groups do not change URLs, so `(lt)/apie/page.tsx` is `/apie` and `(en)/en/about/page.tsx` is `/en/about`. Both layouts render `RootDocument` from `src/app/root-document.tsx`, which writes `<html lang>`, the fonts, the skip link, the site-wide graph and the analytics, so the two layouts differ in the language and nothing else.
- `src/app/global-not-found.tsx` is the 404 (`experimental.globalNotFound` in `next.config.ts`), because no layout sits above both languages. It is in Lithuanian, with a way into each home page.
- Every page has a **page record** per language, made in pairs with `twinPages({ lt, en })`, so each record names its twin. `pageMetadata` turns a record into the title, description, canonical URL, `hreflang` alternates (`lt`, `en` and `x-default`, which names the Lithuanian page), robots directive and unfurl fields. The header's language switch leads to the twin.
- Every word is written once per language with `localized({ lt, en })`. The Lithuanian copy fixes the type and the English copy must match it key for key, so a missing translation fails `tsc`.

Lithuanian copy is natural business Lithuanian, the register of the outreach email. English copy is British English. The voice is first person singular: one founder checks the work.

## Project Structure

```
src/app/
  (lt)/
    layout.tsx           # Root layout of every Lithuanian page
    page.tsx             # / (the home page)
    buhalterine-apskaita/, saskaitu-apdorojimas/, darbo-uzmokestis/,
    uzsakymu-administravimas/, finansines-ataskaitos/, kyc-aml-patikros/
                         # The six work pages
    apie/, kontaktai/    # About, contact
    privatumas/, salygos/, rekvizitai/
                         # Privacy, terms, imprint
    unfurl.png/route.tsx # The Lithuanian unfurl card, written to out/unfurl.png
  (en)/
    layout.tsx           # Root layout of every English page
    en/                  # The same pages under /en, English paths
      unfurl.png/route.tsx  # The English unfurl card, out/en/unfurl.png
  root-document.tsx      # What both root layouts render: <html lang>, fonts, skip link,
                         #   site-wide graph, analytics; and site-wide metadata
  global-not-found.tsx   # The 404, a whole document of its own
  head-directives.ts     # `pageMetadata`: everything a page tells a machine in its head,
                         #   from its record; `languageAlternates`, which the sitemap uses too
  structured-data.ts     # The schema.org graph: Organization, founder (Person), WebSite and
                         #   one Service on every page; each page's WebPage (FAQPage where
                         #   it prints questions) and breadcrumb
  unfurl-card.tsx        # The Open Graph card, drawn per language from the home heading
  sitemap.ts             # sitemap.xml: both languages, each page's date and alternates
  llms.txt/route.ts      # llms.txt: every page in both languages with its description
  robots.ts, manifest.ts # robots.txt and the web app manifest
  globals.css            # The Checked theme: tokens, type ramp, breakpoints, the inverse
                         #   surface, the entrance keyframes, the few base rules
  theme.ts               # The page colour as hex, for the viewport and the manifest
  icon.svg, favicon.ico  # The brand mark
src/content/             # Every fact and every shared word, in both languages
  index.ts               # Re-exports the rest, and `indexablePages`: every page record,
                         #   both languages, which the sitemap, llms.txt and the suite walk
  locale.ts              # The two locales, `localized`, the Open Graph locale names
  records.ts             # `PageRecord`, `twinPages`, `pageUrl`
  site.ts                # Facts written once (brand, mailbox, founder, register entry,
                         #   clients, references), the trial action, the price rule, and
                         #   the words of the header and the footer
  home.ts                # The home page's records and every word it prints, the FAQ included
  work.ts                # The eleven kinds of work; the six with pages, each with its
                         #   records and copy (`workPageList`)
  pages.ts               # The records of about, contact and the legal pages
src/components/
  pages/                 # One component per kind of page, drawn in either language:
                         #   home, work-page (all six), about, contact, privacy, terms,
                         #   imprint, and legal-document (what the legal pages share)
  page-shell.tsx         # Header, main, footer and the page's own graph nodes
  site-chrome.tsx        # The header (links, language switch, trial) and the footer
  mobile-nav.tsx         # The header's menu button on a narrow screen; loads the sheet
  menu-sheet.tsx         #   on first press, so no page ships it up front
  section.tsx            # The shapes every page is built from: Band, Unit, UnitHead,
                         #   HeroFrame, HeroTitle, Lede, Prose, Rows, FactRows, PullLink,
                         #   TrialAction and TrialBand (the one action)
  hand-back.tsx          # The hero's two example documents and the page's one entrance
  clients-strip.tsx      # The companies the founder built software for
  analytics.tsx          # Vercel Web Analytics tags, and one event per mailto click
  ui/                    # shadcn/ui components (accordion, badge, button, sheet)
src/lib/utils.ts         # `cn`, which knows every step of the type ramp
public/
  reviewers/             # Portraits for the references on the about page
  logo.png               # icon.svg at 512px, for the Organization node and the manifest
tests/                   # The suite; see "Tests"
vercel.json              # Permanent redirects from every retired URL
```

## Tests

`bun run test` builds the export and then reads it with `bun test`. The suite has one seam: the files in `out/` (ADR-0001). It asserts what a crawler, an unfurl scraper, a screen reader and the tracker read, and it imports no page component, no metadata object and no route handler.

That seam was chosen for a reason worth remembering. Next.js merges metadata shallowly, so a page that declares its own `openGraph` object silently loses the inherited image. A metadata object can look correct while the built page unfurls blank, which means a test over the objects would pass through the whole fault. Only the build output shows it.

The content module is imported for one reason: the route list follows `indexablePages`, the list the sitemap walks, so a pair of page records added there is covered in both languages with no test edit. A route the suite cannot find in the export is a failure, never a skip.

What the suite is not for: the shape of a metadata object, the text of a source file, or a snapshot of a page. No test pins a sentence. Copy changes often, and a suite that pins copy gets deleted.

```
tests/
  export.ts                 # Shared helpers: the export root, the routes from the page
                            #   records, readers for tags, meta, links and JSON-LD
  head.test.ts              # One h1, a self canonical, the record's title and description,
                            #   short enough to print whole; the sitemap and robots file
  languages.test.ts         # <html lang> per locale; every page names its twin and
                            #   x-default and is named back; the switch leads to the twin;
                            #   no euro amount on any page; the trial mail on both home pages
  sitemap.test.ts           # Real dates, no build time, the same alternates as each head
  llms-txt.test.ts          # llms.txt lists the sitemap's URLs, each with its description
  opengraph.test.ts         # A card per language, 1200 by 630 on the paper colour; each
                            #   page's image, title, description and og:locale; robots
  structured-data.test.ts   # The company, founder, site and one Service on every page,
                            #   no offer; the logo; the profiles
  page-graph.test.ts        # Each page's own node: date, language, breadcrumb, no price
  questions.test.ts         # The questions a page prints are its FAQ node, and only those
  home.test.ts              # The home page's section order, its examples, its work links
  work-pages.test.ts        # The six work pages: numbered steps, an example hand-back,
                            #   the trial mail named for the work, the way back to the list
  about.test.ts, contact.test.ts, legal.test.ts
                            # Who answers, how to write, the legal pages and the register
  examples.test.ts          # Every synthetic part carries the Example label in its language
  motion.test.ts            # One entrance at most; reduced motion gets the end state
  theme.test.ts             # One light theme, the fonts, every colour through a token
  accessibility.test.ts, definition-lists.test.ts, images.test.ts
                            # Heading order, named icons, dl structure, alt text and sizes
  chrome.test.ts            # The header and the footer use no word CONTEXT.md avoids
  analytics.test.ts         # Every page loads the tracker and counts a mailto click
  redirects.test.ts         # Every retired path redirects permanently to a built page
```

The Rich Results Test and the Search Console coverage report stay manual. A local suite tells you what the build emitted, never what Google accepted.

## Content

Every fact the copy carries and every word more than one page prints lives in `src/content/`, once per language under the same key. ADR-0004 says where the rest goes: a page of which there is one (about, contact, each legal page) keeps its prose in its own component in `src/components/pages/`, written with `localized`; a kind of page that shares markup (the six work pages) keeps its words on its records, and one component draws them all. A sentence that more than one page prints, such as the trial promise or the price rule, is written once in `site.ts`.

What a page tells a machine rather than a reader is not in the content module: the head is `src/app/head-directives.ts` and the graph is `src/app/structured-data.ts`.

No price number is printed anywhere (ADR-0008). The fee is set after the trial from the real volume, so the site prints the price rule (`priceRule`) and the graph states one Service with no offer. `tests/languages.test.ts` fails a page that prints a euro amount, and `tests/page-graph.test.ts` a graph that states a price.

`company` holds what the Lithuanian register of legal entities holds: the legal name, the legal form, the registration code, the VAT number, the registered address and the director. The imprint prints those six under `registerLabels`, and `contactEmail` under them; nothing else goes on that page. `company.registeredAddress` is not `location`: the copy says Vilnius, where the founder works, and the register holds an address in the Lazdijai district.

The privacy and terms texts carry an OWNER REVIEW note on their records in `src/content/pages.ts`: the owner reads both, and the Lithuanian copy, before the site goes live.

## Adding a page

A page is one pair of records and two route files, one per language.

1. Add the records with `twinPages` in the content module (`pages.ts` for a page of which there is one), and put the pair in `indexablePages` in `src/content/index.ts`:

   ```ts
   export const aboutPage = twinPages({
     lt: { path: "/apie", title: "...", name: "Apie", description: "...", date: "2026-12-13" },
     en: { path: "/en/about", title: "...", name: "About", description: "...", date: "2026-12-13" },
   });
   ```

2. Write the page once in `src/components/pages/`, taking the locale, with its prose in `localized({ lt, en })`, wrapped in `PageShell` with the page's record. A page that prints questions passes the same list as `questions`, and its graph states an FAQ node.

3. Add the two route files, which only hand the component the language:

   ```tsx
   // src/app/(lt)/apie/page.tsx
   import { AboutPage } from "@/components/pages/about";
   import { aboutPage } from "@/content";
   import { pageMetadata } from "../../head-directives";

   export const metadata = pageMetadata(aboutPage.lt);

   export default function Page() {
     return <AboutPage locale="lt" />;
   }
   ```

   The English one is the same under `src/app/(en)/en/about/page.tsx`, with `aboutPage.en` and `locale="en"`.

Nothing else moves: the canonical, the alternates, the language switch, the unfurl fields, the sitemap entry with its date, the `llms.txt` lines, the graph nodes and the suite's coverage all follow from the records. A record's title is the page's own and `pageMetadata` puts the brand after it, so keep the two under about 60 characters, and the description under 160. The date is the day the copy last changed (`git log -1 --date=short -- <file>`), so editing the words on a page means editing its date in the same commit.

## Adding a kind of work

`work` in `src/content/work.ts` lists every kind of work we take, in both languages, named the way a vacancy names it. Each one must pass the fit test in `CONTEXT.md`. A kind of work without a page is one entry there: the home page lists it.

A kind of work with a page is an entry in `workPageList` as well: the `work` it is about (found by its English name with `workNamed`), its record pair, and its copy in both languages (`WorkPageCopy`: heading, lede, what the client sends, the steps, what is checked, where it stops for a person, the signatory, an example hand-back). Then add the two route files:

```tsx
// src/app/(en)/en/bookkeeping/page.tsx
import { WorkPage } from "@/components/pages/work-page";
import { workPageAt } from "@/content";
import { pageMetadata } from "../../../head-directives";

const entry = workPageAt("/en/bookkeeping");

export const metadata = pageMetadata(entry.record.en);

export default function Page() {
  return <WorkPage entry={entry} locale="en" />;
}
```

`workPages` is derived from `workPageList`, so the footer, the home page's link to it, the sitemap, `llms.txt`, the graph's `serviceType` and the suite pick it up. The trial mail from the page is titled with the work's name (`workTrialSubject`).

## Claims

Every claim on the page is either verifiable or labelled as an example.

Real, and may be stated as fact: the 17 companies the founder built software for and the 6 references about him, quoted as written in English in both languages; the register entry; the data residency facts (EU servers, Claude through the AWS Bedrock EU region, the agent on the client's own servers on request). The companies and references are evidence of who does the work, not clients of this offer, and every page that prints them heads them as his software career.

Synthetic, and labelled wherever a reader could read it as fact: the hero's two documents on the home page and the example hand-back on each work page. Each carries a visible "Pavyzdys" / "Example" label (a `Badge` with `variant="signal"`, the word from `chrome.example`), and the element that holds it carries `data-example`, which `tests/examples.test.ts` holds to the label. A new synthetic part takes the same mark. There is no client, case study, metric or testimonial for this offer yet. Do not invent one, and do not put an invented figure in a slot that reads as a statistic.

The legal pages state nothing the company cannot back: no certification, no audited standard, no insurance, no "GDPR compliant". `tests/legal.test.ts` fails a page that claims one.

Other people's names belong to them. Claude and AWS are named in text where data residency is explained, never as logos.

## Deployment

The site is a static export (`output: "export"` in `next.config.ts`). Vercel hosts production and pull request previews from `./out`.

`vercel.json` carries the permanent redirects for every URL the old site served (ADR-0008): the retired pages go to `/` (or, for `/failed-payment-recovery`, to the invoice processing page), the old English `/about`, `/contact`, `/privacy`, `/terms` and `/imprint` go to their `/en/...` twins, and the two old unfurl image URLs (`/og.png`, `/opengraph-image`) go to `/unfurl.png`. `tests/redirects.test.ts` lists the retired paths itself, so a redirect dropped from the file fails there.

No `Content-Type` header is needed. `llms.txt` and the two `unfurl.png` cards are written under their own names, extension and all, so a static host reads the type off the extension. The cards are route handlers rather than the `opengraph-image` file convention, because inside a route group Next.js appends a hash to a metadata route's path; `src/app/unfurl-card.tsx` explains.

The unfurl cards fetch Newsreader and Schibsted Grotesk from Google Fonts during `bun run build`, so the build machine needs network access. They read their colours from the tokens in `src/app/globals.css`. Their URL in `src/app/head-directives.ts` carries a version query: a scraper caches an unfurl on the image URL for months, so redrawing the card means bumping `unfurlVersion` in the same commit.

## Analytics

The site counts visits with Vercel Web Analytics (ADR-0002). The processor is Vercel Inc., the company that already serves the site: the tracker sets no cookie and stores nothing on the visitor's device, a visitor is identified by a hash of the incoming request, and that hash is discarded 24 hours later. That is why the site carries no consent banner. The data points it keeps per visit are listed in [Vercel's privacy documentation](https://vercel.com/docs/analytics/privacy-policy), which is the source a privacy policy should state, rather than this file.

`src/components/analytics.tsx` writes two tags into every page the build emits: the queue stub Vercel documents for plain HTML, and a deferred `script` tag for `/_vercel/insights/script.js`. The deployment serves that path itself, so no third-party host is contacted, and the path exists only once Web Analytics is turned on for the project in the Vercel dashboard. An ad blocker that blocks `/_vercel/insights/*` drops the visit.

Every call to action is a `mailto:` link (there is no booking tool and no form), so a click on one is the nearest thing to a conversion the site can observe. One delegated listener counts them all as a `mailto` event. Its `door` is the mail subject the link carries, which names the page's work ("Nemokamas bandymas: Buhalterinė apskaita") or the trial, and its `page` is the path the reader clicked from. Custom events need a Vercel Pro plan. Page views do not, so a project on the Hobby plan counts visits and drops events.

## Environment Variables

None. The site reads no build variable, and analytics is turned on for the project in the Vercel dashboard rather than by a key in this repository.
