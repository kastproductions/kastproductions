import { ArrowLeftIcon, CircleIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import {
  HeroTitle,
  Lede,
  PageHero,
  Prose,
  PullLink,
  Row,
  RowLabel,
  Rows,
  RowText,
  Section,
  SplitBody,
  SplitHead,
  SplitNote,
  TrialAction,
  TrialBlock,
} from "@/components/section";
import { Artefact, CheckedBy, Paper, PaperHead, PaperLabel, PenTick } from "@/components/document";
import {
  founder,
  homeOf,
  type Locale,
  localized,
  priceRule,
  type WorkPage as WorkPageEntry,
  type WorkPageCopy,
  workListId,
  workTrialSubject,
} from "@/content";
import { cn } from "@/lib/utils";

/*
 * One kind of work, in either language: what the client sends, what the
 * agent does in order, what is checked, where it stops for a person, an
 * example hand-back, the price rule and the trial. The six work pages share
 * this markup, so their words are on the work records in `work.ts` and only
 * the section names, which every work page prints, are here (ADR-0004).
 */
const words = localized({
  lt: {
    back: "Visi darbai",
    send: "Ką atsiunčiate",
    sendNote: "Bandymui užtenka vieno mėnesio dokumentų. Agentas dirba toje sistemoje, kurią jau naudojate, ir nieko naujo diegti nereikia.",
    steps: "Ką daro agentas",
    stepsNote: "Agentas kaskart atlieka tuos pačius žingsnius ta pačia tvarka.",
    checks: "Ką patikrinu",
    checksNote: `Kiekvieną rezultatą, prieš grąžindamas jums, patikrinu aš, ${founder}, ir už jį atsakau.`,
    stops: "Kada darbas sustoja ir laukia žmogaus",
    stopsNote: "Tokiais atvejais agentas nespėlioja, o klausia jūsų, ir kol neatsakysite, darbas toliau nejuda.",
    signatory: "Kas pasirašo",
    example: "Ką jums grąžinu",
    exampleNote: "Grąžindamas darbą nurodau, kas atlikta, kas patikrinta ir kas laukia jūsų sprendimo.",
    done: "Atlikta",
    waiting: "Laukia jūsų sprendimo",
    checkedBy: "Patikrino",
    price: "Kaina",
    closing: "Išbandykite su savo dokumentais",
    closingNote: "Laiško juodraštis jau parengtas: parašykite, maždaug kiek dokumentų susidaro per mėnesį ir kokią sistemą naudojate.",
  },
  en: {
    back: "All the work we take on",
    send: "What you send",
    sendNote: "One month’s documents are enough for the trial. The agent works in the system you already use, and there is nothing new to install.",
    steps: "What the agent does",
    stepsNote: "The agent follows the same steps in the same order every time.",
    checks: "What I check",
    checksNote: `I, ${founder}, check every result before it goes back to you, and I answer for it.`,
    stops: "Where it stops for a person",
    stopsNote: "In these cases the agent asks you instead of guessing, and the work waits for your answer.",
    signatory: "Who signs",
    example: "What comes back",
    exampleNote: "When I hand the work back, I list what was done, what was checked and what waits for your decision.",
    done: "Done",
    waiting: "Waiting for your decision",
    checkedBy: "Checked by",
    price: "The price",
    closing: "Try it on your own documents",
    closingNote: "The email is already drafted: add roughly how many documents you handle a month and which system you use.",
  },
});

/* A plain list on hairlines, one short item a line. */
function Lines({ items, marker }: { items: string[]; marker?: ReactNode }) {
  return (
    <Rows>
      {items.map((item) => (
        <li
          className={cn(
            "max-w-(--measure) py-4 text-body text-prose",
            marker && "flex gap-3",
          )}
          key={item}
        >
          {marker}
          <span>{item}</span>
        </li>
      ))}
    </Rows>
  );
}

const checkMark = <PenTick className="mt-0.5" />;

/* One list in the hand-back: what was done, ticked, or what waits for the
 * client, open. */
function HandBackList({ items, marker }: { items: string[]; marker: ReactNode }) {
  return (
    <ul className="mt-2 flex flex-col">
      {items.map((item) => (
        <li className="flex gap-2.5 border-b border-hairline py-2 text-small last:border-b-0" key={item}>
          {marker}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* The made-up hand-back, set as a document and labelled as an example in
 * the page's language. */
function HandBack({ locale, example }: { locale: Locale; example: WorkPageCopy["example"] }) {
  const labels = words[locale];
  return (
    <Artefact caption={labels.example} className="max-w-xl" locale={locale}>
      <Paper className="flex flex-col gap-5">
        <PaperHead title={example.title} />
        <div>
          <PaperLabel>{labels.done}</PaperLabel>
          <HandBackList items={example.done} marker={<PenTick />} />
        </div>
        <div>
          <PaperLabel>{labels.waiting}</PaperLabel>
          <HandBackList
            items={example.waiting}
            marker={<CircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />}
          />
        </div>
        <CheckedBy label={labels.checkedBy} name={founder} />
      </Paper>
    </Artefact>
  );
}

export function WorkPage({ entry, locale }: { entry: WorkPageEntry; locale: Locale }) {
  const labels = words[locale];
  const copy = entry.copy[locale];
  const subject = workTrialSubject(locale, entry.work);
  return (
    <PageShell page={entry.record[locale]}>
      <PageHero aria-labelledby="work-title">
        <PullLink
          className="inline-flex items-center gap-1.5 self-start"
          href={`${homeOf(locale).path}#${workListId}`}
        >
          <ArrowLeftIcon aria-hidden className="size-4" />
          {labels.back}
        </PullLink>
        <HeroTitle id="work-title">{copy.heading}</HeroTitle>
        <Lede>{copy.lede}</Lede>
        <TrialAction locale={locale} subject={subject} />
      </PageHero>

      <Section aria-labelledby="send-title">
        <SplitHead title={labels.send} titleId="send-title">
          <SplitNote>{labels.sendNote}</SplitNote>
        </SplitHead>
        <SplitBody>
          <Lines items={copy.send} />
        </SplitBody>
      </Section>

      <Section aria-labelledby="steps-title">
        <SplitHead title={labels.steps} titleId="steps-title">
          <SplitNote>{labels.stepsNote}</SplitNote>
        </SplitHead>
        <SplitBody>
          <Rows sequence>
            {copy.steps.map((step) => (
              <li key={step.title}>
                <Row>
                  <RowLabel>{step.title}</RowLabel>
                  <RowText>{step.body}</RowText>
                </Row>
              </li>
            ))}
          </Rows>
        </SplitBody>
      </Section>

      <Section aria-labelledby="checks-title">
        <SplitHead title={labels.checks} titleId="checks-title">
          <SplitNote>{labels.checksNote}</SplitNote>
        </SplitHead>
        <SplitBody>
          <Lines items={copy.checks} marker={checkMark} />
        </SplitBody>
      </Section>

      <Section aria-labelledby="stops-title">
        <SplitHead title={labels.stops} titleId="stops-title">
          <SplitNote>{labels.stopsNote}</SplitNote>
        </SplitHead>
        <SplitBody>
          <Lines items={copy.stops} />
          {copy.signatory ? (
            <div className="mt-6 max-w-(--measure) border-l-2 border-ink pl-5">
              <p className="text-body font-semibold text-foreground">{labels.signatory}</p>
              <p className="mt-1.5 text-body leading-relaxed text-prose">{copy.signatory}</p>
            </div>
          ) : null}
        </SplitBody>
      </Section>

      <Section aria-labelledby="example-title">
        <SplitHead title={labels.example} titleId="example-title">
          <SplitNote>{labels.exampleNote}</SplitNote>
        </SplitHead>
        <SplitBody>
          <HandBack example={copy.example} locale={locale} />
        </SplitBody>
      </Section>

      <Section aria-labelledby="price-title">
        <SplitHead title={labels.price} titleId="price-title" />
        <SplitBody>
          <Prose>{priceRule[locale]}</Prose>
        </SplitBody>
      </Section>

      <TrialBlock heading={labels.closing} locale={locale} subject={subject}>
        {labels.closingNote}
      </TrialBlock>
    </PageShell>
  );
}
