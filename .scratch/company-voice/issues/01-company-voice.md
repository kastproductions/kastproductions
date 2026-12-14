# 01: Speak as the company, not as one person

**What to build:** The owner, 2026-12-14: "I do not want to sound like a single person company. This reduces trust." Every page, in both languages, speaks as KastProductions ("we", "our team" / "mes", "mūsų komanda"), not as one person ("I check", "I reply" / "patikrinu", "atsakau"). The promise keeps its meaning: a person on our side checks every result before it goes back, and we answer for it. Honesty limits: never state a team size, job titles we do not have ("our accountants", "our lawyers"), certifications or offices; "our team" and "our specialist" are fine. Karolis Stulgys stays named where a named person is a fact (the founder on the about page, the director in the imprint and register facts, references quoted as written), but no page says or implies the company is one person ("one founder", "I alone", "run by one person"). In example documents the checker line becomes a role, not a name: "Patikrino: KastProductions" or "Patikrino: atsakingas specialistas" (pick one and use it everywhere; English "Checked by: KastProductions").

**Blocked by:** None (can start immediately)

**Status:** done

- [x] No first-person singular in any page's copy in either language (outside quotes of references)
- [x] Example documents name a role or the company as checker, not a person
- [x] About page presents the company first and the founder as founder; no "one-person" wording anywhere
- [x] CONTEXT.md (Checker), PRODUCT.md (voice, principles), README and the spec voice notes updated to the company voice
- [x] Natural Lithuanian (correct verb forms for "mes"), British English; humanizer applied to changed copy
- [x] Tests that pinned the checker's name updated to the new rule; `bun run lint` and `bun run test` pass

## Comments

2026-12-14, implemented. The checker's line, the signature row and every example document name the company: "Patikrino: KastProductions" / "Checked by: KastProductions" (`checker` in `src/content/site.ts`). The hero says "Kiekvieną rezultatą patikrina mūsų specialistas, o už jį atsakome mes" / "A person on our side checks every result, and we answer for it"; the rest of the copy says "mes" / "we". The about page is titled "Apie mus" / "About us", leads with the company and names Karolis Stulgys as founder and director. The terms say "we check every result and answer for it" where they named the director, which is the same party the terms already call "we"; the privacy page says "mūsų specialistas" / "our specialist who checks every result" where it named him. `tests/voice.test.ts` fails a page that speaks in the first person singular outside quotes and examples, or calls the company one person.
