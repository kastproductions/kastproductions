# 05: Sitemap, llms.txt, graph, unfurl and docs for both languages

**What to build:** A crawler gets both languages: the sitemap lists every page with its date and language alternates; `llms.txt` lists every page in both languages with its description; the schema.org graph states the Organization, the founder, one Service for Lithuania with no offer price, and an FAQ node where a page prints questions; the Open Graph image renders per language. `README.md`, `DESIGN.md`, `globals.css` and layout comments describe Checked and the bilingual structure, and no file still describes Signed off or the old offer.

**Blocked by:** 02, 03, 04

**Status:** done

- [x] Sitemap and `llms.txt` list the same URLs, both languages
- [x] The graph states no offer price and one Service
- [x] Each language's pages unfurl with an image and title in that language
- [x] `grep` finds no "Signed off", "standing agent", "issue to pull request" or "backlog" outside `.scratch/` and git history
- [x] `bun run lint` and `bun run test` pass

## Comments

Done on 2026-12-13.

- The graph states one `Service` on every page (`siteNodes` in `src/app/structured-data.ts`): `areaServed` Lithuania, `provider` the Organization, the kinds of work as `serviceType`, the terms as `termsOfService`, no `offers`. The FAQ node was already in place from 02.
- Each language has its own unfurl card: `/unfurl.png` and `/en/unfurl.png`, drawn by `src/app/unfurl-card.tsx` from that language's home heading. They are route handlers in the route groups, not the `opengraph-image` convention, because Next.js appends a hash to a metadata route inside a route group (`/opengraph-image-35zfd1`). The `.png` path also drops the `Content-Type` header from `vercel.json`. `/og.png` and the old `/opengraph-image` redirect permanently to `/unfurl.png`.
- Sitemap entries now name `x-default` too, by the same `languageAlternates` the head uses; `tests/sitemap.test.ts` compares each entry with its page's head.
- The price rule is written once, as `priceRule` in `src/content/site.ts`, and printed by the home page, the work pages and the terms. The data residency line was left where it is: terms say "naudojame" / "we use" in the company's voice, the home page "naudoju" / "I use", so the two are not one sentence.
- README.md and DESIGN.md are rewritten for Checked and the two languages. The old `plans/` folder moved to `.scratch/one-door-home-page/`; the old design-tool visit logs (`.unslop-anything/`) and the unused `ui/card.tsx` are deleted.
- The grep still finds the retired words in four places, on purpose: the redirect sources in `vercel.json` and `tests/redirects.test.ts`, the avoid-lists in `CONTEXT.md` and `tests/chrome.test.ts`, and ADR-0008 and ADR-0010, which name what they replaced.
