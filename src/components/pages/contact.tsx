import Link from "next/link";
import { DocumentPage } from "@/components/pages/document-page";
import {
  FactRows,
  FactTerm,
  FactValue,
  Prose,
  PullLink,
  Row,
  TrialAction,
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
 * the registered address; we work in Vilnius, which is why the two
 * addresses differ. The full entry is on the imprint, and this page points
 * there rather than printing it twice. The page is set as a document
 * (`DocumentPage`): its two sections listed on the left, read in one column.
 */
const copy = localized({
  lt: {
    heading: "Pradėkite nemokamą bandymą arba tiesiog parašykite.",
    lede: "Parašykite, koks tai darbas, kiek maždaug dokumentų ar užklausų susidaro per mėnesį ir kokią sistemą naudojate dabar. Laiškas jau parengtas: tereikia atsakyti į jame esančius tris klausimus.",
    nextTitle: "Kas vyksta, kai parašote",
    privacyLink: "Kur tvarkomi jūsų dokumentai",
    next: [
      {
        term: "Atsako žmogus",
        value: "Jei darbas tinka, susitariame, ką apims bandymas ir kokius dokumentus atsiųsite.",
      },
      {
        term: "Dvi savaitės",
        value: "Darbą atliekame su jūsų tikrais dokumentais ir kiekvieną rezultatą patikriname.",
      },
      {
        term: "Po bandymo",
        value: "Pagal tikrą darbų apimtį nustatome fiksuotą mėnesio kainą, mažesnę, nei jums kainuoja darbuotojas šiose pareigose. Jei rezultatas netiko, nieko nemokate.",
      },
    ],
    identityTitle: "Kam rašote",
    identityNote: "Visi įmonės rekvizitai pateikti puslapyje",
    identityLink: "Rekvizitai",
    worksFrom: "Dirbame",
  },
  en: {
    heading: "Start the free trial, or simply write.",
    lede: "Tell us which work it is, roughly how many documents or requests it takes a month, and which system you use today. The mail is drafted for you: answer the three questions in it.",
    nextTitle: "What happens once you write",
    privacyLink: "Where your documents go",
    next: [
      {
        term: "A person replies",
        value: "If the work fits, we agree which work the trial covers and which documents you send.",
      },
      {
        term: "Two weeks",
        value: "The work runs on your real documents, and we check every result.",
      },
      {
        term: "After the trial",
        value: "We set one fixed monthly fee from the real volume, lower than what the role costs you. If the result isn’t good enough, you pay nothing.",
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
    <DocumentPage
      action={<TrialAction locale={locale} />}
      heading={words.heading}
      lede={words.lede}
      page={page}
      sections={[
        {
          id: "next",
          title: words.nextTitle,
          body: (
            <>
              <FactRows>
                {words.next.map((step) => (
                  <Row stack key={step.term}>
                    <FactTerm>{step.term}</FactTerm>
                    <FactValue>{step.value}</FactValue>
                  </Row>
                ))}
              </FactRows>
              <PullLink className="mt-5 inline-block text-body" href={privacyPage[locale].path}>
                {words.privacyLink}
              </PullLink>
            </>
          ),
        },
        {
          id: "identity",
          title: words.identityTitle,
          body: (
            <>
              <Prose className="mb-5">
                {words.identityNote} <Link href={imprintPage[locale].path}>{words.identityLink}</Link>.
              </Prose>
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
            </>
          ),
        },
      ]}
    />
  );
}
