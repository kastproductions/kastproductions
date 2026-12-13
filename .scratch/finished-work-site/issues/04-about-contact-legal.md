# 04: About, contact and legal pages for the new offer

**What to build:** The about page tells who answers for the work: the founder, why a software engineer delivers finance work with agents, the companies he built software for and the references quoted as written, framed as his career. The contact page offers the trial and a plain email. Terms describe the service (the trial, the monthly fee set after it, checking, what the client still signs, liability limited to the fee, cancellation at month end, confidentiality, EU processing). Privacy covers the site and how client documents are processed (EU servers, Claude through AWS Bedrock EU, no training on client data, deletion at the end). Imprint prints the register entry. All five in both languages, each legal text flagged in the content module for the owner's review.

**Blocked by:** 01

**Status:** done

- [x] Ten pages built with correct twins
- [x] The imprint prints every register fact `company` holds, in both languages
- [x] Terms and privacy say nothing the outreach email does not support
- [x] `bun run lint` and `bun run test` pass

## Comments

Done on 2026-12-13. Notes for the merge and ticket 05:

- The OWNER REVIEW notes sit on `privacyPage` and `termsPage` in `src/content/pages.ts`. The owner should check four things the outreach does not state and the legal texts need: liability limited to the month's fee, the client's obligations (documents and access; no liability for errors in the client's own documents), Lithuanian law, and a data processing agreement as part of the order. That agreement has to exist before the first trial.
- The terms and privacy pages repeat the spec's data line in their own prose (ADR-0004). If ticket 02 moves that line into a shared constant, these pages may read it from there.
- `tests/legal.test.ts` now fails any page that claims a certification, an audited standard (ISO 27001/9001, SOC 2), insurance cover, "GDPR compliant", or prints "OWNER REVIEW". The words are kept narrow so that "insurance claims intake" and certificates handled as documents still pass.
- The contact page no longer promises a reply within one working day.
