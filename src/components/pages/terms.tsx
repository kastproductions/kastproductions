import Link from "next/link";
import { type LegalCopy, LegalDocument } from "@/components/pages/legal-document";
import {
  company,
  contactEmail,
  imprintPage,
  type Locale,
  localized,
  privacyPage,
  termsPage,
  trial,
} from "@/content";

const mailbox = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;

/*
 * The terms of the service, in both languages. They carry over what the
 * previous terms stated that still holds (who the terms are between, that a
 * signed order binds where the two differ, cancellation at the end of any
 * month) and state the offer in the spec's fixed words: the trial, the price
 * rule and where the data stays. Nothing here goes beyond those.
 *
 * OWNER REVIEW: this text is to be read by the owner before the site goes
 * live. Ticket 04 of `.scratch/finished-work-site` rewrites it in full
 * (checking, what the client still signs, liability limited to the fee,
 * confidentiality).
 */
const copy = localized<LegalCopy>({
  lt: {
    heading: "Paslaugų teikimo sąlygos",
    lede: "Šios sąlygos nusako, ką perkate ir ko abi pusės gali tikėtis. Jūsų darbą aprašo užsakymas, kurį pasirašome, o jei jis skiriasi nuo šių sąlygų, galioja užsakymas.",
    changed: "Paskutinį kartą keista",
    sections: [
      {
        id: "parties",
        title: "Tarp ko sudaromos sąlygos",
        body: [
          <>
            Jos sudaromos tarp {company.legalName} (toliau – „mes“) ir įmonės, kuri iš mūsų
            užsako darbą. Įmonės kodas, registracijos adresas ir vadovas nurodyti puslapyje{" "}
            <Link href={imprintPage.lt.path}>Rekvizitai</Link>.
          </>,
        ],
      },
      {
        id: "sell",
        title: "Ką parduodame",
        body: [
          <>
            Atliktą darbą, ne programinę įrangą. Didžiąją jo dalį atlieka AI agentas, o
            kiekvieną rezultatą prieš grąžindami jums patikriname ir už jį atsakome. Jums
            nereikia nieko diegti ir nieko mokytis.
          </>,
        ],
      },
      {
        id: "trial",
        title: "Nemokamas bandymas",
        body: [<>{trial.lt.promise}</>],
      },
      {
        id: "fee",
        title: "Mėnesio kaina",
        body: [
          <>
            Fiksuota mėnesio kaina nustatoma po bandymo, pagal tikrą darbų apimtį, ir visada
            mažesnė nei šios pozicijos kaštai jums. Be atrankos, apmokymo ir atostogų
            pavadavimo.
          </>,
        ],
      },
      {
        id: "data",
        title: "Kur lieka duomenys",
        body: [
          <>
            Duomenys lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude)
            naudojame per AWS Bedrock ES regioną. Jei reikia, agentą įdiegiame jūsų
            infrastruktūroje. Kaip tvarkome tai, ką atsiunčiate, aprašyta{" "}
            <Link href={privacyPage.lt.path}>privatumo politikoje</Link>.
          </>,
        ],
      },
      {
        id: "end",
        title: "Sutarties nutraukimas",
        body: [
          <>Darbą galite nutraukti bet kurio mėnesio pabaigoje.</>,
          <>Klausimus dėl šių sąlygų siųskite {mailbox}.</>,
        ],
      },
    ],
  },
  en: {
    heading: "Terms of service",
    lede: "These terms say what you buy and what both sides can expect. The order we sign covers your own work, and where the two differ, the order is what binds us.",
    changed: "Last changed on",
    sections: [
      {
        id: "parties",
        title: "Who these terms are between",
        body: [
          <>
            They are between {company.legalName}, called &ldquo;we&rdquo; below, and the
            company that orders work from us. The registration code, the registered address
            and the director are on the <Link href={imprintPage.en.path}>imprint</Link>.
          </>,
        ],
      },
      {
        id: "sell",
        title: "What we sell",
        body: [
          <>
            Finished work, not software. An AI agent does most of it, and we check every
            result and answer for it before it comes back to you. There is nothing for you
            to install or learn.
          </>,
        ],
      },
      {
        id: "trial",
        title: "The free trial",
        body: [<>{trial.en.promise}</>],
      },
      {
        id: "fee",
        title: "The monthly fee",
        body: [
          <>
            One fixed monthly fee, set after the trial from the real volume, and always lower
            than what the role costs you. No recruiting, training or holiday cover.
          </>,
        ],
      },
      {
        id: "data",
        title: "Where the data stays",
        body: [
          <>
            Your data stays in the EU: the agent runs on European servers, and we use the AI
            model (Claude) through the AWS Bedrock EU region. If you need it, we install the
            agent on your own infrastructure. How we handle what you send is on the{" "}
            <Link href={privacyPage.en.path}>privacy page</Link>.
          </>,
        ],
      },
      {
        id: "end",
        title: "Ending it",
        body: [
          <>Cancel the work at the end of any month.</>,
          <>Questions about these terms go to {mailbox}.</>,
        ],
      },
    ],
  },
});

export function TermsPage({ locale }: { locale: Locale }) {
  return <LegalDocument copy={copy[locale]} page={termsPage[locale]} />;
}
