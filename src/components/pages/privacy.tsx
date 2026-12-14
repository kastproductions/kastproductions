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
} from "@/content";

/* What Vercel keeps for each visit it counts. README's Analytics section
 * names this document as the source a privacy policy states, rather than a
 * list copied here that nobody would update. */
const analyticsDoc = "https://vercel.com/docs/analytics/privacy-policy";

/* What Vercel keeps as the host, which is a different document and a wider
 * one: a host sees the request itself. We link it rather than summarise it,
 * because the retention is Vercel's to state and ours to point at. */
const hostingNotice = "https://vercel.com/legal/privacy-notice";

const mailbox = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;

/*
 * What the site collects and how a client's documents are processed, in
 * both languages. The client documents part states only what the outreach
 * states (EU servers, Claude through the AWS Bedrock EU region, the agent on
 * the client's own infrastructure on request) and how the service is run
 * from that: documents used for the client's work alone, no training on
 * them (Bedrock does not train on its inputs), deletion when the work ends.
 * No certificate, audit or insurance is claimed, and none may be added.
 * The site part carries over the previous page's facts: the analytics, the
 * mailbox, the lawful basis, the host and the retention.
 *
 * OWNER REVIEW: see the note on `privacyPage` in `src/content/pages.ts`.
 */
const copy = localized<LegalCopy>({
  lt: {
    heading: "Privatumo politika",
    lede: "Čia aprašyta, kokius duomenis ši svetainė surenka, kai ją aplankote, ir kaip tvarkomi dokumentai, kuriuos atsiunčiate darbui atlikti. Svetainė tik skaičiuoja apsilankymus, o kiekvienas jos mygtukas atidaro el. laišką. Jūsų dokumentai lieka ES ir naudojami tik jūsų darbui.",
    changed: "Paskutinį kartą atnaujinta",
    sections: [
      {
        id: "holder",
        title: "Kas tvarko duomenis",
        body: [
          <>
            Už tai, ką surenka ši svetainė, atsako {company.legalName}. Ji taip pat tvarko
            dokumentus, kuriuos klientai atsiunčia darbui atlikti. Įmonės kodas, registracijos
            adresas ir vadovas nurodyti puslapyje{" "}
            <Link href={imprintPage.lt.path}>Rekvizitai</Link>.
          </>,
          <>Visais su šiuo puslapiu susijusiais klausimais rašykite adresu {mailbox}.</>,
        ],
      },
      {
        id: "documents",
        title: "Dokumentai, kuriuos atsiunčiate",
        body: [
          <>
            Bandymui ir kas mėnesį atliekamam darbui atsiunčiate dokumentus ir laiškus:
            užsakymus, klientų užklausas, sąskaitas faktūras, darbo laiko žiniaraščius ar
            kitus dokumentus, kurių reikia darbui. Juose dažnai būna jūsų darbuotojų, klientų ar tiekėjų asmens
            duomenų.
          </>,
          <>
            Jūsų įmonė yra šių duomenų valdytojas, o mes esame duomenų tvarkytojas. Juos
            tvarkome tik tam, kad atliktume užsakytą darbą, ir tik pagal jūsų nurodymus,
            remdamiesi duomenų tvarkymo sutartimi, kuri yra užsakymo dalis. Ką apima
            darbas, nurodyta <Link href={termsPage.lt.path}>paslaugų teikimo sąlygose</Link>.
          </>,
        ],
      },
      {
        id: "where",
        title: "Kur jie tvarkomi",
        body: [
          <>
            Dokumentai lieka ES: agentas veikia Europos serveriuose, o AI modelį (Claude)
            naudojame per AWS Bedrock ES regioną, todėl jūsų dokumentai nepatenka už
            Europos Sąjungos ribų.
          </>,
          <>Jei reikia, agentą įdiegiame jūsų pačių infrastruktūroje.</>,
        ],
      },
      {
        id: "training",
        title: "Modeliai jais nemokomi",
        body: [
          <>
            Jūsų dokumentai naudojami tik jūsų darbui ir niekam kitam. AWS Bedrock jam
            pateiktų duomenų nenaudoja modeliams mokyti, o mes jais taip pat nemokome jokio
            modelio.
          </>,
        ],
      },
      {
        id: "access",
        title: "Kas juos mato",
        body: [
          <>
            Juos mato mūsų specialistas, kuris patikrina kiekvieną rezultatą prieš grąžinant
            jį jums, ir paslaugų teikėjai, kurių infrastruktūroje atliekamas darbas: Europos
            serverių, kuriuose veikia agentas, teikėjas ir AWS, per kurią pasiekiamas modelis.
            Niekam kitam jų neperduodame.
          </>,
        ],
      },
      {
        id: "end",
        title: "Kai darbas baigiasi",
        body: [
          <>
            Jei po bandymo darbo netęsiate arba jį nutraukiate, grąžiname tai, kas jūsų, ir
            ištriname jūsų dokumentus iš sistemų, kuriose vyko darbas.
          </>,
          <>
            Atlikti įrašai ir parengti failai priklauso jums, o dokumentus, kuriuos privalote
            saugoti pagal įstatymus, saugote jūs.
          </>,
        ],
      },
      {
        id: "counts",
        title: "Ką svetainė skaičiuoja",
        body: [
          <>
            Apsilankymus svetainė skaičiuoja naudodama „Vercel Web Analytics“. Duomenis tvarko
            Vercel Inc., bendrovė, kuri ir talpina svetainę. Skaitiklis nenaudoja slapukų,
            nieko nesaugo jūsų įrenginyje ir nesuteikia jums jokio identifikatoriaus:
            apsilankymas susiejamas su gaunamos užklausos maišos reikšme, kuri po 24 valandų
            ištrinama. Kas išsaugoma apie kiekvieną apsilankymą, nurodyta{" "}
            <a href={analyticsDoc}>„Vercel“ privatumo dokumentacijoje</a>.
          </>,
          <>
            Svetainė skaičiuoja puslapių peržiūras. Paspaudus el. laiško nuorodą, taip pat
            siunčiamas įvykis, tačiau pagal šiai svetainei taikomą „Vercel“ planą jis
            nesaugomas, todėl iš paspaudimo šiuo metu niekas neišsaugoma.
          </>,
          <>
            Skaitiklis įkeliamas iš pačios svetainės adreso, todėl jūsų naršyklė
            nesikreipia į jokį trečiosios šalies serverį. Svetainėje nėra nei reklamos tinklų, nei
            sekimo pikselių. Kadangi jūsų įrenginyje nieko nesaugoma, svetainė neprašo
            sutikimo ir nerodo slapukų juostos.
          </>,
        ],
      },
      {
        id: "mailbox",
        title: "Ką gauname, kai parašote",
        body: [
          <>
            Kiekvienas mygtukas šioje svetainėje yra el. laiško nuoroda. Kai rašote adresu{" "}
            {mailbox}, gauname jūsų el. pašto adresą, vardą, kurį kartu siunčia jūsų el. pašto
            programa, ir viską, ką parašote laiške.
          </>,
          <>Laišką skaitome, kad galėtume atsakyti ir susitarti dėl nemokamo bandymo.</>,
        ],
      },
      {
        id: "basis",
        title: "Teisinis pagrindas",
        body: [
          <>
            Pagal BDAR apsilankymus skaičiuojame remdamiesi teisėtu interesu: turime
            žinoti, kurie puslapiai skaitomi, o iš skaičiaus nieko neįmanoma atpažinti.
          </>,
          <>
            Jūsų laišką tvarkome, nes to reikia, kad jūsų prašymu imtumėmės veiksmų prieš
            sudarant sutartį. Parašėte norėdami gauti atsakymą, o laišką ir naudojame būtent tam.
          </>,
        ],
      },
      {
        id: "host",
        title: "Svetainės talpinimas",
        body: [
          <>
            Svetainę talpina Vercel Inc. Talpintojas gauna užklausą, kurią jūsų naršyklė
            siunčia puslapiui gauti, nes būtent taip puslapis jus pasiekia. Savo serverio
            svetainei neturime ir jokių jos žurnalų nesaugome. Ką „Vercel“ išsaugo iš
            užklausos ir kiek laiko, nurodo pati „Vercel“ savo{" "}
            <a href={hostingNotice}>privatumo pranešime</a>.
          </>,
        ],
      },
      {
        id: "kept",
        title: "Kiek laiko saugomi svetainės duomenys",
        body: [
          <>
            Apsilankymo maišos reikšmė ištrinama po 24 valandų. Lieka tik apsilankymų
            skaičius, iš kurio nieko neįmanoma atpažinti.
          </>,
          <>
            Jūsų laišką saugome pašto dėžutėje, kol tariamės dėl darbo. Jei paprašysite
            ištrinti susirašinėjimą, jį ištrinsime.
          </>,
        ],
      },
      {
        id: "ask",
        title: "Ko galite paprašyti",
        body: [
          <>
            Parašę adresu {mailbox}, galite paklausti, kokius duomenis apie jus turime, ir
            paprašyti juos ištaisyti, ištrinti arba nebetvarkyti. Atsakysime iš to paties
            adreso.
          </>,
          <>
            Jei jūsų duomenis gavome su kliento dokumentais, kaip juos tvarkyti,
            sprendžia tas klientas: kreipkitės į jį, o mes padėsime jam atsakyti.
          </>,
          <>Taip pat galite pateikti skundą savo šalies duomenų apsaugos institucijai.</>,
        ],
      },
    ],
  },
  en: {
    heading: "Privacy",
    lede: "This page says what this site collects when you visit it, and how the documents you send for your work are processed. The site only counts visits, and every button on it opens a mail. Your documents stay in the EU and are used for your work alone.",
    changed: "Last changed on",
    sections: [
      {
        id: "holder",
        title: "Who holds it",
        body: [
          <>
            {company.legalName} is responsible for what this site collects, and processes
            the documents a client sends for its work. The registration code, the
            registered address and the director are on the{" "}
            <Link href={imprintPage.en.path}>imprint</Link>.
          </>,
          <>Write to {mailbox} about anything on this page.</>,
        ],
      },
      {
        id: "documents",
        title: "The documents you send",
        body: [
          <>
            For the trial and the monthly work you send us documents and emails: orders,
            customer requests, invoices, timesheets, or whatever else the work takes. They often hold
            personal data about your staff, customers or suppliers.
          </>,
          <>
            Your company is the controller of that data, and we are its processor. We
            process it only to do the work you ordered and only as you instruct, under the
            data processing agreement that is part of the order. What the work covers is in
            the <Link href={termsPage.en.path}>terms of service</Link>.
          </>,
        ],
      },
      {
        id: "where",
        title: "Where they are processed",
        body: [
          <>
            Your documents stay in the EU: the agent runs on European servers, and we use the
            AI model (Claude) through the AWS Bedrock EU region, so your documents do not
            leave the European Union.
          </>,
          <>If you need it, we install the agent on your own infrastructure instead.</>,
        ],
      },
      {
        id: "training",
        title: "No model is trained on them",
        body: [
          <>
            Your documents are used for your work and for nothing else. AWS Bedrock does not
            use the inputs it receives to train models, and we do not train any model on
            them either.
          </>,
        ],
      },
      {
        id: "access",
        title: "Who sees them",
        body: [
          <>
            Our specialist who checks every result before it goes back to you, and the
            providers the work runs on: the host of the European servers the agent runs on,
            and AWS, through which the model is reached. Nobody else receives them.
          </>,
        ],
      },
      {
        id: "end",
        title: "When the work ends",
        body: [
          <>
            If you do not go on after the trial, or when you end the work, we hand back
            what is yours and delete your documents from the systems the work ran on.
          </>,
          <>
            The finished entries and files are yours, and the records the law asks you to
            keep stay with you.
          </>,
        ],
      },
      {
        id: "counts",
        title: "What the site counts",
        body: [
          <>
            The site counts visits with Vercel Web Analytics. The processor is Vercel Inc.,
            the company that serves the site. The tracker sets no cookie, stores nothing on
            your device and gives you no identifier: a visit is tied to a hash of the
            incoming request, and that hash is discarded 24 hours later. What is kept for
            each visit is listed in{" "}
            <a href={analyticsDoc}>Vercel&rsquo;s privacy documentation</a>.
          </>,
          <>
            This deployment counts page views. A click on a mail link also reports an event,
            and the plan this project runs on does not retain one, so nothing is kept from a
            click today.
          </>,
          <>
            The tracker is served from this deployment&rsquo;s own address, so your browser
            contacts no third-party host for it. There is no advertising network here and no
            tracking pixel. Because nothing is stored on your device, the site asks for no
            consent and shows no banner.
          </>,
        ],
      },
      {
        id: "mailbox",
        title: "What the mailbox receives",
        body: [
          <>
            Every button on this site is a mail link. When you write to {mailbox}, we
            receive your address, the name your mail program sends with it, and whatever you
            put in the message.
          </>,
          <>We read it to answer you and to arrange the free trial.</>,
        ],
      },
      {
        id: "basis",
        title: "Why we are allowed to",
        body: [
          <>
            Under the GDPR, our lawful basis for the visit counts is legitimate interest: we
            need to know which pages are read, and a count names nobody.
          </>,
          <>
            Our lawful basis for your mail is the step you ask us to take before a contract.
            You wrote to us to get an answer, and the answer is what we use it for.
          </>,
        ],
      },
      {
        id: "host",
        title: "Who serves the page",
        body: [
          <>
            Vercel Inc. hosts the site. A host receives the request your browser makes for a
            page, because that request is how the page reaches you. We run no server of our
            own for the site and keep no log of it. Vercel states what it keeps of a request,
            and for how long, in its{" "}
            <a href={hostingNotice}>privacy notice</a>.
          </>,
        ],
      },
      {
        id: "kept",
        title: "How long the site keeps it",
        body: [
          <>
            The hash behind a counted visit is discarded 24 hours later. What is left is a
            number of visits, which identifies nobody.
          </>,
          <>
            Your mail stays in the mailbox while we are talking about the work. Ask us to
            delete a thread and we delete it.
          </>,
        ],
      },
      {
        id: "ask",
        title: "What you can ask for",
        body: [
          <>
            Write to {mailbox} and ask what we hold about you, ask us to correct it, ask us
            to delete it, or tell us to stop. The same mailbox answers.
          </>,
          <>
            If your data reached us in a client&rsquo;s documents, that client decides how
            it is processed: ask them, and we help them answer.
          </>,
          <>You can also complain to the data protection authority in your own country.</>,
        ],
      },
    ],
  },
});

export function PrivacyPage({ locale }: { locale: Locale }) {
  return <LegalDocument copy={copy[locale]} page={privacyPage[locale]} />;
}
