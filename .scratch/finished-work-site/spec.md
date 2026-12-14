# Spec: rebuild the site around finished back-office work

Status: ready-for-agent

Decided with the owner on 2026-12-13 (all five recommendations accepted). Read `PRODUCT.md`, `CONTEXT.md`, ADR-0008, ADR-0009 and ADR-0010 before any ticket. The source of the offer is the outreach generator in the `kstulgys/lt-ai-jobs-leads` repository (`scripts/emails.py`, `scripts/classify.py`, `README.md`); the facts below are copied from it.

## Problem Statement

A finance lead at a Lithuanian company gets an email, in Lithuanian, that names their own open vacancy ("Accounting Specialist", "Darbo užmokesčio buhalteris") and offers the finished work in its place: an AI agent does most of it, the sender checks every result and answers for it, the fee is fixed and lower than the hire, the first two weeks are free on real documents, and the documents stay in the EU. They click through to kastproductions.com and land on an English page about building custom AI agents, coding agents that open pull requests, eval suites and Slack channels. Nothing on it matches the email. The reader cannot confirm the offer, cannot find their kind of work, cannot see what it costs or where their documents go, and leaves.

## Solution

The whole site is rebuilt to sell one thing: finished back-office work for a fixed monthly fee, started with a free two-week trial. It is Lithuanian at `/` and English at `/en`, with a twin of every page in each. The home page makes the email's promise believable in the order a finance lead doubts it: what you get, which work, how the trial and the month run, who checks and answers for it, where the data stays, what it costs against the hire, who is behind it, the questions, and one action. Six kinds of work get their own page. Every old page is retired and its URL redirects. The look is Checked (ADR-0010).

### The message, fixed

These lines carry the offer. Workers may adjust a word for rhythm but not the claim.

| | Lithuanian | English |
|---|---|---|
| Hero heading | Atliktas darbas, ne dar viena programa. | Finished work, not another piece of software. |
| Hero lede | Buhalterinę apskaitą, sąskaitas, darbo užmokestį ar KYC patikras atlieka AI agentas. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę nei naujo darbuotojo kaštai. | An AI agent does your bookkeeping, invoices, payroll or KYC checks. I check every result and answer for it. You pay one fixed monthly fee, lower than the cost of a new hire. |
| Primary action | Pradėti nemokamą bandymą | Start the free trial |
| Trial | Pirmos dvi savaitės – su jūsų tikrais dokumentais. Jei rezultatas netiks, nieko nemokate. | The first two weeks run on your real documents. If the result isn't good enough, you pay nothing. |
| Data | Duomenys lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude) naudoju per AWS Bedrock ES regioną. Jei reikia, agentą įdiegiu jūsų infrastruktūroje. | Your data stays in the EU: the agent runs on European servers, and I use the AI model (Claude) through the AWS Bedrock EU region. If you need it, I install the agent on your own infrastructure. |
| Price rule | Fiksuota mėnesio kaina nustatoma po bandymo, pagal tikrą darbų apimtį, ir visada mažesnė nei šios pozicijos kaštai jums. Be atrankos, apmokymo ir atostogų pavadavimo. | One fixed monthly fee, set after the trial from the real volume, and always lower than what the role costs you. No recruiting, training or holiday cover. |

The voice is first person singular ("I check"): one founder answers for the work, and the email speaks that way. The company name appears in the chrome and the legal pages.

Amended on 2026-12-14 (`.scratch/company-voice`): the owner said a site that speaks as one person reads as a one-person company and costs trust. Every page now speaks as the company, first person plural ("we check" / "patikriname"), and no page says or implies the company is one person. The founder is named in the third person where that is a fact (the about page, the register entry, the references). The fixed lines above that say "I" read "we" on the site.

### The fit test (printed on the home page)

We take a piece of work only when all four hold: a person is paid to do it today; it repeats every month; a mistake in it is expensive; an agent can do most of it while a person checks and signs. (LT: už šį darbą šiandien mokama žmogui; jis kartojasi kas mėnesį; klaida jame brangiai kainuoja; didžiąją dalį gali atlikti agentas, o žmogus patikrina ir pasirašo.)

### The work

Six kinds with their own page, in this order, each with its Lithuanian and English path:

