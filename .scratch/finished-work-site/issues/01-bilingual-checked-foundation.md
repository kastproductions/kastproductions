# 01: Bilingual skeleton in the Checked design, old offer retired

**What to build:** A visitor opening `/` sees a Lithuanian home page with the fixed hero (heading, lede, primary action) in the Checked design, and `/en` the English twin. Both have the new header (with a language switch to the twin) and footer, and `<html lang>` matches. Every route, component, content entry and test of the old offer is gone, and each retired path redirects as the spec lists. The about, contact, privacy, terms and imprint pages exist in both languages at their new paths, with their current content carried over and translated where needed (the rewrite for the new offer is ticket 04). Page records carry locale and twin, and metadata writes canonical plus `hreflang` alternates. The content module is keyed by locale so a missing translation fails the type check. See the spec's Implementation Decisions on locales, page records, content module, redirects and design.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `out/index.html` has `lang="lt"`, `out/en.html` (or the export's equivalent) has `lang="en"`, both print the fixed hero and the trial mailto
- [ ] Every page names its twin and `x-default` in `hreflang` links; the header language switch links the twin
- [ ] No route, component or content entry of the old offer remains; every retired path in the spec has a permanent redirect to a built page
- [ ] Checked tokens, Newsreader headings with Lithuanian letters, one olive accent, light only; no mono strings
- [ ] The test suite reads both languages; tests of retired pages deleted; new assertions for `lang`, `hreflang` twins, redirects and "no euro amount"
- [ ] `bun run lint` and `bun run test` pass
