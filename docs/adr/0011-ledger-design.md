# Ledger: a Swiss grid, a paper document as the hero, and a red pen

On 2026-12-13, an hour after Checked (the previous ADR-0010) went live, the owner said the site looked like AI slop and asked for a better design from the Inspo archive. The audit found the tells: a centered serif hero over two rounded cards with soft shadows and pill badges; every section the same template (small serif heading left, grey note under it, a hairline list right); check-mark bullet lists everywhere; a muted olive that carried no idea. The new direction takes its composition from Gosteli-Archiv (raw Swiss editorial: an oversized serif set left on a strict column grid, full-width ink rules, one full-bleed colour block) and its idea from the work itself: an accountant's paper and the checker's red pen.

The page is white with near-black ink on a visible twelve-column grid, sections divided by full-width ink rules, never by tinted bands or cards. Headings are Newsreader at a large size, set left, regular weight. The hero shows a real document: a Lithuanian VAT invoice set as paper, the ledger entry it became, and the red-pen tick marks and initials of the person who checked it, labelled as an example. The one accent is a red-pen vermilion: it marks the tick of a checked result, the primary action and one full-bleed block (the closing trial). Corners are square. Each section has its own form (a four-cell grid, an index, a timeline, a signature row, a ledger table) instead of one repeated template.

Carried over: one light theme; one entrance per page (here the ticks draw on load); reduced motion gets the end state; colours through tokens and sizes on the type ramp; Tailwind and shadcn/ui; no drawn illustrations, stock photos, mono strings, numbered section labels or uppercase headings.

## Considered options

- **Checked** (ADR-0010, dropped): centered Newsreader hero, olive accent, two example cards. The owner called it generated-looking.
- **Signed off** and **Neo Mirai** (ADR-0007, ADR-0006, dropped earlier): see git history.
