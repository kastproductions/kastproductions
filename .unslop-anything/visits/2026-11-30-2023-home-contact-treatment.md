Dr. Unslopovich's treatment
Scope: home page (/) and contact page (/contact), from the review in 2026-11-30-2014-home-contact.md.
Decision from the owner: keep email only (no booking tool); rename "Book a call" to "Ask for a call" while bookingUrl is empty.

Changed
- src/app/content.ts: callCta ("Ask for a call" while bookingUrl is empty, "Book a call" once it is set) and briefCtaShort ("Get a spec"). The contact page description reads callCta.
- Every booking link (header, sheet, HeroActions, home closing band, about, backlog, contact h1 and button) prints callCta.
- src/components/ui/button.tsx: removed outline-none and the 50% ring, so buttons get the global 3px outline at a 4px offset, the same as links.
- src/components/section.tsx: HeroActions prints "Or write to hello@kastproductions.com. We reply within one working day." under the buttons, with the page's own mail subject. This reaches every page that uses HeroActions.
- src/components/site-chrome.tsx, mobile-nav.tsx, menu-sheet.tsx: below md the header keeps "Get a spec" beside an icon-only menu button (aria-label "Menu"); the call moves into the sheet. Between md and lg the call waits for lg, and nav links no longer wrap. Under 360px the brief moves into the sheet too.
- Header brief label: "Send a brief" became "Get a spec", the first half of the hero's "Get a spec and a fixed price".
- src/components/agent-console.tsx: the example "Approve and send" is drawn in outline, so the real call to action is the one filled blue button in the first view.
- src/components/clients-strip.tsx: plain text on the home page; the about page keeps the links (linked prop), as tests/about.test.ts requires.
- src/components/section.tsx (Unit and UnitHead across) and src/app/page.tsx: the price list and the founder's reference take the full content width under a heading row, breaking the run of heading-column units. Price cards sit two to a row from md.
- DESIGN.md and README.md describe the new header, callCta and the focus rule.

Verified
- bun run test: build passes, 707 of 707 tests pass. eslint and tsc --noEmit clean.
- Screenshots at 320, 360, 375, 900, 1280 and 1920: no sideways scroll at any width; header fits at every width.
- Tab pass: buttons show the 3px outline. Mobile sheet opens, Escape closes it, focus returns to the menu button.
- Detector re-run: the same three waived hits, nothing new.
- Fresh-context review of the after screenshots: no defect found that needs a fix. It noted the hero and nav read as a standard B2B layout and that the "signed off" idea lives only in the console; that is a direction question for the owner, not a fix within this scope.

Score after: 21/24 Discharged  Task path 4 · Truth 4 · Native fit 4 · States 3 · Access 3 · Specificity 3
- States 3: a mailto link still does nothing for a reader with no mail client; the printed address is the fallback.
- Access 3: no screen reader pass.
- Specificity 3: see the fresh-context note above.

Not checked
- Screen reader pass, true browser zoom at 200%, real-device performance, mailto behaviour in real mail clients, pages outside scope beyond the shared header and HeroActions.
