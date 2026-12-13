import Link from "next/link";
import { type LegalCopy, LegalDocument } from "@/components/pages/legal-document";
import { company, contactEmail, imprintPage, type Locale, localized, privacyPage } from "@/content";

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
 * What the site collects, in both languages. The facts are the ones the
 * previous privacy page stated, carried over: the analytics, the mailbox,
 * the lawful basis, the host and the retention.
 *
 * OWNER REVIEW: this text is to be read by the owner before the site goes
 * live. Ticket 04 of `.scratch/finished-work-site` adds how client documents
 * are processed (EU servers, Claude through AWS Bedrock EU, no training on
 * client data, deletion at the end).
 */
const copy = localized<LegalCopy>({
  lt: {
    heading: "Privatumo politika",
    lede: "Ši svetainė – statinių failų rinkinys. Ji skaičiuoja apsilankymus, o kiekvienas mygtukas joje atidaro el. laišką. Tai viskas, ir šiame puslapyje paaiškinta, ką kiekvienas iš jų reiškia jums.",
    changed: "Paskutinį kartą keista",
    sections: [
      {
        id: "holder",
        title: "Kas tvarko duomenis",
        body: [
          <>
            Viską, ką surenka ši svetainė, tvarko {company.legalName}. Įmonės kodas,
            registracijos adresas ir vadovas nurodyti puslapyje{" "}
            <Link href={imprintPage.lt.path}>Rekvizitai</Link>.
          </>,
          <>Dėl bet kurio šio puslapio klausimo rašykite {mailbox}.</>,
        ],
      },
      {
        id: "counts",
        title: "Ką svetainė skaičiuoja",
        body: [
          <>
            Apsilankymus svetainė skaičiuoja su „Vercel Web Analytics“. Duomenis tvarko
            Vercel Inc., bendrovė, kuri ir teikia svetainę. Skaitiklis nenaudoja slapukų,
            nieko nesaugo jūsų įrenginyje ir nesuteikia jums jokio identifikatoriaus:
            apsilankymas susiejamas su gaunamos užklausos maiša, kuri po 24 valandų
            ištrinama. Kas išsaugoma apie kiekvieną apsilankymą, nurodyta{" "}
            <a href={analyticsDoc}>„Vercel“ privatumo dokumentacijoje</a>.
          </>,
          <>
            Svetainė skaičiuoja puslapių peržiūras. Paspaudus el. laiško nuorodą, taip pat
            siunčiamas įvykis, tačiau pagal šio projekto planą jis nesaugomas, todėl iš
            paspaudimo šiandien nieko neišlieka.
          </>,
          <>
            Skaitiklis įkeliamas iš pačios svetainės adreso, todėl jūsų naršyklė
            nesikreipia į jokį trečiosios šalies serverį. Čia nėra reklamos tinklų ir
            sekimo pikselių. Kadangi jūsų įrenginyje nieko nesaugoma, svetainė neprašo
            sutikimo ir nerodo slapukų juostos.
          </>,
        ],
      },
      {
        id: "mailbox",
        title: "Ką gauna pašto dėžutė",
        body: [
          <>
            Kiekvienas mygtukas šioje svetainėje yra el. laiško nuoroda. Kai rašote{" "}
            {mailbox}, gauname jūsų adresą, vardą, kurį siunčia jūsų pašto programa, ir
            viską, ką parašote laiške.
          </>,
          <>Jį skaitome tam, kad atsakytume ir susitartume dėl nemokamo bandymo.</>,
        ],
      },
      {
        id: "basis",
        title: "Kodėl tai leidžiama",
        body: [
          <>
            Pagal BDAR apsilankymus skaičiuojame remdamiesi teisėtu interesu: turime
            žinoti, kurie puslapiai skaitomi, o skaičius nieko neįvardija.
          </>,
          <>
            Jūsų laišką tvarkome todėl, kad jūs prašote atlikti veiksmus prieš sudarant
            sutartį. Parašėte norėdami gauti atsakymą, ir būtent tam jį naudojame.
          </>,
        ],
      },
      {
        id: "host",
        title: "Kas pateikia puslapį",
        body: [
          <>
            Svetainę talpina Vercel Inc. Talpintojas gauna užklausą, kurią jūsų naršyklė
            siunčia puslapiui gauti, nes būtent taip puslapis jus pasiekia. Savo serverio
            neturime ir jokių žurnalų nesaugome. Ką „Vercel“ išsaugo iš užklausos ir kiek
            laiko, nurodo pati „Vercel“ savo{" "}
            <a href={hostingNotice}>privatumo pranešime</a>.
          </>,
        ],
      },
      {
        id: "kept",
        title: "Kiek laiko saugoma",
        body: [
          <>
            Apsilankymo maiša ištrinama po 24 valandų. Lieka tik apsilankymų skaičius,
            kuris nieko neįvardija ir į nieką nerodo.
          </>,
          <>
            Jūsų laiškas lieka pašto dėžutėje, kol kalbamės apie darbą. Paprašykite ištrinti
            susirašinėjimą, ir jį ištrinsime.
          </>,
        ],
      },
      {
        id: "ask",
        title: "Ko galite paprašyti",
        body: [
          <>
            Parašykite {mailbox} ir paklauskite, kokius duomenis apie jus turime,
            paprašykite juos ištaisyti, ištrinti arba nebetvarkyti. Atsakysime iš to
            paties adreso.
          </>,
          <>
            Čia nėra paskyros, kurią reikėtų uždaryti, ir profilio, kurį galėtume jums
            atiduoti. Apsilankymų skaičiai nieko neįvardija, todėl juose nėra nieko, kas
            būtų jūsų.
          </>,
          <>Taip pat galite pateikti skundą savo šalies duomenų apsaugos institucijai.</>,
        ],
      },
    ],
  },
  en: {
    heading: "Privacy",
    lede: "This site is a set of static files. It counts visits, and every button on it opens a mail. That is all of it, and this page says what each one means for you.",
    changed: "Last changed on",
    sections: [
      {
        id: "holder",
        title: "Who holds it",
        body: [
          <>
            {company.legalName} holds anything this site collects. The registration code,
            the registered address and the director are on the{" "}
            <Link href={imprintPage.en.path}>imprint</Link>.
          </>,
          <>Write to {mailbox} about anything on this page.</>,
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
            own and keep no log of our own. What Vercel keeps of a request, and for how
            long, is Vercel&rsquo;s to state, and it states it in its{" "}
            <a href={hostingNotice}>privacy notice</a>.
          </>,
        ],
      },
      {
        id: "kept",
        title: "How long it stays",
        body: [
          <>
            The hash behind a counted visit is discarded 24 hours later. What is left is a
            number of visits, which names nobody and points at nobody.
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
            There is no account here to close and no profile to hand you. The visit counts
            name nobody, so there is nothing in them that is yours to take back.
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
