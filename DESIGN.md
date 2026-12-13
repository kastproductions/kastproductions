---
name: KastProductions
description: Checked. A white page, near-black ink, Newsreader headings and one muted olive for the place a person acts and the mark that says a result was checked, for finished back-office work a named person answers for.
colors:
  paper: "#ffffff"
  card: "#ffffff"
  panel: "#f6f6f2"
  accent: "#eeefe8"
  ink: "#1c1d1a"
  prose: "#3b3d37"
  muted: "#565850"
  faint: "#5f6158"
  input: "#84867c"
  line: "#d3d4cb"
  border: "#dfe0d8"
  hairline: "#ebebe5"
  olive: "#55600f"
  olive-hover: "#444d0a"
  olive-tint: "rgb(85 96 15 / 0.07)"
  destructive: "#b42318"
  ink-card: "#292a26"
  ink-olive: "#c8d47e"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 1.55rem + 3vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.018em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.35rem + 1.25vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  quote:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.3rem, 1.1rem + 0.7vw, 1.65rem)"
    fontWeight: 500
    letterSpacing: "-0.005em"
  lede:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.05rem + 0.35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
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
    fontWeight: 500
    lineHeight: 1.35
  label-sm:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  sm: "4.8px"
  md: "8px"
  lg: "12px"
  xl: "16px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  band: "clamp(3rem, 6vw, 5rem)"
  split: "clamp(2rem, 5vw, 5rem)"
  head-col: "19rem"
  measure: "66ch"
components:
  button-primary:
    backgroundColor: "{colors.olive}"
    textColor: "{colors.card}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.olive-hover}"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "44px"
  example-sheet:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  badge-example:
    backgroundColor: "{colors.olive-tint}"
    textColor: "{colors.olive}"
    rounded: "{rounded.sm}"
  footer:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
---

# Design System: KastProductions

## Overview

**Creative North Star: "Checked"**

The site sells finished back-office work that a named person checks and answers for, to a finance or operations lead at a Lithuanian company. So the visual idea is a checked document: a white page, near-black ink, headings in a transitional serif the way a well-set report heads its sections, and one muted olive for the place a person acts and the mark that says a result was checked. ADR-0010 records the choice and what it replaced.

The first thing a reader sees is the work itself. Under the home page's centred heading, two documents built in HTML sit side by side (stacked on a phone): what the client sends at the end of a month, and what comes back, with the entries posted, the questions waiting for a decision and "Patikrino: Karolis Stulgys" with the check mark. Each work page ends its story with an example hand-back in the same form. Both carry the "Pavyzdys" / "Example" label. There are no drawn illustrations, stock photos or ornaments.

The tone is calm and exact. Density is that of a well-set document: generous bands, a reading measure of 66ch, everything below the home hero aligned to the left edge.

There is one theme, and it is light. A system that asks for dark mode gets the same page.

**Key Characteristics:**

- A white page and near-black ink, never cream and never a tinted dark.
- One olive marks where a person acts and what was checked.
- Newsreader for the h1 and the h2s, Schibsted Grotesk for every other word, in sentence case. No mono strings.
- A heading column and a body column under a rule. No section numbers, no eyebrow labels.
- The example documents sit a little above the page. Everything else is flat.

## Colors

The values live in `:root` in `src/app/globals.css`. Components read them through the semantic tokens, never as a raw value; the export suite fails a page that states a colour in a class or a style. Contrast figures below are against white, then against the panel.

### Primary

- **Olive** (`#55600f`, 6.9:1 and 6.3:1): fills the primary button, sets a link that leads on, colours the check mark and the example label. White on it reads at 6.9:1. Tokens: `primary`, `ring`, `signal`, `signal-foreground`. **Olive hover** (`#444d0a`) is the pressed and hovered fill. **Olive tint** (`signal-tint`, the olive at 7%) is the wash behind the example label.

### Neutral