| Work | LT path | EN path | What the agent does (from the outreach) |
|---|---|---|---|
| Bookkeeping / Buhalterinė apskaita | `/buhalterine-apskaita` | `/en/bookkeeping` | enters source documents, posts purchase and sales invoices, reconciles the bank, prepares the monthly VAT return and i.SAF file |
| Invoices / Sąskaitų apdorojimas | `/saskaitu-apdorojimas` | `/en/invoice-processing` | reads incoming invoices, matches them to orders, posts them, chases overdue payments |
| Payroll / Darbo užmokestis | `/darbo-uzmokestis` | `/en/payroll` | calculates pay, timesheets and holiday pay, prepares the Sodra and VMI filings |
| Order administration / Užsakymų administravimas | `/uzsakymu-administravimas` | `/en/order-administration` | enters orders into your system, confirms them to customers, handles the accompanying documents |
| Financial reporting / Finansinės ataskaitos | `/finansines-ataskaitos` | `/en/financial-reporting` | builds the month-end reporting pack, variance analysis, consolidation prep |
| KYC/AML checks / KYC ir AML patikros | `/kyc-aml-patikros` | `/en/kyc-aml-checks` | first-pass KYC file review, sanctions and PEP screening, transaction alert review; the final call stays with your compliance officer |

Listed on the home page without a page of their own: credit control and collections, insurance claims intake, HR administration, public procurement documents, customs declarations. Their one-line descriptions are in `scripts/emails.py` (`EN` and `LT` maps).

## User Stories

1. As a finance lead who clicked from the outreach email, I want the first screen to say the same thing the email said, in Lithuanian, so that I know I am in the right place.
2. As a finance lead, I want to read in one sentence that I buy the finished work and not software, so that I know nobody on my team has to learn a tool.
3. As a finance lead, I want to see who checks every result and answers for it, by name, so that I know a person is accountable and not a machine.
4. As a finance lead, I want to see an example of what I send and what comes back, so that I can picture the month without a call.
5. As a reader of the example, I want it labelled "Pavyzdys" / "Example", so that I do not mistake it for a real client's data.
6. As a finance lead, I want to find my kind of work in a list that names it the way my vacancy named it, so that I can tell whether it fits.
7. As a finance lead, I want to read the four conditions work must meet, so that I can judge my own work against them before I write.
8. As a chief accountant, I want a page for bookkeeping that names the documents it takes, the steps the agent does, what is checked, and what I still sign, so that I can judge whether the result will be right.
9. As a payroll lead, I want the payroll page to name Sodra and VMI filings and holiday pay, so that I know it covers Lithuanian payroll, not a generic one.
10. As a compliance lead at a fintech, I want the KYC page to say the final decision stays with my compliance officer, so that I know my obligations are respected.
11. As a reader of any work page, I want to see where the agent stops and waits for a person, so that I know nothing leaves my company unchecked.
12. As a finance lead, I want to know how the free two-week trial runs, step by step, so that I know what I must hand over and what I get.
13. As a finance lead, I want to know I pay nothing if the trial result is not good enough, so that starting costs me no risk.
14. As a finance lead, I want to know how the monthly fee is set and that it is lower than the role costs me, so that I can compare it with a hire.
15. As a finance lead, I want to see what a hire really costs (salary, employer contributions, recruiting, training, holiday cover) set against one fixed fee, so that the comparison is concrete, without invented numbers.
16. As a CEO, I want to know where my documents are processed and which AI model is used, so that I can answer my own data protection questions.
17. As a company whose rules forbid outside processors, I want to know the agent can run on my own servers, so that the offer is still open to me.
18. As a buyer, I want to know who is behind the company, with his background and references, so that I can judge whether to trust him with finance work.
19. As a buyer, I want the references to be clearly about the founder's software work, so that I am not misled into thinking they are clients of this service.
20. As a buyer, I want answers to the questions I would ask on a call (what if the agent makes a mistake, who is liable, what systems, how long to start, can I stop, what about confidentiality), so that I can decide without a call.
21. As a buyer, I want one clear action, starting the free trial, that opens an email already addressed and titled, so that I can write in a minute.
22. As a buyer clicking the action on a work page, I want the email subject to name that work, so that the founder knows what I want.
23. As an English-speaking finance manager, I want every page in English under `/en`, so that I can read it in my working language.
24. As any reader, I want a language switch in the header that takes me to the same page in the other language, so that I do not lose my place.
25. As a reader with a screen reader, I want each page's `lang` to match its language, so that it is read with the right voice.
26. As someone who saved an old link (`/custom`, `/backlog`, `/slack`, `/issue-to-pull-request`, a job page, `/about`, `/contact`, the legal pages), I want it to lead somewhere sensible, so that I do not hit a 404.
27. As a search engine, I want each page to declare its language twin, so that I show Lithuanian searchers the Lithuanian page.
28. As a search engine, I want a sitemap listing both languages with their dates and alternates, so that every page is found.
29. As an answer engine, I want an `llms.txt` that lists every page in both languages with its description, so that I can answer what KastProductions does.
30. As a crawler, I want structured data that describes the service, the founder and the questions answered, with no invented price, so that what I read matches the page.
31. As a person sharing the link on LinkedIn, I want an unfurl image and title in the page's language, so that the preview matches the page.
32. As a reader on a phone, I want the hero, the example and the action to work on a narrow screen, so that I can decide between meetings.
33. As a reader who asks for reduced motion, I want the end state at once, so that nothing moves.
34. As a reader checking the company, I want the imprint in both languages with the register facts, so that I can verify it against Registrų centras.
35. As a buyer, I want terms that describe this service (the trial, the monthly fee, what is checked, cancellation, confidentiality), so that I know what I agree to.
36. As a buyer, I want a privacy page that says what the site collects and how client documents are handled, so that I can trust the process.
37. As the owner, I want every word in one content module per language under shared keys, so that a page cannot exist in one language only.
38. As the owner, I want no price number printed anywhere, so that the site never contradicts a fee set after a trial.

