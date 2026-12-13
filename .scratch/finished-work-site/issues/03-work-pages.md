# 03: Six work pages, in both languages

**What to build:** The six kinds of work in the spec's table each have a Lithuanian and an English page at the listed paths, drawn by one shared work-page component from work records: heading, lede, what you send, the steps the agent does (a numbered sequence), what is checked, where it stops for a person (the signatory where one applies: the tax specialist, the compliance officer), an example hand-back labelled Example, the price rule, the trial action whose mail subject names the work, and a link back to the full list. The home page's work list links each one. `/failed-payment-recovery` now lands on the invoice processing page.

**Blocked by:** 01

**Status:** done

- [x] Twelve pages built, each with its twin in `hreflang` and in the language switch
- [x] Every page has a unique title and description under the suite's length limits
- [x] The trial mailto subject on each page names its work
- [ ] The home page links all six in each language
- [x] `bun run lint` and `bun run test` pass

## Comments

Done on 2026-12-13, except the home page's links, which ticket 02 owns (it ran in parallel and this branch does not touch the home page).

- The six pages live in `workPageList` in `src/content/work.ts`, each with its `work` entry, its record pair and its copy; `workPages` is derived from it, so the footer, sitemap, `llms.txt` and suite already list all twelve. One component draws them: `src/components/pages/work-page.tsx`.
- 02: link the home list with `workPageOf(item)` (returns the record pair, or `undefined` for the five without a page) and give the list's section `id={workListId}` (`"work"`): each work page's "Visi darbai" / "All the work we take on" link points at `/#work` and `/en#work`.
- The trial subject from a work page is `workTrialSubject(locale, work)`, "Nemokamas bandymas: Buhalterinė apskaita".
- The price rule sentence is in the work-page component's words; if 02 prints the same line on the home page, move it into the content module once, at merge or in 05.
- `site-chrome.tsx`: the header's trial button now folds into the menu below 28rem (it pushed every page to 439px wide at 390).
