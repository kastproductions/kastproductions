# Lithuanian at the root, English under /en

The buyers are Lithuanian companies and every outreach email is written in Lithuanian, so the site is Lithuanian at `/`, with Lithuanian paths, and an English twin of every page under `/en`, for the English-speaking fintechs and shared-service centres in Vilnius. Each page states its twin as an `hreflang` alternate, and the `<html lang>` of every page matches its language. Both languages are built in one static export from one content module, where every word exists once per language under the same key, so a page cannot exist in one language and not the other.

## Considered options

- **English only.** The old site. Rejected: the email a buyer clicks from is in Lithuanian.
- **Lithuanian only.** Rejected: about a tenth of the open roles are posted in English, at exactly the companies with the largest teams.
- **A locale segment for both (`/lt`, `/en`).** Rejected: the root would only redirect, and Lithuanian readers are the main audience.
