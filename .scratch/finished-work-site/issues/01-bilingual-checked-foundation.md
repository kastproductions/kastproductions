# 01: Bilingual skeleton in the Checked design, old offer retired

**What to build:** A visitor opening `/` sees a Lithuanian home page with the fixed hero (heading, lede, primary action) in the Checked design, and `/en` the English twin. Both have the new header (with a language switch to the twin) and footer, and `<html lang>` matches. Every route, component, content entry and test of the old offer is gone, and each retired path redirects as the spec lists. The about, contact, privacy, terms and imprint pages exist in both languages at their new paths, with their current content carried over and translated where needed (the rewrite for the new offer is ticket 04). Page records carry locale and twin, and metadata writes canonical plus `hreflang` alternates. The content module is keyed by locale so a missing translation fails the type check. See the spec's Implementation Decisions on locales, page records, content module, redirects and design.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] `out/index.html` has `lang="lt"`, `out/en.html` (or the export's equivalent) has `lang="en"`, both print the fixed hero and the trial mailto
- [x] Every page names its twin and `x-default` in `hreflang` links; the header language switch links the twin
- [x] No route, component or content entry of the old offer remains; every retired path in the spec has a permanent redirect to a built page
- [x] Checked tokens, Newsreader headings with Lithuanian letters, one olive accent, light only; no mono strings
- [x] The test suite reads both languages; tests of retired pages deleted; new assertions for `lang`, `hreflang` twins, redirects and "no euro amount"
- [x] `bun run lint` and `bun run test` pass

## Comments

Done on 2026-12-13. Notes for tickets 02 to 05:

- Content lives in `src/content/` (`locale`, `site`, `records`, `home`, `work`, `pages`, re-exported from `index.ts`). Write words with `localized({ lt, en })` and records with `twinPages({ lt, en })`; a missing translation fails `tsc`.
- Each language has a root layout in `src/app/(lt)` and `src/app/(en)`; both render `RootDocument` in `src/app/root-document.tsx`. The 404 is `src/app/global-not-found.tsx` (`experimental.globalNotFound`).
- Pages are drawn once by a component in `src/components/pages/` and wrapped in `PageShell` (header, footer, graph); the two route files only pass the locale. `TrialAction` and `TrialBand` in `section.tsx` are the one action.
- 02: the hero still needs its two example panels, the entrance animation and the secondary "how it works" link; `chrome.example` holds the "Pavyzdys"/"Example" label; `work` in `work.ts` holds the eleven kinds of work (the five without a page are drafts to check against `scripts/emails.py`). Pass the FAQ list to `PageShell` as `questions`.
- 03: add work page records to `workPages` in `work.ts`; the footer, sitemap, `llms.txt` and suite pick them up. Point `/failed-payment-recovery` in `vercel.json` at `/saskaitu-apdorojimas` (it goes to `/` until that page exists).
- 04: privacy and terms are marked OWNER REVIEW in their components; `registerLabels` in `site.ts` labels the register entry.
- 05: README, DESIGN.md and the OG image per language are still to do; `structured-data.ts` already states no offer.
