# Product

<!-- impeccable:product-schema 1 -->

The record of what the KastProductions site sells, to whom, and what it must never claim. Rewritten on 2026-12-13 from the outreach in `kstulgys/lt-ai-jobs-leads` (`scripts/emails.py`), after the owner chose the new offer, the languages, the price rule and the look (ADR-0008, ADR-0009, ADR-0010), and widened on 2026-12-14 from finance to any sector (ADR-0012).

## Platform

web

## Users

The buyer is a person at a company who is about to hire, or has just failed to hire, someone for repetitive work, in any sector: a CEO or owner of a small or mid-size company, an operations or logistics lead, a head of customer service, a sales or HR lead, a finance director or chief accountant, a compliance lead at a fintech or an insurer. Most arrive from an outreach email that names their own open vacancy, so they already know the pitch in one paragraph; the site has to make it believable. Others come from a search in Lithuanian ("užsakymų administravimas", "klientų aptarnavimas", "buhalterinės apskaitos paslaugos") or from a peer. They read on a laptop at work or on a phone between meetings. Their job on the site is to decide, in a few minutes, whether the work will be done right, who answers for it, where their documents go, and what it costs compared with the hire.

A second reader is the English-speaking team at a Vilnius fintech, logistics company or shared-service centre. The `/en` twin serves them.

Crawlers, unfurl scrapers and answer engines are readers too. What they read from the built export is tested (ADR-0001).

## Product Purpose

KastProductions is a company in Vilnius, Lithuania, founded by Karolis Stulgys. It delivers finished repetitive work in any sector: an AI agent does most of it, a person on our side checks every result, the company answers for it, and the client pays one fixed monthly fee lower than the cost of the role. The site exists to make a buyer start the free two-week trial. Success is an email in the mailbox from a company that wants the trial on its real documents.

## Positioning

The client buys the finished work, not software: nothing to install, learn or run. A person on our side checks every result, and the company answers for it. The fee is fixed and lower than a hire, with no recruiting, training or holiday cover. The first two weeks run on the client's real documents, and a result that is not good enough costs nothing. Documents stay in the EU, or on the client's own servers.

## Operating Context

The site names the work by function, each with examples from several sectors (ADR-0012): orders and logistics (order entry, confirmations, CMR and shipping documents, load tracking, customs declarations), customer requests (the shared inbox, replies from the client's knowledge base, returns and complaints, the CRM), sales administration (quotes, the CRM, tender documents and submissions), finance and accounting (bookkeeping, invoices, payroll, credit control, the VAT return, month-end reports), HR administration (contracts, orders, Sodra notifications, timesheets, leave, onboarding) and compliance and checks (KYC/AML first pass, sanctions and PEP screening, contract review against a playbook, insurance claim documents). The sectors it names are where that work exists (logistics and transport, wholesale and e-commerce, manufacturing, financial services and fintech, insurance, professional services), never clients. Calls to action are mailto links. There is no booking tool and no form.

## Capabilities and Constraints

- The site is a Next.js 16 static export with Tailwind CSS v4 and shadcn/ui. `bun run test` builds the site and tests the export.
- The content module is the one source of every fact and of every word more than one page prints, in both languages (ADR-0004, ADR-0009).
- Lithuanian at `/`, English at `/en`, every page in both (ADR-0009). Lithuanian copy is natural business Lithuanian, the register of the outreach email; English copy is British English.
- The site speaks as the company, in the first person plural ("we" / "mes"), never as one person (`tests/voice.test.ts`).
- Every URL the old site served keeps working through a permanent redirect (ADR-0008).

## Brand Commitments

- The name is KastProductions, written as one word. The legal name is in `company` in the content module.
- The design is Shelf (ADR-0013). `DESIGN.md` records the system.
- Other people's names belong to them. Claude and AWS are named in text where data residency is explained, never as logos.

## Evidence on Hand

- 17 companies the founder built software for, and 6 references about him, quoted as written. They show the founder's background; they are not clients of this offer and the page must not say they are.
- The fit test and the list of work, from the lead pipeline.
- The data residency facts: EU servers, Claude through the AWS Bedrock EU region, client infrastructure on request.

There is no client, case study, metric or testimonial for this offer yet. Every example of a hand-back is synthetic and carries a visible "Example" label. Do not invent a figure, a client, a saving or a testimonial, and do not put an invented number in a slot that reads as a statistic.

## Product Principles

1. **A person checks, the company answers.** A person on our side checks every result before it goes back, and the company answers for it. No page says or implies the company is one person, and none states a team size, a job title we do not have, a certification or an office. The founder is named where that is a fact: the about page, the register entry, the references about him.
2. **State only what a reader can check.** Facts come from the content module; examples say they are examples.
3. **The buyer's words.** Name the work the way the vacancy names it. Never make the buyer learn "agent" vocabulary to follow the argument.
4. **One offer.** Finished work for a monthly fee, started with a free trial. Nothing else is sold on the site.

## Accessibility & Inclusion

WCAG AA: body text and controls meet AA contrast, focus is visible on every interactive element, every page has a skip link and a correct heading order, and every image has alt text. A reader whose system asks for dark mode gets the light page, fully legible. A reader who asks for reduced motion gets the end state at once.
