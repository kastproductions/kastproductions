---
name: KastProductions
description: Ledger. A Swiss twelve-column grid on white, full-width ink rules, Newsreader set large and flush left, a paper work log as the hero, and one red pen for the checker's tick, the primary action and the closing block.
colors:
  paper: "#ffffff"
  ink: "#121212"
  prose: "#2a2a2a"
  faint: "#5c5c5c"
  rule: "#121212"
  hairline: "#d9d6cf"
  sheet: "#f6f3ec"
  pen: "#b8380e"
  pen-hover: "#9a2d0a"
  pen-foreground: "#ffffff"
  destructive: "#b42318"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.75rem, 0.6rem + 6.6vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 1.3rem + 2.2vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  index:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.25rem + 1.5vw, 2.625rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  statement:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 1.15rem + 1.1vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1.24
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.25
  lede:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1875rem, 1.05rem + 0.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  note:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    lineHeight: 1.35
rounded:
  none: "0"
spacing:
  columns: "12"
  gutter: "1.5rem"
  margin: "clamp(1.25rem, 4vw, 3.5rem)"
  page: "85rem"
  section: "clamp(3.5rem, 7vw, 6.5rem)"
  measure: "66ch"
components:
  button-primary:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.pen-foreground}"
    rounded: "{rounded.none}"
    height: "56px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.pen-hover}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "40px"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  document-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
  closing-block:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.pen-foreground}"
---

# Design System: KastProductions

## Overview

**Creative North Star: "Ledger"**

The site sells finished repetitive work that a named person checks and answers for, to an operations, service, sales, HR or finance lead at a Lithuanian company in any sector (ADR-0012). The design is built from the material of that work: paper documents, ledger rules and the checker's red pen. ADR-0011 records the choice and what it replaced (Checked, which the owner called generated-looking).

Its composition comes from Swiss editorial pages (the Gosteli-Archiv site was the reference): an oversized serif set flush left on a strict column grid, full-width ink rules between sections, an extreme jump in scale between display and body, and one full-bleed colour block. Its idea comes from the work: the home page's first screen shows one day's work log set as paper, a line for each function with what came in and what was done, and the red ticks of the person who checked it, labelled "Pavyzdys" / "Example".

The tone is calm, exact and plain. Nothing floats, glows or rounds off. There is one theme, and it is light.

**Key characteristics:**

- White paper, near-black ink, a twelve-column grid you can feel in every edge.
- Sections divided by full-width 1px ink rules, never by tinted bands, cards or shadows.
- Newsreader at a regular weight, large and flush left; Schibsted Grotesk for every other word.
- One red pen: the checker's tick, the primary action, the closing block. Nothing else is coloured.
- Square corners everywhere.
- Every section takes its own form. No section repeats another's.

## The anti-slop rules

Breaking one is a bug. `tests/anti-slop.test.ts` holds the ones the built HTML can show.

1. No rounded cards, no soft shadows, no pill badges, no pill buttons. The radius and shadow scales are removed from the theme; a `rounded-*` or `shadow-*` class fails the suite.
2. No centred hero. Headings set flush left on the grid.
3. No section repeats another section's form. No check-mark bullet lists: the red tick is reserved for a checked result in an example and for the fit test.
4. Structure comes from full-width ink rules and the column grid. One full-bleed colour block per page at most (the closing trial).
5. Body copy is ink at 17px or larger; secondary copy is never lighter than 4.5:1. No tiny grey note under a heading.
6. Scale contrast: display at about 6–7rem on a desktop, statements at about 2rem in the serif, body at 17px.
7. Every example is a real-looking document with plausible Lithuanian structure and no real company or person except Karolis as the checker, labelled "Pavyzdys" / "Example" in small sans, never a badge.

## Colors

