# 03: Six work pages, in both languages

**What to build:** The six kinds of work in the spec's table each have a Lithuanian and an English page at the listed paths, drawn by one shared work-page component from work records: heading, lede, what you send, the steps the agent does (a numbered sequence), what is checked, where it stops for a person (the signatory where one applies: the tax specialist, the compliance officer), an example hand-back labelled Example, the price rule, the trial action whose mail subject names the work, and a link back to the full list. The home page's work list links each one. `/failed-payment-recovery` now lands on the invoice processing page.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Twelve pages built, each with its twin in `hreflang` and in the language switch
- [ ] Every page has a unique title and description under the suite's length limits
- [ ] The trial mailto subject on each page names its work
- [ ] The home page links all six in each language
- [ ] `bun run lint` and `bun run test` pass
