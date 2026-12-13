import { localized } from "./locale";
import { twinPages } from "./records";
import { brand, founder, location } from "./site";

/* ---------------------------------------------------------------------------
 * The pages of which there is one: about, contact and the three legal pages.
 *
 * Their records live here; their prose lives with the component that draws
 * each of them, in `src/components/pages/`, once per language (ADR-0004).
 * ------------------------------------------------------------------------- */

/* Who answers for the work. The founder node in the graph points here. */
export const aboutPage = twinPages({
  lt: {
    path: "/apie",
    title: `${founder}, įkūrėjas`,
    name: "Apie",
    description: `${founder} įkūrė ${brand} Vilniuje. Septyniolika įmonių, kurioms jis kūrė programinę įrangą, ir šešios rekomendacijos, cituojamos be pakeitimų.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/about",
    title: `${founder}, founder`,
    name: "About",
    description: `${founder} founded ${brand} in ${location.city}. The seventeen companies he built software for, and six references quoted as written.`,
    date: "2026-12-13",
  },
});

/* The ways to reach us, and who the reader is writing to. */
export const contactPage = twinPages({
  lt: {
    path: "/kontaktai",
    title: "Kontaktai",
    name: "Kontaktai",
    description: `Pradėkite nemokamą bandymą arba tiesiog parašykite: kam rašote, kur mus rasti ir kas nutinka, kai parašote.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/contact",
    title: "Contact",
    name: "Contact",
    description: `Start the free trial or write to ${brand} in ${location.city}: who you are writing to, and what happens once you write.`,
    date: "2026-12-13",
  },
});

/* The mail subject the contact page's own mailbox link carries, so a click
 * there is counted under the contact page. */
export const contactSubject = localized({ lt: "Kontaktų puslapis", en: "Contact page" });

export const privacyPage = twinPages({
  lt: {
    path: "/privatumas",
    title: "Privatumo politika",
    name: "Privatumas",
    description:
      "Ką ši svetainė renka ir ko nerenka: apsilankymai skaičiuojami be slapukų, kas tvarko duomenis ir kaip paprašyti juos ištrinti.",
    date: "2026-12-13",
  },
  en: {
    path: "/en/privacy",
    title: "Privacy",
    name: "Privacy",
    description:
      "What this site collects and what it does not: visits counted with no cookie, who processes the data, and how to have it deleted.",
    date: "2026-12-13",
  },
});

export const termsPage = twinPages({
  lt: {
    path: "/salygos",
    title: "Paslaugų teikimo sąlygos",
    name: "Sąlygos",
    description: `${brand} paslaugų teikimo sąlygos: nemokamas bandymas, fiksuota mėnesio kaina, rezultatų tikrinimas ir sutarties nutraukimas.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/terms",
    title: "Terms of service",
    name: "Terms",
    description: `Terms of service for ${brand}: the free trial, the fixed monthly fee, who checks the work, and how either side ends it.`,
    date: "2026-12-13",
  },
});

export const imprintPage = twinPages({
  lt: {
    path: "/rekvizitai",
    title: "Rekvizitai",
    name: "Rekvizitai",
    description: `Įmonė, valdanti ${brand}: pavadinimas, teisinė forma, įmonės kodas, PVM mokėtojo kodas, registracijos adresas ir vadovas.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/imprint",
    title: "Imprint",
    name: "Imprint",
    description: `The company behind ${brand}: legal name, legal form, registration code, VAT number, registered address and director.`,
    date: "2026-12-13",
  },
});

/* Privacy, terms and the imprint, in the order the footer prints them. The
 * footer and the suite's footer check both read this list. */
export const legalPages = [privacyPage, termsPage, imprintPage];