- **Paper** (`#ffffff`): the page and every card. The viewport's theme colour and the manifest take it from `src/app/theme.ts`.
- **Panel** (`#f6f6f2`): a panel band ("how it works", "who is behind it", the closing trial band) and the footer. Tokens: `secondary`, `muted`.
- **Accent** (`#eeefe8`): the hover fill of the outline button.
- **Ink** (`#1c1d1a`, 16.9:1): headings and every word that must be read first.
- **Prose** (`#3b3d37`, 11:1): body copy. Token: `prose`.
- **Muted** and **Faint** (`#565850`, `#5f6158`, 5.8:1 or better on both surfaces): a note, a label, a caption. Tokens: `muted-foreground`, `faint`.
- **Line** (`#d3d4cb`): the rule over a section. **Border** (`#dfe0d8`): a card's or a control's edge. **Hairline** (`#ebebe5`): the rule between rows.
- **Input** (`#84867c`, 3.7:1): the edge of a form field, and the outline button's edge on hover.

### The ink surface

`Band tone="ink"` and the `inverse` utility turn the same variables over: light type, a white primary button with ink type, and links, the check and the focus ring in a light olive (`#c8d47e`, 10.6:1 on ink). No page uses it today; it is there so a band that has to stand apart never states its own colours.

### Named Rules

**The Olive Rule.** The olive marks the place a person acts (the trial button, a link onward) and the mark that says a result was checked. A rule, a number, a heading or a table cell is never olive.

**The One Theme Rule.** There is no dark theme, no `dark` class and no rule that answers `prefers-color-scheme: dark`. `color-scheme` is `light`.

## Typography

**Headings:** Newsreader (with Georgia, Times New Roman)
**Everything else:** Schibsted Grotesk (with Helvetica Neue, Arial)

**Character:** a transitional serif with optical sizes, set at a book weight (500) and slightly tight, over a sturdy grotesk that carries the reading and every control. The pairing reads like a report a finance lead already trusts.

Both load through `next/font/google` in `src/app/root-document.tsx`, which both language layouts render, so the export serves the files and no request goes to Google. Both load Latin and Latin Extended, so ą, č, ę, ė, į, š, ų, ū, ž and a name such as "Povilas Nanevičius" render in the one face. Tailwind reads them as `font-heading` and `font-sans`.

### Hierarchy

The ramp is a set of `--text-*` tokens in `src/app/globals.css`, used as `text-display`, `text-note` and so on, on a classical scale from a 17px body. A size off the ramp is drift: take the nearest step. `src/lib/utils.ts` names every step for `cn`.

- **Display** (Newsreader 500, tracking -0.018em): the one h1 of a page (`HeroTitle`), at most about 20 characters a line.
- **Headline** (Newsreader 500, tracking -0.012em): a section's h2 (`UnitHead`).
- **Quote** (Newsreader 500): the founder's name where the home page introduces him.
- **Lede** (400): the paragraph under the h1.
- **Title** (600, 1.125rem): a document's title in an example, the name in the header. An example hand-back's own heading sets it in Newsreader.
- **Body** (400, 1.0625rem, max 66ch): prose and every answer. A row label takes 600 at this size.
- **Note** (0.9375rem): a side remark, the paragraph beside a section's h2, a button's label, a footer link.
- **Small** (0.875rem): the header's links and the words inside an example document.
- **Label** (500, 0.8125rem, sentence case): a footer column's name, the line under a button, a document's period. The `meta` utility sets it. **Label small** (0.75rem) is a badge.

### Named Rules

**The Sentence Case Rule.** No heading, button, label or badge is set in capitals. A heading carries no emphasis of its own: no italic word, no coloured word, no coloured full stop.

**The Serif Rule.** The serif is for headings. Body text, labels, buttons and the words inside the example documents are in the sans.

## Layout

The page is a stack of `Band`s. A `Unit` splits a band into a heading column (19rem from `lg`, sticky) and a body column, under one `line` rule that runs the width of the content. Content sits in `wrap`: `min(100% - 2 * gutter, 74rem)`, centred.

Every page opens with a `HeroFrame`: the h1, the lede and the trial action at reading width, aligned left. The home page sets it `centered`, with the secondary "Kaip tai vyksta" / "How it works" link beside the action, and puts the two example documents under it, side by side from `md`, inside the first viewport on a laptop.

A number in front of a row means the rows are steps in order (`<Rows sequence>`), as the agent's steps on a work page are. A section heading never carries a number.

