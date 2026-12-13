# Product

<!-- impeccable:product-schema 1 -->

The record of what the KastProductions site sells, to whom, and what it must never claim. Rewritten on 2026-12-13 from the outreach in `kstulgys/lt-ai-jobs-leads` (`scripts/emails.py`), after the owner chose the new offer, the languages, the price rule and the look (ADR-0008, ADR-0009, ADR-0010).

## Platform

web

## Users

The buyer is a person at a Lithuanian company who is about to hire, or has just failed to hire, someone for back-office work: a CEO or owner of a small or mid-size company, a finance director or chief accountant, an operations or HR lead, a compliance lead at a fintech. Most arrive from an outreach email that names their own open vacancy, so they already know the pitch in one paragraph; the site has to make it believable. Others come from a search in Lithuanian ("buhalterinės apskaitos paslaugos", "sąskaitų apdorojimas", "darbo užmokesčio skaičiavimas") or from a peer. They read on a laptop at work or on a phone between meetings. Their job on the site is to decide, in a few minutes, whether the work will be done right, who answers for it, where their documents go, and what it costs compared with the hire.

A second reader is the English-speaking finance team at a Vilnius fintech or shared-service centre. The `/en` twin serves them.

Crawlers, unfurl scrapers and answer engines are readers too. What they read from the built export is tested (ADR-0001).

## Product Purpose

KastProductions is run by one founder in Vilnius, Lithuania. It delivers finished back-office work: an AI agent does most of it, the founder checks every result and answers for it, and the client pays one fixed monthly fee lower than the cost of the role. The site exists to make a buyer start the free two-week trial. Success is an email in the mailbox from a company that wants the trial on its real documents.

## Positioning

The client buys the finished work, not software: nothing to install, learn or run. A named person checks every result and answers for it. The fee is fixed and lower than a hire, with no recruiting, training or holiday cover. The first two weeks run on the client's real documents, and a result that is not good enough costs nothing. Documents stay in the EU, or on the client's own servers.

## Operating Context

The work the site names: bookkeeping (source documents, purchase and sales invoices, bank reconciliation, monthly VAT and i.SAF), invoices (accounts payable and receivable, matching to orders, chasing overdue payments), payroll (pay, timesheets, holiday pay, Sodra and VMI filings), order administration, financial reporting (month-end pack, variances, consolidation prep), KYC/AML first-pass checks, credit control and collections, insurance claims intake, HR administration, public procurement documents and customs declarations. Calls to action are mailto links. There is no booking tool, and `bookingUrl` stays empty.

## Capabilities and Constraints

- The site is a Next.js 16 static export with Tailwind CSS v4 and shadcn/ui. `bun run test` builds the site and tests the export.
- The content module is the one source of every fact and of every word more than one page prints, in both languages (ADR-0004, ADR-0009).
- Lithuanian at `/`, English at `/en`, every page in both (ADR-0009). Lithuanian copy is natural business Lithuanian, the register of the outreach email; English copy is British English.
- Every URL the old site served keeps working through a permanent redirect (ADR-0008).

## Brand Commitments

- The name is KastProductions, written as one word. The legal name is in `company` in the content module.
- The design is Checked (ADR-0010). `DESIGN.md` records the system.
- Other people's names belong to them. Claude and AWS are named in text where data residency is explained, never as logos.

## Evidence on Hand

- 17 companies the founder built software for, and 6 references about him, quoted as written. They show who does the work; they are not clients of this offer and the page must not say they are.
- The fit test and the list of work, from the lead pipeline.
- The data residency facts: EU servers, Claude through the AWS Bedrock EU region, client infrastructure on request.

There is no client, case study, metric or testimonial for this offer yet. Every example of a hand-back is synthetic and carries a visible "Example" label. Do not invent a figure, a client, a saving or a testimonial, and do not put an invented number in a slot that reads as a statistic.

## Product Principles

1. **A real person answers.** Every result is checked by a named person, and the page says who.
2. **State only what a reader can check.** Facts come from the content module; examples say they are examples.
3. **The buyer's words.** Name the work the way the vacancy names it. Never make the buyer learn "agent" vocabulary to follow the argument.
4. **One offer.** Finished work for a monthly fee, started with a free trial. Nothing else is sold on the site.

## Accessibility & Inclusion

WCAG AA: body text and controls meet AA contrast, focus is visible on every interactive element, every page has a skip link and a correct heading order, and every image has alt text. A reader whose system asks for dark mode gets the light page, fully legible. A reader who asks for reduced motion gets the end state at once.
