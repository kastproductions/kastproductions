---
name: KastProductions
description: Shelf. Every office files its repetitive work in labelled binders; the site stands its six functions on a shelf as six lever-arch binder spines, one colour each, set in one family (Archivo) at three widths, with black print for what the agent prepares and ballpoint blue for what a person checked.
colors:
  paper: "#ffffff"
  ink: "#000000"
  prose: "#303030"
  faint: "#5d6066"
  rule: "#000000"
  hairline: "#cfd1cc"
  shelf: "#e2e3de"
  sheet: "#ffffff"
  ballpoint: "#1b3bb3"
  binder-orders: "#f2c230"
  binder-requests: "#6e56b8"
  binder-sales: "#2f8a57"
  binder-finance: "#cc3527"
  binder-people: "#a2713f"
  binder-compliance: "#000000"
  destructive: "#b42318"
typography:
  display:
    fontFamily: "Archivo wdth 116, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.1rem + 3.9vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo wdth 116"
    fontSize: "clamp(1.625rem, 1.2rem + 1.4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  spine:
    fontFamily: "Archivo wdth 68, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 0.7vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1
  statement:
    fontFamily: "Archivo"
    fontSize: "clamp(1.3125rem, 1.15rem + 0.5vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.38
  title:
    fontFamily: "Archivo"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.3
  lede:
    fontFamily: "Archivo"
    fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.48
  body:
    fontFamily: "Archivo"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.58
  note:
    fontFamily: "Archivo"
    fontSize: "0.9375rem"
  small:
    fontFamily: "Archivo"
    fontSize: "0.875rem"
  label:
    fontFamily: "Archivo"
    fontSize: "0.8125rem"
    lineHeight: 1.35
rounded:
  none: "0"
  finger-hole: "50%"
spacing:
  columns: "12"
  gutter: "1.5rem"
  margin: "clamp(1.25rem, 4vw, 3.5rem)"
  page: "85rem"
  section: "clamp(4rem, 8vw, 7rem)"
  measure: "66ch"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "56px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.ballpoint}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "40px"
  binder-spine:
    backgroundColor: "{colors.binder-*}"
    labelWindow: "{colors.paper}"
    labelType: "{typography.spine}"
    rounded: "{rounded.none}"
  document-sheet:
    backgroundColor: "{colors.sheet}"
    desk: "{colors.shelf}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.none}"
  closing-block:
    backgroundColor: "{colors.shelf}"
    textColor: "{colors.ink}"
---

# Design System: KastProductions

## Overview

**Creative North Star: "Shelf"**

The site sells finished repetitive work that a person on our side checks and the company answers for, to an operations, service, sales, HR or finance lead at a Lithuanian company in any sector (ADR-0012). Every one of those offices keeps that work in lever-arch binders on a shelf, one binder for each kind of work, the kind written on a label down the spine. The design is built from that object (ADR-0013 records the choice and the three designs it replaced).

The home page stands the six functions on a shelf straight under the first screen: six binder spines, each in its own colour, a white label window with the function's name printed up the spine in the condensed cut, the finger hole near the foot, a black shelf board under them, and on the shelf edge under each binder the sectors where that work repeats. A spine is the link to its function's page, and that page opens on the same binder lying flat across the top, so the reader finds the colour they pulled.

Two inks say who did what. Black is print: what the agent prepares, every heading, rule and button. Ballpoint blue is the person: the checker's tick, the checker's line and name, and the checker's signature line. This is the offer itself (an agent prepares, a person checks), told by colour.

The tone is plain and exact, like a well-kept office. Nothing floats, glows or rounds off, except the finger hole. There is one theme, and it is light.

**Key characteristics:**

- White paper, black print, a twelve-column grid.
- The shelf is the one bold thing. Everything around it is quiet: black type, black rules, grey for the shelf and the desk a document lies on.
- One family, Archivo, at three widths: wide (116) for headings, condensed (68) for spine labels, normal for reading.
- Binder colours are a code, one per function, used for its binder, its band and its footer tab and for nothing else.
- Ballpoint blue marks only what a person did or does: the checker's marks, the focus ring, a pressed button.
- Square corners everywhere but the finger hole.

## The anti-slop rules

Breaking one is a bug. `tests/anti-slop.test.ts` holds the ones the built HTML can show.

