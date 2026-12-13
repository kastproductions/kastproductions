import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import {
  Band,
  FactRows,
  FactTerm,
  FactValue,
  HeadNote,
  HeroFrame,
  HeroTitle,
  Lede,
  Row,
  TrialAction,
  Unit,
  UnitBody,
  UnitHead,
} from "@/components/section";
import {
  company,
  contactEmail,
  contactPage,
  contactSubject,
  imprintPage,
  type Locale,
  localized,
  location,
  mailtoFor,
} from "@/content";

/*
 * The ways to reach us, and who the reader is writing to, in both
 * languages. Every value comes from `company` and `location` in the content
 * module; the labels and the sentences are this page's own (ADR-0004). The
 * register holds the legal name, the numbers and the registered address; the
 * founder works in Vilnius, which is why the two addresses differ. The full
 * entry is on the imprint, and this page points there rather than printing
 * it twice.
 *
 * The page is rewritten for the new offer in ticket 04 of
 * `.scratch/finished-work-site`; until then it carries the facts over.
 */
const copy = localized({
  lt: {
    heading: "Pradėkite nemokamą bandymą arba tiesiog parašykite.",
    lede: "Parašykite, koks tai darbas, kiek maždaug dokumentų per mėnesį tenka ir kokią sistemą naudojate dabar. Laiško juodraštis jau paruoštas – užtenka atsakyti į tris klausimus.",
    nextTitle: "Kas nutinka, kai parašote",
    next: [
      {
        term: "Per vieną darbo dieną",
        value: "Atsakau ir, jei darbas tinka, susitariame, kokius dokumentus atsiunčiate bandymui.",
      },
      {
        term: "Dvi savaites",
        value: "Darbas atliekamas su jūsų tikrais dokumentais. Jei rezultatas netiks, nieko nemokate.",
      },
    ],
    identityTitle: "Kam rašote",
    identityNote: "Visi įmonės rekvizitai pateikti puslapyje",
    identityLink: "Rekvizitai",
    labels: {
      legalName: "Pavadinimas",
      registrationCode: "Įmonės kodas",
      vatNumber: "PVM mokėtojo kodas",
      registeredAddress: "Registracijos adresas",
      works: "Dirbame",
      email: "El. paštas",
    },
  },
  en: {
    heading: "Start the free trial, or simply write.",
    lede: "Tell me which work it is, roughly how many documents it takes a month, and which system you use today. The mail is drafted for you: answer the three questions in it.",
    nextTitle: "What happens once you write",
    next: [
      {
        term: "Within one working day",
        value: "I reply, and if the work fits, we agree which documents you send for the trial.",
      },
      {
        term: "Two weeks",
        value: "The work runs on your real documents. If the result isn’t good enough, you pay nothing.",
      },
    ],
    identityTitle: "Who you are writing to",
    identityNote: "The full register entry is on the",
    identityLink: "imprint",
    labels: {
      legalName: "Legal name",
      registrationCode: "Registration code",
      vatNumber: "VAT number",
      registeredAddress: "Registered address",
      works: "Works from",
      email: "Email",
    },
  },
});

export function ContactPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const page = contactPage[locale];
  /* The mailbox, with the subject that names this page: a click here is
   * counted under the contact page, and the first line of the mail says
   * where the reader came from. */
  const mailbox = <a href={mailtoFor(contactSubject[locale])}>{contactEmail}</a>;
  const identity = [
    { label: words.labels.legalName, value: company.legalName },
    { label: words.labels.registrationCode, value: company.registrationCode, machine: true },
    { label: words.labels.vatNumber, value: company.vatNumber, machine: true },
    { label: words.labels.registeredAddress, value: company.registeredAddress[locale] },
    { label: words.labels.works, value: `${location.city}, ${location.country[locale]}` },
  ];
  return (
    <PageShell page={page}>
      <Band flush>
        <HeroFrame>
          <HeroTitle>{words.heading}</HeroTitle>
          <Lede wide>{words.lede}</Lede>
          <TrialAction locale={locale} />
        </HeroFrame>
      </Band>

      <Band aria-labelledby="next-title">
        <Unit>
          <UnitHead title={words.nextTitle} titleId="next-title" />
          <UnitBody>
            <FactRows>
              {words.next.map((step) => (
                <Row stack key={step.term}>
                  <FactTerm>{step.term}</FactTerm>
                  <FactValue>{step.value}</FactValue>
                </Row>
              ))}
            </FactRows>
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="identity-title">
        <Unit>
          <UnitHead title={words.identityTitle} titleId="identity-title">
            <HeadNote className="[&_a]:text-signal-foreground">
              {words.identityNote} <Link href={imprintPage[locale].path}>{words.identityLink}</Link>.
            </HeadNote>
          </UnitHead>
          <UnitBody>
            <FactRows>
              {identity.map((line) => (
                <Row stack key={line.label}>
                  <FactTerm>{line.label}</FactTerm>
                  <FactValue translate={line.machine ? "no" : undefined}>{line.value}</FactValue>
                </Row>
              ))}
              <Row stack>
                <FactTerm>{words.labels.email}</FactTerm>
                <FactValue>{mailbox}</FactValue>
              </Row>
            </FactRows>
          </UnitBody>
        </Unit>
      </Band>
    </PageShell>
  );
}
