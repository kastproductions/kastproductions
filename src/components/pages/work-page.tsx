import { ArrowLeftIcon, CheckIcon, CircleIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import {
  Band,
  HeadNote,
  HeroFrame,
  HeroTitle,
  Lede,
  Prose,
  PullLink,
  Row,
  RowLabel,
  Rows,
  RowText,
  TrialAction,
  TrialBand,
  Unit,
  UnitBody,
  UnitHead,
} from "@/components/section";
import { Badge } from "@/components/ui/badge";
import {
  chrome,
  founder,
  homeOf,
  type Locale,
  localized,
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
    stepsNote: "Tie patys žingsniai, ta pačia tvarka, kiekvieną kartą.",
    checks: "Ką patikrinu",
    checksNote: `Kiekvieną rezultatą patikrinu aš, ${founder}, prieš jam grįžtant pas jus, ir už jį atsakau.`,
    stops: "Kur darbas sustoja ir laukia žmogaus",
    stopsNote: "Tokiais atvejais agentas neatspėja: klausimas tenka jums, ir be jūsų atsakymo darbas toliau nejuda.",
    signatory: "Kas pasirašo",
    example: "Ką gaunate atgal",
    exampleNote: "Taip atrodo perdavimas: kas atlikta, kas patikrinta ir kas laukia jūsų sprendimo.",
    done: "Atlikta",
    waiting: "Laukia jūsų sprendimo",
    checkedBy: "Patikrino",
    price: "Kaina",
    priceRule:
      "Fiksuota mėnesio kaina nustatoma po bandymo, pagal tikrą darbų apimtį, ir visada mažesnė nei šios pozicijos kaštai jums. Be atrankos, apmokymo ir atostogų pavadavimo.",
    closing: "Išbandykite su savo dokumentais",
    closingNote: "Laiško juodraštis jau paruoštas: parašykite, kiek maždaug dokumentų susidaro per mėnesį ir kokią sistemą naudojate.",
  },
  en: {
    back: "All the work we take on",
    send: "What you send",
    sendNote: "One month’s documents are enough for the trial. The agent works in the system you already use, and there is nothing new to install.",
    steps: "What the agent does",
    stepsNote: "The same steps, in the same order, every time.",
    checks: "What I check",
    checksNote: `I, ${founder}, check every result before it goes back to you, and I answer for it.`,
    stops: "Where it stops for a person",
    stopsNote: "In these cases the agent does not guess: the question comes to you, and the work waits for your answer.",
    signatory: "Who signs",
    example: "What comes back",
    exampleNote: "This is what a hand-back looks like: what was done, what was checked, and what waits for your decision.",
    done: "Done",
    waiting: "Waiting for your decision",
    checkedBy: "Checked by",
    price: "The price",
    priceRule:
      "One fixed monthly fee, set after the trial from the real volume, and always lower than what the role costs you. No recruiting, training or holiday cover.",
    closing: "Try it on your own documents",
    closingNote: "The mail is drafted for you: say roughly how many documents it takes a month and which system you use.",
  },
});

/* A plain list on hairlines, one short item a line. */
function Lines({ items, marker }: { items: string[]; marker?: ReactNode }) {
  return (
    <Rows>
      {items.map((item) => (
        <li
          className={cn(
            "max-w-(--measure) py-4 text-body leading-relaxed text-prose first:pt-0",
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

const checkMark = <CheckIcon aria-hidden className="mt-1.5 size-4 shrink-0 text-signal-foreground" />;

/* One list in the hand-back: what was done, ticked, or what waits for the
 * client, open. */
function HandBackList({ items, marker }: { items: string[]; marker: ReactNode }) {
  return (
    <ul className="mt-3 flex flex-col gap-2.5">
      {items.map((item) => (
        <li className="flex gap-2.5 text-note leading-snug text-prose" key={item}>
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
    <div
      className="max-w-xl rounded-lg border border-border bg-card p-5 text-card-foreground shadow-xs sm:p-7"
      data-example
    >
      <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
        <h3 className="font-heading text-title font-medium">{example.title}</h3>
        <Badge variant="signal">{chrome[locale].example}</Badge>
      </div>
      <p className="meta mt-5 text-muted-foreground">{labels.done}</p>
      <HandBackList
        items={example.done}
        marker={<CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-signal-foreground" />}
      />
      <p className="meta mt-6 text-muted-foreground">{labels.waiting}</p>
      <HandBackList
        items={example.waiting}
        marker={<CircleIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-faint" />}
      />
      <p className="mt-6 flex items-center gap-2 border-t border-hairline pt-4 text-note text-prose">
        <CheckIcon aria-hidden className="size-4 shrink-0 text-signal-foreground" />
        <span>
          {labels.checkedBy}: <strong className="font-semibold text-foreground">{founder}</strong>
        </span>
      </p>
    </div>
  );
}

export function WorkPage({ entry, locale }: { entry: WorkPageEntry; locale: Locale }) {
  const labels = words[locale];
  const copy = entry.copy[locale];
  const subject = workTrialSubject(locale, entry.work);
  return (
    <PageShell page={entry.record[locale]}>
      <Band flush aria-labelledby="work-title">
        <HeroFrame>
          <PullLink
            className="inline-flex items-center gap-1.5 self-start"
            href={`${homeOf(locale).path}#${workListId}`}
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {labels.back}
          </PullLink>
          <HeroTitle id="work-title">{copy.heading}</HeroTitle>
          <Lede wide>{copy.lede}</Lede>
          <TrialAction locale={locale} subject={subject} />
        </HeroFrame>
      </Band>

      <Band aria-labelledby="send-title">
        <Unit>
          <UnitHead title={labels.send} titleId="send-title">
            <HeadNote>{labels.sendNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <Lines items={copy.send} />
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="steps-title">
        <Unit>
          <UnitHead title={labels.steps} titleId="steps-title">
            <HeadNote>{labels.stepsNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <Rows sequence>
              {copy.steps.map((step) => (
                <li className="first:*:pt-0" key={step.title}>
                  <Row>
                    <RowLabel>{step.title}</RowLabel>
                    <RowText>{step.body}</RowText>
                  </Row>
                </li>
              ))}
            </Rows>
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="checks-title">
        <Unit>
          <UnitHead title={labels.checks} titleId="checks-title">
            <HeadNote>{labels.checksNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <Lines items={copy.checks} marker={checkMark} />
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="stops-title">
        <Unit>
          <UnitHead title={labels.stops} titleId="stops-title">
            <HeadNote>{labels.stopsNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <Lines items={copy.stops} />
            {copy.signatory ? (
              <div className="mt-6 max-w-(--measure) rounded-lg bg-secondary p-5">
                <p className="text-body font-semibold text-foreground">{labels.signatory}</p>
                <p className="mt-1.5 text-body leading-relaxed text-prose">{copy.signatory}</p>
              </div>
            ) : null}
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="example-title">
        <Unit>
          <UnitHead title={labels.example} titleId="example-title">
            <HeadNote>{labels.exampleNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <HandBack example={copy.example} locale={locale} />
          </UnitBody>
        </Unit>
      </Band>

      <Band aria-labelledby="price-title">
        <Unit>
          <UnitHead title={labels.price} titleId="price-title" />
          <UnitBody>
            <Prose>{labels.priceRule}</Prose>
          </UnitBody>
        </Unit>
      </Band>

      <TrialBand heading={labels.closing} locale={locale} subject={subject}>
        {labels.closingNote}
      </TrialBand>
    </PageShell>
  );
}