1. No rounded cards, no soft shadows, no pill badges, no pill buttons. The radius and shadow scales are removed; a `rounded-*` or `shadow-*` class fails the suite, except on a binder's finger hole (`data-hole`).
2. No centred hero. Headings set flush left on the grid.
3. No serif display, no cream paper, no terracotta or red-pen accent, no hairline broadsheet: these were the three rejected designs.
4. No all-caps labels, no eyebrows over headings, no middle-dot meta strings, no arrow appended to a button. A section has no number in front of it; only a real sequence (a function's steps) is numbered.
5. Full-bleed bands only for the shelf and the closing trial, both on the shelf grey.
6. Body copy at 17px or larger; secondary copy is never lighter than 4.5:1 on paper or shelf.
7. Every example is a real-looking document with plausible Lithuanian structure and no real company or person; the checker's line names the company ("Patikrino: KastProductions"), labelled "Pavyzdys" / "Example" in small sans, lying as white paper on the grey desk.

## Colors

The values live in `:root` in `src/app/globals.css`. Components read them through tokens (`text-ink`, `bg-shelf`, `text-ballpoint`, `bg-binder-orders`), never as a raw value; the export suite fails a page that states a colour in a class or a style.

- **Paper** (`#ffffff`): the page and a document's sheet. The viewport's theme colour and the manifest take it from `src/app/theme.ts`.
- **Ink** (`#000000`): print. Headings, rules, buttons, the compliance binder.
- **Prose** (`#303030`) and **faint** (`#5d6066`, 6.3:1 on paper, 4.9:1 on shelf): body copy where ink is too loud; a label or caption.
- **Shelf** (`#e2e3de`): what the binders stand against, the desk a document lies on, the closing block.
- **Hairline** (`#cfd1cc`): the soft line between a document's rows.
- **Ballpoint** (`#1b3bb3`, 9.0:1 on paper, 7.0:1 on shelf): the person.
- **Binders**: orders `#f2c230`, requests `#6e56b8`, sales `#2f8a57`, finance `#cc3527`, people `#a2713f`, compliance `#000000`. Each carries a white label window with black type, so none sets text of its own. `src/components/binder.tsx` maps a function's `binder` key (in `src/content/work.ts`) to its class.

### Named rules

**The Two Inks Rule.** Black is what was printed or prepared; ballpoint is what a person checked or does. A heading, a number or a table cell is never blue.

**The Binder Rule.** A binder colour marks one function. It never decorates a section, a heading or a button.

**The One Theme Rule.** There is no dark theme, no `dark` class and no rule that answers `prefers-color-scheme: dark`. `color-scheme` is `light`.

## Typography

**Archivo**, variable in weight and width, loaded through `next/font/google` in `src/app/root-document.tsx` with its `wdth` axis and Latin Extended, so ą, č, ę, ė, į, š, ų, ū, ž render in the one face. Tailwind reads it three ways (`--font-*--font-variation-settings` in `globals.css`):

- `font-heading`: wide (116), semibold. The h1, h2s, step numbers.
- `font-label`: condensed (68), bold. A binder's spine label and band label.
- `font-sans`: normal width. Everything a reader reads.

A figure in a document sets its digits in tabular numerals (`Figure` in `src/components/document.tsx`).

### The ramp

The steps are `--text-*` tokens in `src/app/globals.css`, on the classical scale; `src/lib/utils.ts` names every step for `cn`.

- **Display** (4.25rem desktop, 2.25rem phone): the h1 (`HeroTitle`) and the closing block's heading.
- **Headline** (up to 2.25rem): a section's h2 (`SectionTitle`).
- **Spine** (up to 1.75rem, condensed bold): a binder's label.
- **Statement** (up to 1.5rem, medium): what a section says first and loudest (`Statement`), the pull quote.
- **Title** (1.3125rem, semibold): a question, a timeline stop, a fit condition, a signature's name.
- **Lede** (up to 1.3125rem): the paragraph under the h1.
- **Body** (17px): reading text.
- **Note**, **small**, **label**: the chrome and the inside of a document.

No heading, button or label is set in capitals. A heading carries no emphasis of its own. There is no italic.

## Layout

Content sits in `wrap` (at most 85rem inside margins of 20–56px) on `grid-page`: twelve columns, 24px gutters. Below `md` everything takes the full width.

### The home page's forms

1. Hero: the heading in the wide cut in columns 1–7; the lede, the black trial button with "Kaip tai vyksta" / "How it works", the promise and the mailbox in columns 8–12. Kept short, so the shelf stands in the first view.
2. Shelf (`#work`, full-bleed shelf grey): six binders standing on a black board in columns 1–9, each with its sectors on the shelf-edge label under it; the h2 and the offer to check unlisted work in 10–12. Below `md` the binders lie flat in a stack, label across, hole at the end, sectors under each. The binders coming down onto the shelf are the page's one entrance.
3. Fit test: the heading left, the four conditions as a form's tick boxes, each ticked in ballpoint.
4. How it works: a timeline, one black line across the grid with a tick down at each stop; down the left edge on a phone.
5. Who checks and who signs: the statement left and a day's work log on the desk right, then the signature row (the checker's line and name in ballpoint).
6. Data: one statement under a small heading.
7. Price: a two-column ledger table closed by a double rule and a total in words. No number.
8. Behind it: the company's statement and the founder by name and role, the companies from his software career as a run-in list, one reference as a pull quote with a square portrait.
9. Questions: the label left, the accordion right between black rules.
10. Closing trial: full-bleed shelf grey, the heading at display size, the trial.

