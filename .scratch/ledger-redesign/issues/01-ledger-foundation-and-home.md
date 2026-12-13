# 01: Ledger foundation and the home page

**What to build:** The tokens, type ramp, grid, square controls, header and footer of ADR-0011, and both home pages composed exactly as the spec's "Home page composition", with the hero invoice artefact and its tick entrance. Old Checked components that no longer fit are deleted, not left beside the new ones.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Every rule in the spec's anti-slop list holds on `/` and `/en`
- [ ] Hero heading flush left, artefact in the right columns at 1280×800, stacked on 390px with no sideways scroll
- [ ] The closing vermilion block appears once; `pen` passes AA both ways
- [ ] Theme tests updated, anti-slop assertions added; `bun run lint` and `bun run test` pass
- [ ] Screenshots saved to /tmp/ledger/ and checked by eye
