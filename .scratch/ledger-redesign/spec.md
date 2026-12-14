# Spec: the Ledger redesign

Status: ready-for-agent

The owner, 2026-12-13: "The UI/UX looks like AI slop. Use inspo mcp to improve it." Read ADR-0011 first. The copy, routes, content module, languages and tests of `.scratch/finished-work-site/` stay; this changes the visual layer and the composition of every page. Copy may be cut or split where a new form needs it (keep both languages in step, keep every claim), never extended with new claims.

## Problem Statement

A finance lead lands on the site and sees the same template every AI-built landing page has: a centered serif headline, two rounded cards with badges and shadows, then ten identical sections of small heading left and grey hairline list right, check-mark bullets and a muted accent. It reads as generated, and generated reads as careless, which is the opposite of what someone handing over their books needs to feel.

## Solution

A Swiss-grid editorial page built from the material of the work: paper documents, ledger rules and a checker's red pen.

### References (Inspo)

- `gosteli-archiv-ch`: oversized serif set flush left, a strict column grid with full-width rules, one full-bleed colour column; extreme scale jump between display and body.
- `formafantasma-com`: a page that reads like a document (preface, contents) with plain typography.
- `loops-so`, `granola-ai`: kept only for restraint in the hero copy.

### Rules (the anti-slop list; breaking one is a bug)

1. No rounded cards, no soft shadows, no pill badges, no pill buttons. Radius 0 everywhere except the focus ring.
2. No centered hero. Headings set flush left on the grid.
3. No section repeats another section's form. No check-mark bullet lists (the red tick is reserved for a checked result in an example and the fit test).
4. Structure comes from full-width 1px ink rules and the column grid, not from tinted bands or boxes. One full-bleed colour block per page at most (the closing trial on the home page).
5. Body copy is ink, at least 17px; secondary copy is never lighter than 4.5:1. No tiny grey notes under headings.
6. Scale contrast: display around 6–7rem on desktop (clamp down on phones), statement paragraphs around 2rem in the serif, body 17–18px.
7. Every example is a real-looking document (invoice, ledger entry, payroll slip, reconciliation, KYC file note) with plausible Lithuanian structure and no real company or person except Karolis as checker, labelled "Pavyzdys" / "Example" in small sans, not a badge.

### Tokens

- `paper` #ffffff, `ink` #121212, `prose` #2a2a2a, `faint` #5c5c5c (AA on white), `rule` = ink, `hairline` #d9d6cf (only inside documents), `sheet` #f6f3ec (the paper colour of a document artefact), `pen` vermilion around #b8380e (check AA ≥ 4.5:1 for text on white and for white text on it), `pen-foreground` #ffffff.
- Newsreader (regular 400, and italic only inside a document for handwritten-like notes is NOT allowed: no fake handwriting) for headings and statements; Schibsted Grotesk for body, labels, controls, and for figures inside documents use tabular numerals (`font-variant-numeric: tabular-nums`).

### Home page composition (desktop 12 columns, gutter 24px, max width ~1360px, margins clamp(20px, 4vw, 56px))

1. **Header**: wordmark left, links and language switch right, a square ink-outline trial button; a full-width ink rule under it.
2. **Hero**: columns 1–7 hold the heading at display size, the lede (sans, ~1.375rem, ink), the primary action (square vermilion button, white text) with the "how it works" text link, and the trial line. Columns 8–12 hold the artefact: a VAT invoice on `sheet` (series and number, seller "UAB „Pavyzdys“", buyer, three lines, PVM 21 %, total, set in tabular figures), and below it the ledger entry it became (account, debit, credit) and a red tick beside each checked line, ending with "Patikrino: Karolis Stulgys" and the date. The ticks draw on load (the page's one entrance). On a phone the artefact follows the action, full width.
3. **Fit test**: a label in columns 1–3 ("Kokį darbą imame"), and four cells across columns 4–12 separated by vertical rules, each a short serif statement with a red tick above. No numbers.
4. **Work index**: a full-width table of contents. Each of the six kinds with a page is a row: name in the serif at ~2.5rem left, the one-line description right, an arrow; the row is the link. Below, the five without pages as a quieter row list in the sans.
5. **How it works**: a horizontal timeline across 12 columns with three or four stops (trial days 1–14, the fee after the trial, every month), each stop under a rule tick on one line; stacks vertically on a phone.
6. **Who checks and who signs**: a signature row like the foot of a document: three columns ("Parengia: AI agentas", "Patikrina: Karolis Stulgys", "Pasirašo: jūsų atsakingas asmuo"), each with a ruled signature line and one sentence under it.
7. **Data**: one full-width statement in the serif at ~2rem (the data line), with the link to privacy.
8. **Price**: a ledger table, two columns ("Naujas darbuotojas" / "Atliktas darbas"), rows for each cost of a hire against the fee, closed by a double rule and a total row in words ("Kas mėnesį – penkios sąnaudų eilutės" vs "Viena fiksuota kaina, mažesnė"), no numbers.
9. **Behind it**: a large serif statement from Karolis in first person, the client names as a run-in typographic list, one reference set as a pull quote, with the note that these are about his software career.
10. **Questions**: label left, square-edged accordion right, ink rules between items.
11. **Closing trial**: the one full-bleed vermilion block: the heading in white serif at display size, a square white button with ink text, the trial line.
12. **Footer**: ink rule, columns of links, register facts in small sans.

### Work pages, about, contact, legal

- Work page: a header block like the home hero (heading flush left in columns 1–7, lede, action) with that work's own document artefact in columns 8–12 (bookkeeping: invoice to ledger; invoices: an incoming invoice matched to an order; payroll: a payslip line with Sodra and GPM rows; order administration: an order confirmation; reporting: a month-end variance table; KYC: a client file note with sanctions and PEP checks and "Galutinis sprendimas: jūsų atitikties pareigūnas"). Then "what you send" as a document list with file-type tags set as plain text, the steps as a ruled numbered sequence (numbers are allowed here because it is a real sequence), what is checked as a list with red ticks inside a `sheet` block (it is an example of a checker's list), where it stops for a person in the signature-row form, the price rule as one serif statement, the trial action.
- About: Karolis's statement large, then the sections in plain editorial columns; references as pull quotes in a two-column grid with portraits square (no circles).
- Contact, legal: a document page: narrow reading column (65ch) on the grid with a contents list left on desktop; legal text in sans, headings in serif.

## Testing Decisions

The export suite stays the seam (ADR-0001). Update `tests/theme.test.ts` and any test that pins the old tokens or components. Add export assertions for the anti-slop rules that can be read from the built HTML/CSS: no `rounded-` utility other than on the focus ring and none of `rounded-full` on buttons, no `shadow-` utility, no centered hero heading (`text-center` absent on the hero h1), the closing block exists once on the home page, the hero artefact carries the example label and the checker's name. Lint and the full suite pass. Take Playwright screenshots at 1280×800, full page at 1280, and 390×844 of `/`, `/en`, one work page and `/apie`, and look at them; fix what does not match this spec.

## Out of Scope

Copy changes beyond fitting the forms, new pages, dark mode, photography.