The values live in `:root` in `src/app/globals.css`. Components read them through tokens (`text-ink`, `bg-pen`, `border-rule`, shadcn's own), never as a raw value; the export suite fails a page that states a colour in a class or a style.

- **Paper** (`#ffffff`): the page. The viewport's theme colour and the manifest take it from `src/app/theme.ts`.
- **Ink** (`#121212`, 18.7:1): headings, body copy that must be read first, every rule (`rule` is ink).
- **Prose** (`#2a2a2a`, 14.4:1): longer body copy.
- **Faint** (`#5c5c5c`, 6.7:1 on paper, 6.0:1 on sheet): a label, a caption, a side remark.
- **Sheet** (`#f6f3ec`) and **hairline** (`#d9d6cf`): only inside a document artefact. Sheet is its paper, hairline the soft line between its rows.
- **Pen** (`#b8380e`, 5.8:1 on paper, and white reads on it at 5.8:1): the checker's tick, the primary button, the closing block, a link's hover. **Pen hover** (`#9a2d0a`) is the pressed fill. **Pen foreground** is the white set on it.

The focus ring is ink, 2px at a 3px offset, on every surface: ink on pen reads at 3.2:1.

### Named rules

**The Pen Rule.** The red pen marks what was checked, where a person acts, and the one block a page closes on. A heading, a rule, a number or a table cell is never red.

**The One Theme Rule.** There is no dark theme, no `dark` class and no rule that answers `prefers-color-scheme: dark`. `color-scheme` is `light`.

## Typography

**Serif:** Newsreader (with Georgia, Times New Roman), at 400, for the h1, the h2s, the work index, statements, a question, a stop on the timeline, a signature's name.
**Sans:** Schibsted Grotesk (with Helvetica Neue, Arial) for the body, labels, controls and every word inside a document. A figure in a document's column sets its digits in tabular numerals (`Figure` in `src/components/document.tsx`).

Both load through `next/font/google` in `src/app/root-document.tsx` with Latin Extended, so ą, č, ę, ė, į, š, ų, ū, ž render in the one face. Tailwind reads them as `font-heading` and `font-sans`.

### The ramp

The steps are `--text-*` tokens in `src/app/globals.css`; `src/lib/utils.ts` names every step for `cn`. A size off the ramp is drift.

- **Display** (6–7rem desktop, 2.75rem phone): the h1 (`HeroTitle`) and the closing block's heading.
- **Headline** (up to 3.25rem): a section's h2 (`SectionTitle`).
- **Index** (up to 2.625rem): a row of the work index.
- **Statement** (up to 2.125rem): a paragraph a section says first and loudest (`Statement`), the pull quote.
- **Title** (1.3125rem, serif): a question, a timeline stop, a signature's name, a ledger table's head and total.
- **Lede** (up to 1.375rem, sans): the paragraph under the h1.
- **Body** (17px): reading text.
- **Note**, **small**, **label**: the chrome, and the inside of a document.

No heading, button or label is set in capitals. A heading carries no emphasis of its own. There is no italic and no fake handwriting.

## Layout

Content sits in `wrap` (at most 85rem inside margins of 20–56px) on `grid-page`: twelve columns, 24px gutters. Below `md` everything takes the full width; a component places itself with `md:col-span-*` and `lg:col-start-*`.

A page is a stack of `Section`s, each under a full-width ink rule. The first screen is `PageHero`: the copy (h1, lede, action) in columns 1–7 and the page's document artefact in columns 8–12, after the action on a phone; a page with no artefact lets the copy run to column 10. The last is `TrialBlock`.

### A function page's forms

1. Hero: the back link, heading, lede and trial; the function's own document right (an emailed order entered as ERP lines, a morning's request queue, a tender requirements list, an invoice and its entry, a new employee's paperwork, a KYC file note), its ticks the page's one entrance.
2. What you send: a list of enclosures across the page, the form each comes in as a plain tag.
3. What the agent does: a numbered sequence under ink rules, five in a row or six in two rows of three.
4. What I check: the checker's list on a sheet, a red tick beside each line.
5. Where it stops: the cases on rules beside the heading, then the signature row (prepares, checks, signs).
6. The price rule as one statement, then the closing block.

About: Karolis's statement as the h1, the register facts in three ruled cells, the why in two editorial columns, the references as pull quotes two to a row with square portraits.

Breakpoints: `sm` 35.0625rem, `md` 55.0625rem, `lg` 67.5625rem. Every page reads at 390px and 1440px in both languages with no sideways scroll; check the Lithuanian page first, it runs longer.

### The home page's forms

1. Hero: heading, lede, the pen button with "Kaip tai vyksta" / "How it works"; the work log artefact right (a table of time and function, what came in, what was done; on a phone each line stacks under its time).
2. Fit test: the label in columns 1–3, four cells across 4–12 between vertical rules, each a serif statement under a red tick.
3. Work index: a table of contents; each function is a ruled row (serif name with its sectors under it in small sans, one-line description, arrow) and the row is the link; under it the six sectors as a grid of ruled cells, quieter, in the sans.
4. How it works: a timeline, one ink line across the grid with a tick down at each stop; it runs down the left edge on a phone.
5. Who checks and who signs: a signature row like the foot of a document (`Signatures`).
6. Data: one full-width statement under a plain label.
7. Price: a two-column ledger table closed by a double rule and a total in words. No number.
8. Behind it: Karolis's statement, the companies as a run-in list, one reference as a pull quote with a square portrait.
9. Questions: the label left, the accordion right between ink rules.
10. The closing trial: the one full-bleed pen block.

## Components

- **Buttons** (`src/components/ui/button.tsx`): square. `default` is the pen with white type (the trial, one per view); `outline` an ink edge on paper (the header's trial, the menu button); `paper` white with ink type, on the pen block.
- **The trial action** (`TrialAction` in `src/components/section.tsx`): the pen button, the trial promise and the mailbox in plain text. `TrialBlock` closes a page with it on the pen.
- **Links**: ink with an underline; a link that leads on (`PullLink`) turns to the pen on hover.
- **Document parts** (`src/components/document.tsx`): `Artefact` (the figure, its `ExampleLabel` and caption, `data-example`, and `data-entrance` for the page's one entrance), `Paper` (the sheet), `PaperHead`, `PaperLabel`, `Figure`, `PenTick` (the checker's tick, an icon built with lucide-react's factory) and `CheckedBy` (the checker's line). The home page's work log is `src/components/hero-work-log.tsx`. Each function page's document is `src/components/work-document.tsx`, set from its record in `src/content/work-documents.ts`: the parties, the tables, a tick beside each line the checker matched and an open ring beside the one that waits for the client, the question it leaves, and the checker's line. Every company or VAT code in an example is one repeated digit (111111111, LT222222222222), and a currency stands in a column or row heading, never beside a figure.
- **Document page** (`src/components/pages/document-page.tsx`): contact, privacy, terms and imprint. The text in one 65ch reading column, its contents listed on the left from md.
- **Accordion** (`src/components/ui/accordion.tsx`): questions in the serif between ink rules, a plus that turns to a cross.
- **Header**: the wordmark left; the page links, the language switch (printed in the language it leads to) and the outline trial right; a full-width ink rule under it. Below `md` the links fold into a sheet.
- **Footer**: an ink rule, link columns on the grid, the register facts in small sans.

## Motion

One entrance a page at most, on the home page and each function page: the checker's ticks draw themselves on the hero document (on the home page the work log), one after another, ending on "Patikrino: Karolis Stulgys" (`animate-tick`, staggered through `--tick-delay`, inside the artefact's `data-entrance`). Each tick's path is measured as 1 and the dash runs from all gap to all line, so at rest, and with `prefers-reduced-motion: reduce` (which turns every animation off), the tick stands drawn. Nothing else moves unless a reader asks it to.

## Do's and don'ts

### Do

- **Do** read every colour through a token and every size from the ramp.
- **Do** write every word in both languages, and check the Lithuanian page at 390px.
- **Do** show the work itself as a document, labelled "Pavyzdys" / "Example", where a page needs a picture.
- **Do** give each section a form of its own.

### Don't

- **Don't** round a corner, cast a shadow, tint a band or box a section.
- **Don't** centre a hero or a heading.
- **Don't** draw an illustration or an ornament. The export suite fails an SVG that is not a lucide-react icon.
- **Don't** set a heading, a label or a button in capitals, or put a number in front of a section.
- **Don't** use the red pen for anything but a checked result, the primary action and the one closing block.
- **Don't** print a price, or put an invented figure where it reads as a statistic.
