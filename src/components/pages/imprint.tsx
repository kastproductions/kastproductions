import { PageShell } from "@/components/page-shell";
import {
  Band,
  FactRows,
  FactTerm,
  FactValue,
  HeroFrame,
  HeroTitle,
  Row,
  Unit,
  UnitBody,
  UnitHead,
} from "@/components/section";
import { company, contactEmail, imprintPage, type Locale, localized } from "@/content";

/*
 * The register entry, line by line, in both languages. Every value comes
 * from `company` in the content module, which holds what the Lithuanian
 * register holds, and the labels are the only words this page writes. A
 * reader is here to check the company against the register, so a line the
 * register does not hold is worse than a line missing: nothing is added to
 * these six but the mailbox, so a reader who has finished checking can
 * write.
 */
const copy = localized({
  lt: {
    heading: "Rekvizitai",
    entryTitle: "Įmonė",
    labels: {
      legalName: "Pavadinimas",
      legalForm: "Teisinė forma",
      registrationCode: "Įmonės kodas",
      vatNumber: "PVM mokėtojo kodas",
      registeredAddress: "Registracijos adresas",
      director: "Vadovas",
      email: "El. paštas",
    },
  },
  en: {
    heading: "Imprint",
    entryTitle: "The company",
    labels: {
      legalName: "Legal name",
      legalForm: "Legal form",
      registrationCode: "Registration code",
      vatNumber: "VAT number",
      registeredAddress: "Registered address",
      director: "Director",
      email: "Email",
    },
  },
});

export function ImprintPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const entry = [
    { label: words.labels.legalName, value: company.legalName },
    { label: words.labels.legalForm, value: company.legalForm[locale] },
    { label: words.labels.registrationCode, value: company.registrationCode, machine: true },
    { label: words.labels.vatNumber, value: company.vatNumber, machine: true },
    { label: words.labels.registeredAddress, value: company.registeredAddress[locale] },
    { label: words.labels.director, value: company.director },
  ];
  return (
    <PageShell page={imprintPage[locale]}>
      <Band flush>
        <HeroFrame>
          <HeroTitle>{words.heading}</HeroTitle>
        </HeroFrame>
      </Band>

      <Band aria-labelledby="entry-title">
        <Unit>
          <UnitHead title={words.entryTitle} titleId="entry-title" />
          <UnitBody>
            <FactRows>
              {entry.map((line) => (
                <Row stack key={line.label}>
                  <FactTerm>{line.label}</FactTerm>
                  <FactValue translate={line.machine ? "no" : undefined}>{line.value}</FactValue>
                </Row>
              ))}
              <Row stack>
                <FactTerm>{words.labels.email}</FactTerm>
                <FactValue>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </FactValue>
              </Row>
            </FactRows>
          </UnitBody>
        </Unit>
      </Band>
    </PageShell>
  );
}
