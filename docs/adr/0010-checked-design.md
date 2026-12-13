# Checked: a white page, one serif for headings, one olive for the sign-off

On 2026-12-13 the owner chose a new visual direction for a new buyer: a finance or operations lead, not a head of engineering. It comes from references studied in the Inspo archive (Loops, Granola, Mailchimp): a white page, near-black ink, headings in a transitional serif (Newsreader) set in sentence case, body and controls in one sans, and one muted olive that marks the places a person acts and the mark that says a result was checked. The hero shows what the client sends and what comes back, side by side, as two documents built in HTML and labelled "Example". There are no drawn illustrations, stock photos or ornaments.

What carries over from Signed off, the previous design: one light theme, because a dark version is a second design; one entrance on load and no other motion unless asked; every colour through a semantic token; every size a step on the type ramp; Tailwind and shadcn/ui for every style.

## Considered options

- **Signed off** (the previous ADR-0007): cool white, blue-black ink, Schibsted Grotesk and IBM Plex Mono, signature blue. Dropped: it spoke to engineers buying agents, and the mono strings it was built around (branches, handles, diffs) are gone from the offer.
- **Neo Mirai** (ADR-0006, superseded earlier): gold paper and drawn scenes. The owner rejected serif body text, mono caps labels, numbered section labels and uppercase display headings as signs of a generated page; Checked uses a serif for headings only, and none of the other three.
