# 02: The home page tells the whole offer, in both languages

**What to build:** The Lithuanian and English home pages tell the offer in the spec's order: the hero with its two Example panels (what you send, what comes back, checked by the founder) and its one entrance animation; the fit test with the list of work (the six with pages linked once ticket 03 lands, listed by name until then, and the five without pages); how it works (the two-week trial, then the month); who checks and who signs; where the data stays; the price rule set against the role cost with no numbers; who is behind it (founder, the companies he built software for, the references, labelled as his software career); the questions; the closing action. Copy follows the spec's fixed lines and the outreach email's facts, in natural Lithuanian and British English.

**Blocked by:** 01

**Status:** done

- [x] Both home pages print every section in order; the example panels carry "Pavyzdys" / "Example"
- [x] The hero, panels and action fit the first viewport at 1280×800 and stack on a 390px phone
- [x] No euro amount, no invented figure, client or testimonial
- [x] The questions are in the FAQ graph node of each language's page
- [x] Reduced motion gets the end state
- [x] `bun run lint` and `bun run test` pass

## Comments

Done on 2026-12-13. Notes for the merge and for tickets 03 and 05:

- The home words, questions included, are `home` in `src/content/home.ts`; the hero's two documents are `src/components/hand-back.tsx`, and the hand-back is the page's one entrance (`data-entrance`).
- A kind of work links its page when a record in `workPages` has the same `name` as the work in that language (`pageOf` in `src/components/pages/home.tsx`). If 03 names its records differently, or adds a page field to `Work`, change `pageOf`; `tests/home.test.ts` fails until each work page is linked from its home page.
- The five kinds without a page now take their names and summaries from `scripts/emails.py`.
- On screens under 28rem the Lithuanian header hides its trial button behind the menu, which used to be pushed off screen at 390px (`site-chrome.tsx`).
- New tests: `home.test.ts` (section order, two hero examples, work page links), `questions.test.ts` (printed questions equal the FAQ node, every page), `motion.test.ts` (one entrance at most, reduced motion gets the end state).