## Implementation Decisions

- **One offer.** Every route, component, content entry and test that exists only for the old offer is deleted: the custom door, the catalogue and product page (issue to pull request), the backlog page and its plans, the Slack and channel components, the five job pages and job rows, the eval suite explainer, the agent console, the run record, the spec sheet, the stop point, the plan cards and prices. Nothing is kept "for later".
- **Redirects.** `vercel.json` carries a permanent redirect for every retired path: `/custom`, `/standing-agents`, `/backlog`, `/issue-to-pull-request`, `/slack`, `/eval-suite`, `/work` go to `/`; `/failed-payment-recovery` goes to `/saskaitu-apdorojimas`; `/content-publishing`, `/social-scheduling`, `/support-ticket-triage`, `/shopify-operations` go to `/`; the old English pages `/about`, `/contact`, `/privacy`, `/terms`, `/imprint` go to their `/en/...` twins. `/og.png` keeps its redirect.
- **Locales.** Two locales, `lt` (default, at the root) and `en` (under `/en`). Read the Next.js 16 guides in `node_modules/next/dist/docs/` on internationalization, route groups and multiple root layouts before choosing the mechanism; the requirement is that the static export writes `<html lang="lt">` on Lithuanian pages and `<html lang="en">` on English ones, with no runtime middleware (static export has none).
- **Page records gain a language and a twin.** A page record states its locale, path, title, description and copy date, and names its twin. `pageMetadata` writes the canonical plus `alternates.languages` for `lt`, `en` and `x-default` (the Lithuanian page). Every list that walks records (sitemap, `llms.txt`, the suite's routes) walks both languages.
- **Content module by locale.** Every word exists once per language under the same key, in a shape the type system checks, so a missing translation fails the type check. Facts that do not change with language (founder, company register entry, contact email, client list, references quoted as written, paths) are written once. ADR-0004 still holds: prose a single page prints lives in its route file, once per language, unless a kind of page shares markup (the six work pages do, so their words live on the work records).
- **Work records.** A work record holds: the role name in both languages, the one-line description, whether it has a page, and for the six with pages: title and description for search, heading, lede, what you send, the steps the agent does, what is checked, where it stops for a person (the signatory where one applies), and an example hand-back. One shared work-page component draws all six.
- **Calls to action.** One primary action site-wide: start the free trial, a mailto to the contact address with a subject that names the page's work (or "Nemokamas bandymas" / "Free trial" from pages with no work) and a body with three prompts: what work, roughly how many documents a month, which system you use today. The analytics event per click stays.
- **Design: Checked (ADR-0010).** Newsreader for headings through `next/font` with `latin-ext` (Lithuanian letters), one sans for body and controls (keep Schibsted Grotesk unless it lacks a glyph), no mono strings. White page, near-black ink, one muted olive (around `#55600f`, adjusted for AA on white) for the primary action, links that lead on, and the checked mark. Tokens in `globals.css`; sizes on the type ramp; one entrance on load (the hero's hand-back panel); reduced motion gets the end state.
- **Hero composition.** Centered serif heading in two or three lines, lede, primary action and a secondary link to "how it works". Below it, inside the first viewport on a laptop, two panels side by side (stacked on a phone): "Ką atsiunčiate" / "What you send" (a month's documents: purchase invoices, a bank statement, a payroll timesheet) and "Ką gaunate atgal" / "What comes back" (entries posted, bank reconciled, VAT return drafted, two items waiting for your decision, "Patikrino: Karolis Stulgys" with the checked mark). Both carry the Example label.
- **Home page order.** Hero; the fit test with the list of work (six linked, five listed); how it works (trial, then the month); who checks and who signs; where the data stays; the price rule against the role cost; who is behind it (founder, the companies he built software for, references, labelled as his software career); questions; closing action.
- **About, contact, legal.** About and contact are rewritten for the new offer in both languages. Terms are rewritten for a service (trial, monthly fee, checking, liability limited to the fee, cancellation at month end, confidentiality, data processing in the EU); privacy covers the site and how client documents are processed (EU, Claude through AWS Bedrock EU, no training on client data). Both legal texts carry a note in the content module for the owner to review; the imprint prints the register entry in both languages.
- **Machine layer.** Sitemap entries carry `xhtml:link` alternates or Next's `alternates.languages`; `llms.txt` lists both languages; the schema.org graph states the Organization, the founder as Person, one Service with `areaServed` Lithuania and no `offers` price, and an FAQ node where a page prints questions; the Open Graph image is rendered per language.
- **Docs follow.** `README.md`, `DESIGN.md` and the comments in `globals.css` and the layouts describe Checked and the bilingual structure, not Signed off.

## Testing Decisions

- The one seam stays the built export (ADR-0001): every test reads files in `out/` and `vercel.json`. No test imports a component or a metadata object. The content module may be imported only to list routes, as `tests/export.ts` does today.
- A good test asserts what a crawler or reader gets, not copy: no test pins a sentence.
- Tests for retired pages are deleted with the pages: backlog, custom/Slack/eval, job pages, links between doors and products, the spend-cap vocabulary test. Tests that still describe the site (head, Open Graph, sitemap, `llms.txt`, structured data, analytics, legal, contact, about, definition lists, images, examples, accessibility, theme) are rewritten for both languages.
- New assertions: every page has `<html lang>` matching its locale; every page names its twin and `x-default` in `hreflang` links, and the twin names it back; every page's language switch links its twin; every retired path in the redirect list has a permanent redirect and every redirect destination is a built page; no page prints a euro amount; every work page and the home page link the trial mailto; every example panel carries the Example label in the page's language; the graph states no offer price.
- Prior art: `tests/head.test.ts`, `tests/page-graph.test.ts`, `tests/examples.test.ts`, `tests/theme.test.ts`.
- `bun run lint` and `bun run test` pass at the end of every ticket.

## Out of Scope

- A booking tool, a contact form or any server code.
- Prices as numbers, a calculator, or a role-cost estimator.
- Case studies, client logos for this offer, or testimonials for this offer.
- Pages for the five kinds of work listed without a page.
- Changes to the lead pipeline repository.
- Dark mode.

## Further Notes

- The owner should read the Lithuanian copy and both legal texts before the site goes live; the PR says so.
- The founder's client list and references are English-language quotes about software work. Quote them as written in both languages, and head the section so it is plain they are about his career ("Prieš tai kūriau programinę įrangą šioms įmonėms" / "Before this, I built software for these companies").
