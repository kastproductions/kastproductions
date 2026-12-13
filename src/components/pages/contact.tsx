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
  PullLink,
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
  privacyPage,
  registerLabels,
} from "@/content";

/*
 * The ways to reach us, and who the reader is writing to, in both
 * languages. Every value comes from `company` and `location` in the content
 * module; the labels and the sentences are this page's own (ADR-0004). The
 * steps after a mail promise only what the offer does (the trial, the fee
 * set after it, nothing paid for a result that isn't good enough): no reply
 * time and no start date. The register holds the legal name, the numbers and
 * the registered address; the founder works in Vilnius, which is why the two
 * addresses differ. The full entry is on the imprint, and this page points
 * there rather than printing it twice.
 */
const copy = localized({
  lt: {
    heading: "Pradėkite nemokamą bandymą arba tiesiog parašykite.",
    lede: "Parašykite, koks tai darbas, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate dabar. Laiško juodraštis jau paruoštas – užtenka atsakyti į tris klausimus.",
    nextTitle: "Kas nutinka, kai parašote",
    next: [
      {
        term: "Atsakau aš pats",
        value: "Jei darbas tinka, susitariame, kokį darbą apima bandymas ir kokius dokumentus atsiunčiate.",
        privacyLink: "Kur keliauja jūsų dokumentai",
      },
      {
        term: "Dvi savaites",
        value: "Darbas atliekamas su jūsų tikrais dokumentais, o kiekvieną rezultatą patikrinu aš.",
      },
      {
        term: "Po bandymo",
        value: "Pagal tikrą darbų apimtį nustatau fiksuotą mėnesio kainą, mažesnę nei šios pozicijos kaštai jums. Jei rezultatas netiks, nieko nemokate.",
      },
    ],
    identityTitle: "Kam rašote",
    identityNote: "Visi įmonės rekvizitai pateikti puslapyje",
    identityLink: "Rekvizitai",
    worksFrom: "Dirbu",
  },
  en: {
    heading: "Start the free trial, or simply write.",
    lede: "Tell me which work it is, roughly how many documents it takes a month, and which system you use today. The mail is drafted for you: answer the three questions in it.",
    nextTitle: "What happens once you write",
    next: [
      {
        term: "I reply myself",
        value: "If the work fits, we agree which work the trial covers and which documents you send.",
        privacyLink: "Where your documents go",
      },
      {
        term: "Two weeks",
        value: "The work runs on your real documents, and I check every result.",
      },
      {
        term: "After the trial",
        value: "I set one fixed monthly fee from the real volume, lower than what the role costs you. If the result isn’t good enough, you pay nothing.",
      },
    ],
    identityTitle: "Who you are writing to",
    identityNote: "The full register entry is on the",
    identityLink: "imprint",
    worksFrom: "Works from",
  },
});

export function ContactPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const page = contactPage[locale];
  const labels = registerLabels[locale];
  /* The mailbox, with the subject that names this page: a click here is
   * counted under the contact page, and the first line of the mail says
   * where the reader came from. */
  const mailbox = <a href={mailtoFor(contactSubject[locale])}>{contactEmail}</a>;
  const identity = [
    { label: labels.legalName, value: company.legalName },
    { label: labels.registrationCode, value: company.registrationCode, machine: true },
    { label: labels.vatNumber, value: company.vatNumber, machine: true },
    { label: labels.registeredAddress, value: company.registeredAddress[locale] },
    { label: words.worksFrom, value: `${location.city}, ${location.country[locale]}` },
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
                  {"privacyLink" in step ? (
                    <dd className="mt-0.5">
                      <PullLink href={privacyPage[locale].path}>
                        {step.privacyLink}
                      </PullLink>
                    </dd>
                  ) : null}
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
                <FactTerm>{labels.email}</FactTerm>
                <FactValue>{mailbox}</FactValue>
              </Row>
            </FactRows>
          </UnitBody>
        </Unit>
      </Band>
    </PageShell>
  );
}
