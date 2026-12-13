# 05: Sitemap, llms.txt, graph, unfurl and docs for both languages

**What to build:** A crawler gets both languages: the sitemap lists every page with its date and language alternates; `llms.txt` lists every page in both languages with its description; the schema.org graph states the Organization, the founder, one Service for Lithuania with no offer price, and an FAQ node where a page prints questions; the Open Graph image renders per language. `README.md`, `DESIGN.md`, `globals.css` and layout comments describe Checked and the bilingual structure, and no file still describes Signed off or the old offer.

**Blocked by:** 02, 03, 04

**Status:** ready-for-agent

- [ ] Sitemap and `llms.txt` list the same URLs, both languages
- [ ] The graph states no offer price and one Service
- [ ] Each language's pages unfurl with an image and title in that language
- [ ] `grep` finds no "Signed off", "standing agent", "issue to pull request" or "backlog" outside `.scratch/` and git history
- [ ] `bun run lint` and `bun run test` pass
