import { localized } from "./locale";
import { twinPages } from "./records";

/* ---------------------------------------------------------------------------
 * The home page
 *
 * Its record, and every word it prints, in both languages. The hero's
 * heading and lede carry the offer as the spec fixes it (`spec.md`, "The
 * message, fixed"): a word may move for rhythm, the claim may not.
 *
 * The home page's title is stated whole, brand and all, because it is the
 * site's title as well: the manifest and the unfurl image take it, and
 * `pageMetadata` adds no brand to it a second time.
 * ------------------------------------------------------------------------- */
export const homePage = twinPages({
  lt: {
    path: "/",
    title: "Buhalterinė apskaita ir sąskaitos su AI | KastProductions",
    name: "Pradžia",
    description:
      "AI agentas atlieka apskaitą, sąskaitas, darbo užmokestį ar KYC patikras, o žmogus patikrina kiekvieną rezultatą. Fiksuota kaina, dvi savaitės nemokamai.",
    date: "2026-12-13",
  },
  en: {
    path: "/en",
    title: "Bookkeeping and invoices, done with AI | KastProductions",
    name: "Home",
    description:
      "An AI agent does your bookkeeping, invoices, payroll or KYC checks, and a person checks every result. One fixed monthly fee, two weeks free.",
    date: "2026-12-13",
  },
});

export const home = localized({
  lt: {
    hero: {
      heading: "Atliktas darbas, ne dar viena programa.",
      lede: "Buhalterinę apskaitą, sąskaitas, darbo užmokestį ar KYC patikras atlieka AI agentas. Kiekvieną rezultatą patikrinu aš ir už jį atsakau. Jūs mokate fiksuotą mėnesio kainą, mažesnę nei naujo darbuotojo kaštai.",
    },
    closing: {
      heading: "Išbandykite su savo dokumentais.",
      body: "Parašykite, koks tai darbas, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate. Atsakysiu per vieną darbo dieną.",
    },
  },
  en: {
    hero: {
      heading: "Finished work, not another piece of software.",
      lede: "An AI agent does your bookkeeping, invoices, payroll or KYC checks. I check every result and answer for it. You pay one fixed monthly fee, lower than the cost of a new hire.",
    },
    closing: {
      heading: "Try it on your own documents.",
      body: "Write and tell me which work it is, roughly how many documents it takes a month, and which system you use. I reply within one working day.",
    },
  },
});
