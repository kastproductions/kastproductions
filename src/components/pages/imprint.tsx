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
import {
  company,
  contactEmail,
  imprintPage,
  type Locale,
  localized,
  registerLabels,
} from "@/content";

/*
 * The register entry, line by line, in both languages. Every value comes
 * from `company` in the content module, which holds what the Lithuanian
 * register holds, labelled by `registerLabels`, so this page writes no word
 * of its own but the heading. A
 * reader is here to check the company against the register, so a line the
 * register does not hold is worse than a line missing: nothing is added to
 * these six but the mailbox, so a reader who has finished checking can
 * write.
 */
const copy = localized({
  lt: {
    heading: "Rekvizitai",
    entryTitle: "Įmonė",
  },
  en: {
    heading: "Imprint",
    entryTitle: "The company",
  },
});

export function ImprintPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const labels = registerLabels[locale];
  const entry = [
    { label: labels.legalName, value: company.legalName },
    { label: labels.legalForm, value: company.legalForm[locale] },
    { label: labels.registrationCode, value: company.registrationCode, machine: true },
    { label: labels.vatNumber, value: company.vatNumber, machine: true },
    { label: labels.registeredAddress, value: company.registeredAddress[locale] },
    { label: labels.director, value: company.director },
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
                <FactTerm>{labels.email}</FactTerm>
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