Breakpoints replace Tailwind's: `sm` 35.0625rem (a button shares its row), `md` 55.0625rem (the header shows its links, two columns sit side by side), `lg` 67.5625rem (the heading takes its own column).

Every page reads at 390px and 1440px wide, in both languages, with no sideways scroll. Lithuanian runs longer than English: check the Lithuanian page first.

## Elevation & Depth

The page is flat. The one lifted thing is an example document: the hero's two sheets on `shadow-sheet`, and a work page's hand-back on a slight shadow. They are the work itself, so they sit a little above the page. The sticky header is the page colour at 90% opacity with a backdrop blur and a hairline under it.

## Shapes

Radius follows hierarchy from an 8px base: a badge is 4.8px, a button 8px, a work page's hand-back 12px, the hero's example sheets 16px. A portrait is round.

## Motion

One entrance, on the home page only: the hand-back sheet's parts rise in turn on load (`animate-rise`, staggered through `--rise-delay`) and the last to arrive is the founder's check. Its container carries `data-entrance`. `prefers-reduced-motion: reduce` turns every animation and transition off, so the reader gets the end state at once; the rise only moves an element into the place it already holds, so nothing is hidden without it.

## Components

### Buttons

- **Primary:** olive fill, white label in the sans at 600, 44px tall (40px in the header). It is the trial (`TrialAction`), and a view holds one.
- **Hover / Focus:** the fill darkens to `primary-hover`; an icon inside moves up and right by 2px. Focus shows a 3px olive outline at a 4px offset, from the global `:focus-visible` rule in `src/app/globals.css`. A button sets no focus style of its own.
- **Outline:** a white fill with a grey edge and an ink label, for a secondary action.

### The trial action

`TrialAction` in `src/components/section.tsx` is the one action: the olive button ("Pradėti nemokamą bandymą" / "Start the free trial"), the trial promise beside it, and the mailbox in plain text for a reader whose browser has no mail client. `TrialBand` closes a page with it on the panel tone.

### Links

A link that leads on (`PullLink`) is set in the olive at 600 with a faint olive underline that turns solid on hover. A link in running text keeps an underline in a 45% tint of its own colour.

### Badges

- **Example** (`variant="signal"`): olive text on the olive tint with an olive edge, "Pavyzdys" / "Example". It labels anything synthetic. See "Claims" in `README.md`.

### Example documents

A titled sheet: the document's title and its period on one line, the example label in the corner, then rows on hairlines. What comes back lists what was done with an olive check, what waits for the client's decision with an open mark, and "Patikrino" / "Checked by" with the founder's name and the check (`src/components/hand-back.tsx`, and `HandBack` in `src/components/pages/work-page.tsx`).

### Navigation

The header holds the name as a word in bold, the page links in the sans at `text-small`, the language switch (printed in the language it leads to, "English" / "Lietuviškai"), and the trial as a filled button ("Nemokamas bandymas" / "Free trial"). The current page is ink with a 2px olive underline. Below `md`, the links and the switch fold into a sheet behind an icon button. Below 28rem the header's trial button moves into the sheet too, because the Lithuanian label does not fit beside the name.

### Footer

A panel surface under a `line` rule: the name and the tagline, then link columns for the work pages, the company and the legal pages with quiet column names, and at the foot the legal name, the city and the registration code.

## Do's and Don'ts

### Do:

- **Do** read every colour through a token (`text-prose`, `bg-signal`, `border-hairline`, shadcn's own).
- **Do** write every word in both languages, and check the Lithuanian page at 390px.
- **Do** keep body text at 4.5:1 or better and a control's edge at 3:1 or better against its surface.
- **Do** show the work itself, labelled "Pavyzdys" / "Example", where a page needs a picture.

### Don't:

- **Don't** draw an illustration, a scene or an ornament. The export suite fails a page that holds an SVG other than an icon.
- **Don't** set body text, a label or a button in the serif, or set anything in a mono face.
- **Don't** add a dark theme, a `dark` class, or a rule for `prefers-color-scheme: dark`.
- **Don't** set a heading, a label or a button in capitals, or put a label above a heading.
- **Don't** number a section, or put a number in front of rows that are not steps in order.
- **Don't** print a price, or put an invented figure where it reads as a statistic.