### A function page's forms

1. The binder band: the function's binder lying flat across the page under the header (`BinderBand`).
2. Hero: the back link, heading, lede and trial; the function's own document on the desk right, its ballpoint ticks the page's one entrance.
3. What you send: a list of enclosures, the form each comes in as a plain tag.
4. What the agent does: a numbered sequence under black rules.
5. What we check: the checker's list on a sheet on the desk, a ballpoint tick beside each line.
6. Where it stops: the cases on rules, then the signature row.
7. The price rule as one statement, then the closing block.

About, contact and legal pages keep their forms (`document-page.tsx`: a 65ch reading column with its contents on the left from md), restyled to the type above.

Breakpoints: `sm` 35.0625rem, `md` 55.0625rem (the binders stand up), `lg` 67.5625rem. Every page reads at 390px and 1440px in both languages with no sideways scroll; check the Lithuanian page first, it runs longer.

## Components

- **Binders** (`src/components/binder.tsx`): `ShelfBinder` (a spine on the shelf, the link to its page), `BinderBand` (lying flat on its page), `BinderTab` (a small square of its colour beside its name in the footer).
- **Buttons** (`src/components/ui/button.tsx`): square. `default` black with white type, ballpoint under the hand; `outline` a black edge on paper (the header's trial, the menu button).
- **The trial action** (`TrialAction` in `src/components/section.tsx`): the black button, the trial promise and the mailbox in plain text. `TrialBlock` closes a page with it on the shelf grey.
- **Links**: ink with an underline that thickens on hover.
- **Document parts** (`src/components/document.tsx`): `Artefact` (the figure, its `ExampleLabel` and caption, the desk, `data-example`, and `data-entrance` for a function page's entrance), `Paper`, `PaperHead`, `PaperLabel`, `Figure`, `CheckTick` (the checker's ballpoint tick, an icon built with lucide-react's factory) and `CheckedBy`. The home page's work log is `WorkLog` in `src/components/hero-work-log.tsx`; each function page's document is `src/components/work-document.tsx`, set from `src/content/work-documents.ts`.
- **Accordion** (`src/components/ui/accordion.tsx`): questions at title size between black rules, a plus that turns to a cross.
- **Header**: the wordmark left; the page links, the language switch and the outline trial right; a black rule under it. Below `md` the links fold into a sheet.
- **Footer**: a black rule, link columns on the grid (the work with its binder tabs), the register facts in small sans.

## Motion

One entrance a page at most. On the home page the six binders come down onto the shelf one after another (`animate-shelve`, staggered through `--shelve-delay`, inside the shelf's `data-entrance`). On a function page the checker's ticks draw themselves on the hero document, ending on "Patikrino: KastProductions" (`animate-tick` through `--tick-delay`). At rest, and with `prefers-reduced-motion: reduce` (which turns every animation off), everything stands in place. A binder rises a little under the reader's pointer or focus. Nothing else moves unless a reader asks it to.

## Do's and don'ts

### Do

- **Do** read every colour through a token and every size from the ramp.
- **Do** write every word in both languages, and check the Lithuanian page at 390px.
- **Do** show the work itself as a document on the desk, labelled "Pavyzdys" / "Example", where a page needs a picture.
- **Do** keep the shelf the only loud thing on a page.

### Don't

- **Don't** round a corner (but the finger hole), cast a shadow or box a section in a card.
- **Don't** centre a hero or a heading.
- **Don't** draw an illustration. The binders are markup; the export suite fails an SVG that is not a lucide-react icon.
- **Don't** set a heading, a label or a button in capitals, or put a number in front of a section.
- **Don't** use ballpoint for anything a person did not do, or a binder colour for anything but its function.
- **Don't** print a price, or put an invented figure where it reads as a statistic.
