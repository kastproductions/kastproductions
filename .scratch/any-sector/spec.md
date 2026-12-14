# Spec: widen the offer from accounting to any repetitive work, any sector

Status: ready-for-agent

The owner, 2026-12-14: "I do not like that the copy is very focused on accountant. It should more generic because ai can build any automations for any sector." Read ADR-0012 first, then PRODUCT.md, CONTEXT.md and ADR-0011 (the Ledger design, unchanged). The design, the languages, the routes machinery and the test seam stay; this changes the offer's scope, the copy, the six work pages and their example documents.

## Problem Statement

A logistics manager, a shop owner or a head of customer service who lands on the site reads "Buhalterinę apskaitą, sąskaitų tvarkymą, darbo užmokestį ar KYC patikras" in the hero, an invoice in the artefact, and six work pages of which four are finance. They conclude this is an accounting service and leave, although their own repetitive work (order entry, support inbox, CRM updates, shipment documents, timesheets) passes the same fit test.

## Solution

The site sells finished repetitive work in any sector, named by function. The promise, the fit test, the trial, the price rule, who checks and who signs, and EU data stay exactly as they are.

### Message changes (both languages; natural Lithuanian, British English)

- Hero heading stays: "Atliktas darbas, ne dar viena programa." / "Finished work, not another piece of software."
- Hero lede, generic: an AI agent takes over the repetitive work your team does every day (orders, customer requests, documents, reports, checks), in any sector; Karolis checks every result and answers for it; fixed monthly fee lower than a new hire. Draft: "Pasikartojantį darbą, kurį jūsų komanda atlieka kasdien – užsakymus, klientų užklausas, dokumentus, ataskaitas ar patikras – perima AI agentas. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę, nei kainuotų naujas darbuotojas." / "An AI agent takes over the repetitive work your team does every day: orders, customer requests, documents, reports and checks. I check every result and answer for it. You pay one fixed monthly fee, lower than the cost of a new hire."
- Hero artefact: replace the invoice with one day's work log ("Darbų žurnalas, 2026-12-11" / "Work log"), five or six lines from different functions and sectors, each with what came in and what was done, red ticks on the checked ones, one line waiting for the client's decision, "Patikrino: Karolis Stulgys". Examples: an emailed order entered into the ERP and confirmed (wholesale); a customer return request answered with a drafted reply (e-commerce); CMR and invoice matched for a delivered load (logistics); a supplier invoice posted (any company); a new employee's documents prepared (HR); a new client screened against sanctions lists (fintech). All fictional, codes as repeated digits.
- Work index: six functions with pages (below), each row naming two or three sectors where that work lives. The remaining roles from the lead pipeline become examples inside the function pages, not a separate list.
- A short "Sectors" strip or line on the home page listing sectors where this work exists (logistics and transport, wholesale and e-commerce, manufacturing, financial services and fintech, insurance, professional services), phrased as where the work exists, never as clients.
- The FAQ, "how it works", price table and closing block lose finance-only wording ("bruto darbo užmokestis" may stay in the hire-cost table; "deklaracijos" etc. only where the example is finance).
- About, contact, terms, privacy: replace accounting-specific phrasing with the generic scope; no new claims.
- Titles and descriptions of the home page and every record rewritten for the generic scope, within the suite's limits.

### The six functions (pages in both languages)

| Function | LT path | EN path | What the agent does (examples across sectors) | Example document |
|---|---|---|---|---|
| Orders and logistics / Užsakymai ir logistika | `/uzsakymai-ir-logistika` | `/en/orders-and-logistics` | enters orders from email/PDF into the system, confirms them, prepares CMR and shipment documents, tracks loads and updates customers, prepares customs declarations from invoices and packing lists | an order email turned into an order confirmation with ERP lines |
| Customer requests / Klientų užklausos | `/klientu-uzklausos` | `/en/customer-requests` | sorts the shared inbox, answers routine questions from your knowledge base, drafts replies for the rest, handles returns and complaints by your rules, updates the CRM | a ticket queue with categories, drafted replies and one escalated |
| Sales administration / Pardavimų administravimas | `/pardavimu-administravimas` | `/en/sales-administration` | prepares quotes from price lists, keeps the CRM clean, reviews tender documents and checks requirements, prepares submissions | a tender requirements checklist |
| Finance and accounting / Finansai ir apskaita | `/finansai-ir-apskaita` | `/en/finance-and-accounting` | bookkeeping, incoming invoices matched to orders, payroll, overdue payment reminders, month-end reports (the current six finance facts, condensed) | the current invoice → ledger entry |
| HR administration / Personalo administravimas | `/personalo-administravimas` | `/en/hr-administration` | contracts and orders, Sodra notifications, timesheets, leave records, onboarding paperwork | a new-employee onboarding checklist |
| Compliance and checks / Atitiktis ir patikros | `/atitiktis-ir-patikros` | `/en/compliance-and-checks` | KYC/AML first pass, sanctions and PEP screening, contract review against your playbook, insurance claims document checks; the final decision stays with your responsible person | the current KYC file note |

Each page keeps the Ledger work-page form: heading and lede, artefact, what you send, numbered steps, what is checked, where it stops (signatory where one applies), price rule, trial action. Reuse the existing payslip, variance table and order confirmation documents where they fit (payroll and reporting move inside Finance and accounting as examples, not separate pages).

### Redirects (permanent)

`/buhalterine-apskaita`, `/saskaitu-apdorojimas`, `/darbo-uzmokestis`, `/finansines-ataskaitos` → `/finansai-ir-apskaita`; `/uzsakymu-administravimas` → `/uzsakymai-ir-logistika`; `/kyc-aml-patikros` → `/atitiktis-ir-patikros`; the English twins likewise (`/en/bookkeeping`, `/en/invoice-processing`, `/en/payroll`, `/en/financial-reporting` → `/en/finance-and-accounting`; `/en/order-administration` → `/en/orders-and-logistics`; `/en/kyc-aml-checks` → `/en/compliance-and-checks`); `/failed-payment-recovery` → `/finansai-ir-apskaita`. Every redirect destination must be a built page (the suite already checks this).

### Glossary

Update CONTEXT.md: **Work** is one kind of repetitive work, grouped under a **Function** (add the term), in any sector; drop the finance-first wording. PRODUCT.md's Users and Operating Context widen to operations, customer service, sales, HR and finance leads in any sector.

## Testing Decisions

The export suite stays the seam. Existing tests that list the six work pages read them off the content module, so they follow. Add one assertion: the home page hero (`#hero` or the first section) does not name accounting-specific terms ("buhalter", "apskait", "bookkeep", "accounting") — the home page may still name finance inside the work index. All anti-slop assertions keep passing. Lint and the full suite pass; screenshots of `/`, `/en`, two function pages at 1280 and 390, checked by eye.

## Out of Scope

A sector page per industry, prices as numbers, case studies, new visual language.
