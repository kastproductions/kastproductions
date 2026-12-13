import Link from "next/link";
import { type LegalCopy, LegalDocument } from "@/components/pages/legal-document";
import {
  company,
  contactEmail,
  founder,
  imprintPage,
  type Locale,
  localized,
  privacyPage,
  termsPage,
  trial,
} from "@/content";

const mailbox = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;

/*
 * The terms of the service, in both languages. They state the offer in the
 * spec's fixed words (the trial, the price rule, where the data stays) and
 * what follows from it for a service: who checks, what the client still
 * signs, what the client provides, liability limited to the month's fee,
 * confidentiality, cancellation at the end of any month and the law that
 * applies. Nothing here promises more than the outreach does: no
 * certificate, insurance, deadline or result beyond "checked, and answered
 * for". The order a client signs states the work and the fee, and wins
 * where it differs.
 *
 * OWNER REVIEW: see the note on `termsPage` in `src/content/pages.ts`.
 */
const copy = localized<LegalCopy>({
  lt: {
    heading: "Paslaugų teikimo sąlygos",
    lede: "Šios sąlygos nusako, ką perkate ir ko abi pusės gali tikėtis. Jūsų darbą ir jo kainą nurodo užsakymas, kurį pasirašome, o jei jis skiriasi nuo šių sąlygų, galioja užsakymas.",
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
            Atliktą darbą, ne programinę įrangą: užsakyme nurodytą darbą, kas mėnesį
            atliekamą ir grąžinamą jums. Didžiąją jo dalį atlieka AI agentas, o kiekvienas
            rezultatas patikrinamas prieš grąžinant jį jums. Jums nereikia nieko diegti ir
            nieko mokytis.
          </>,
        ],
      },
      {
        id: "trial",
        title: "Nemokamas bandymas",
        body: [
          <>{trial.lt.promise}</>,
          <>
            Prieš pradėdami susitariame, kokį darbą apima bandymas ir kokius dokumentus
            atsiunčiate.
          </>,
        ],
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
          <>Kaina ir sąskaitų išrašymo tvarka nurodomos užsakyme.</>,
        ],
      },
      {
        id: "check",
        title: "Kas tikrina darbą",
        body: [
          <>
            Kiekvieną rezultatą prieš grąžindamas jį jums patikrina {founder},{" "}
            {company.legalName} vadovas, ir už jį atsako.
          </>,
          <>
            Tai, ko agentas negali išspręsti pagal jūsų dokumentus, laukia jūsų sprendimo ir
            nurodoma kartu su grąžinamu darbu.
          </>,
        ],
      },
      {
        id: "sign",
        title: "Ką pasirašote jūs",
        body: [
          <>
            Parašas, kurį įstatymas ar jūsų pačių taisyklės priskiria žmogui, lieka jūsų
            žmogui: deklaraciją pasirašo jūsų mokesčių specialistas, KYC sprendimą priima jūsų
            už atitiktį atsakingas asmuo. Mes darbą parengiame ir patikriname, o pasirašo jūsų
            atsakingas asmuo.
          </>,
        ],
      },
      {
        id: "provide",
        title: "Ką pateikiate jūs",
        body: [
          <>
            Dokumentus ir prieigas, kurių reikia darbui, laiku ir tokius, kokie jie yra.
            Dirbame su tuo, ką atsiunčiate, ir rezultatus tikriname pagal tai, todėl už
            klaidas pačiuose jūsų dokumentuose atsakyti negalime.
          </>,
        ],
      },
      {
        id: "liability",
        title: "Atsakomybė",
        body: [
          <>Jei grąžintame rezultate yra klaida, praneškite, ir ją ištaisysime.</>,
          <>
            Mūsų atsakomybė už mėnesio darbą neviršija to mėnesio kainos, išskyrus atvejus,
            kai įstatymas atsakomybės riboti neleidžia.
          </>,
        ],
      },
      {
        id: "confidentiality",
        title: "Konfidencialumas",
        body: [
          <>
            Jūsų dokumentus ir viską, ką sužinome apie jūsų verslą, laikome konfidencialiu,
            naudojame tik jūsų darbui ir niekam neperduodame, išskyrus paslaugų teikėjus,
            kurių infrastruktūroje vyksta darbas, kaip aprašyta{" "}
            <Link href={privacyPage.lt.path}>privatumo politikoje</Link>. Ši pareiga galioja
            ir darbui pasibaigus.
          </>,
        ],
      },
      {
        id: "data",
        title: "Duomenų tvarkymas ES",
        body: [
          <>
            Duomenys lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude)
            naudojame per AWS Bedrock ES regioną. Jei reikia, agentą įdiegiame jūsų
            infrastruktūroje.
          </>,
          <>
            Jei dokumentuose yra asmens duomenų, juos tvarkome kaip jūsų duomenų tvarkytojas
            pagal duomenų tvarkymo sutartį, kuri yra užsakymo dalis. Kaip tvarkome tai, ką
            atsiunčiate, aprašyta <Link href={privacyPage.lt.path}>privatumo politikoje</Link>.
          </>,
        ],
      },
      {
        id: "end",
        title: "Sutarties nutraukimas",
        body: [
          <>
            Darbą galite nutraukti bet kurio mėnesio pabaigoje, parašę {mailbox}. Tada
            grąžiname tai, kas jūsų, ir ištriname jūsų dokumentus.
          </>,
        ],
      },
      {
        id: "law",
        title: "Taikoma teisė",
        body: [
          <>
            Šioms sąlygoms ir kiekvienam pagal jas sudarytam užsakymui taikoma Lietuvos
            Respublikos teisė.
          </>,
          <>Klausimus dėl šių sąlygų siųskite {mailbox}.</>,
        ],
      },
    ],
  },
  en: {
    heading: "Terms of service",
    lede: "These terms say what you buy and what both sides can expect. The order we sign states your work and its fee, and where the order and these terms differ, the order is what binds us.",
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
            Finished work, not software: the work named in your order, done every month and
            handed back to you. An AI agent does most of it, and every result is checked
            before it comes back to you. There is nothing for you to install or learn.
          </>,
        ],
      },
      {
        id: "trial",
        title: "The free trial",
        body: [
          <>{trial.en.promise}</>,
          <>Before it starts, we agree which work the trial covers and which documents you send.</>,
        ],
      },
      {
        id: "fee",
        title: "The monthly fee",
        body: [
          <>
            One fixed monthly fee, set after the trial from the real volume, and always lower
            than what the role costs you. No recruiting, training or holiday cover.
          </>,
          <>The order states the fee and how it is invoiced.</>,
        ],
      },
      {
        id: "check",
        title: "Who checks the work",
        body: [
          <>
            {founder}, the director of {company.legalName}, checks every result before it
            comes back to you, and answers for it.
          </>,
          <>
            Anything the agent cannot settle from your documents waits for your decision,
            and the work handed back lists it.
          </>,
        ],
      },
      {
        id: "sign",
        title: "What you still sign",
        body: [
          <>
            A sign-off the law or your own rules put on a person stays with your person: your
            tax specialist signs the return, and your compliance officer makes the KYC
            decision. We prepare the work and check it; your signatory signs it.
          </>,
        ],
      },
      {
        id: "provide",
        title: "What you provide",
        body: [
          <>
            The documents and access the work needs, on time and as they are. We work from
            what you send and check results against it, so we cannot answer for an error in
            your documents themselves.
          </>,
        ],
      },
      {
        id: "liability",
        title: "Liability",
        body: [
          <>If a result we handed back is wrong, tell us and we correct it.</>,
          <>
            Our liability for a month&rsquo;s work is limited to the monthly fee for that
            month, except where the law does not allow liability to be limited.
          </>,
        ],
      },
      {
        id: "confidentiality",
        title: "Confidentiality",
        body: [
          <>
            We keep your documents and anything we learn about your business confidential,
            use them only to do your work, and pass them to nobody but the providers the work
            runs on, as the <Link href={privacyPage.en.path}>privacy page</Link> describes.
            This holds after the work ends.
          </>,
        ],
      },
      {
        id: "data",
        title: "Data processing in the EU",
        body: [
          <>
            Your data stays in the EU: the agent runs on European servers, and we use the AI
            model (Claude) through the AWS Bedrock EU region. If you need it, we install the
            agent on your own infrastructure.
          </>,
          <>
            Where your documents hold personal data, we process it as your processor, under
            a data processing agreement that is part of the order. How we handle what you
            send is on the <Link href={privacyPage.en.path}>privacy page</Link>.
          </>,
        ],
      },
      {
        id: "end",
        title: "Ending it",
        body: [
          <>
            You can end the work at the end of any month by writing to {mailbox}. We then
            hand back what is yours and delete your documents.
          </>,
        ],
      },
      {
        id: "law",
        title: "The law that applies",
        body: [
          <>These terms, and every order made under them, are governed by Lithuanian law.</>,
          <>Questions about these terms go to {mailbox}.</>,
        ],
      },
    ],
  },
});

export function TermsPage({ locale }: { locale: Locale }) {
  return <LegalDocument copy={copy[locale]} page={termsPage[locale]} />;
}
