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
    description: `${founder} tikrina kiekvieną rezultatą ir už jį atsako. Kodėl finansų darbus atlieka programuotojas ir kam jis anksčiau kūrė programinę įrangą.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/about",
    title: `${founder}, founder`,
    name: "About",
    description: `${founder} checks every result and answers for it: why a software engineer does finance work, and the companies he built software for before.`,
    date: "2026-12-13",
  },
});

/* The ways to reach us, and who the reader is writing to. */
export const contactPage = twinPages({
  lt: {
    path: "/kontaktai",
    title: "Kontaktai",
    name: "Kontaktai",
    description: `Pradėkite nemokamą bandymą arba tiesiog parašykite. Kam rašote, kur mus rasti ir kas vyksta, kai parašote.`,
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

/*
 * OWNER REVIEW: the privacy text (`src/components/pages/privacy.tsx`) is to
 * be read by the owner before the site goes live. It states how client
 * documents are processed (EU servers, Claude through the AWS Bedrock EU
 * region, no training on them, deletion when the work ends) and that the
 * client's company is the controller and we are its processor under a data
 * processing agreement in the order. Check the agreement exists before the
 * first trial.
 */
export const privacyPage = twinPages({
  lt: {
    path: "/privatumas",
    title: "Privatumo politika",
    name: "Privatumas",
    description:
      "Kaip tvarkomi jūsų dokumentai (ES serveriai, Claude per AWS Bedrock ES, modeliai jais nemokomi, baigus darbą ištrinami) ir kokius duomenis renka ši svetainė.",
    date: "2026-12-13",
  },
  en: {
    path: "/en/privacy",
    title: "Privacy",
    name: "Privacy",
    description:
      "How your documents are processed (EU servers, Claude through AWS Bedrock EU, no training on them, deleted when the work ends) and what this site collects.",
    date: "2026-12-13",
  },
});

/*
 * OWNER REVIEW: the terms (`src/components/pages/terms.tsx`) are to be read
 * by the owner before the site goes live: the liability limit (the month's
 * fee), the client's obligations, Lithuanian law, and the data processing
 * agreement they say is part of the order.
 */
export const termsPage = twinPages({
  lt: {
    path: "/salygos",
    title: "Paslaugų teikimo sąlygos",
    name: "Sąlygos",
    description: `${brand} paslaugų teikimo sąlygos: nemokamas bandymas, fiksuota mėnesio kaina, kas tikrina ir kas pasirašo, atsakomybė, konfidencialumas ir nutraukimas.`,
    date: "2026-12-13",
  },
  en: {
    path: "/en/terms",
    title: "Terms of service",
    name: "Terms",
    description: `Terms of service for ${brand}: the free trial, the fixed monthly fee, who checks and who signs, liability, confidentiality, and ending the work.`,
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
