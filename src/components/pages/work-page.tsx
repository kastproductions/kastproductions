import { ArrowLeftIcon } from "lucide-react";
import { BinderBand } from "@/components/binder";
import { PageShell } from "@/components/page-shell";
import { Paper, PaperHead, CheckTick } from "@/components/document";
import {
  HeroTitle,
  Lede,
  PageHero,
  PullLink,
  Section,
  SectionTitle,
  Signatures,
  Statement,
  TrialAction,
  TrialBlock,
} from "@/components/section";
import { WorkDocumentArtefact } from "@/components/work-document";
import {
  founder,
  home,
  homeOf,
  type Locale,
  localized,
  priceRule,
  type WorkPage as WorkPageEntry,
  workListId,
  workTrialSubject,
} from "@/content";
import { cn } from "@/lib/utils";

/*
 * One function, in either language (ADR-0012, ADR-0013). The page opens on
 * the function's binder, lying flat in its colour across the top, as the
 * reader pulled it off the home page's shelf. The first screen holds the
 * heading, the lede and the trial beside a made-up document of that work. Then each section takes its own form: what the
 * client sends as a list of enclosures with the forms they come in; the
 * agent's steps as a ruled, numbered sequence; what is checked as the
 * checker's list on a sheet; where the work stops for a person, and who
 * prepares, checks and signs, as the foot of a document; the price rule as
 * one statement; and the trial on the closing block.
 *
 * The six function pages share this markup, so their words are on the
 * function records in `work.ts` and their documents in `work-documents.ts`; only the
 * section names, which every work page prints, are here (ADR-0004).
 */
const words = localized({
  lt: {
    back: "Visi darbai",
    send: "Ką atsiunčiate",
    sendNote: "Bandymui užtenka vieno mėnesio dokumentų ar užklausų. Agentas dirba toje sistemoje, kurią jau naudojate, ir nieko naujo diegti nereikia.",
    format: "Forma",
    steps: "Ką daro agentas",
    stepsNote: "Agentas kaskart atlieka tuos pačius žingsnius ta pačia tvarka.",
    checks: "Ką patikrinu",
    checksNote: `Kiekvieną rezultatą, prieš grąžindamas jums, patikrinu aš, ${founder}, ir už jį atsakau.`,
    checklist: "Tikrinimo lapas",
    checker: "Tikrina",
    stops: "Kada darbas sustoja ir laukia žmogaus",
    stopsNote: "Tokiais atvejais agentas nespėlioja, o klausia jūsų, ir kol neatsakysite, darbas toliau nejuda.",
    price: "Kaina",
    closing: "Išbandykite su savo dokumentais",
    closingNote: "Laiško juodraštis jau parengtas: parašykite, maždaug kiek dokumentų ar užklausų susidaro per mėnesį ir kokią sistemą naudojate.",
  },
  en: {
    back: "All the work we take on",
    send: "What you send",
    sendNote: "One month’s documents or requests are enough for the trial. The agent works in the system you already use, and there is nothing new to install.",
    format: "Form",
    steps: "What the agent does",
    stepsNote: "The agent follows the same steps in the same order every time.",
    checks: "What I check",
    checksNote: `I, ${founder}, check every result before it goes back to you, and I answer for it.`,
    checklist: "Checklist",
    checker: "Checked by",
    stops: "Where it stops for a person",
    stopsNote: "In these cases the agent asks you instead of guessing, and the work waits for your answer.",
    price: "The price",
    closing: "Try it on your own documents",
    closingNote: "The email is already drafted: add roughly how many documents or requests you handle a month and which system you use.",
  },
});

export function WorkPage({ entry, locale }: { entry: WorkPageEntry; locale: Locale }) {
  const labels = words[locale];
  const copy = entry.copy[locale];
  const subject = workTrialSubject(locale, entry.workFunction);
  /* Who prepares and who checks are the same on every page, so they are
   * the home page's words; who signs or decides is this function's own. */
  const [prepares, checks] = home[locale].checks.roles;
  const signatures = [prepares, checks, copy.signatory];
  return (
    <PageShell page={entry.record[locale]}>
      <BinderBand binder={entry.workFunction.binder}>{entry.workFunction.name[locale]}</BinderBand>
      <PageHero aria-labelledby="work-title" aside={<WorkDocumentArtefact document={copy.document} locale={locale} />}>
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

      {/* What the client sends: a list of enclosures across the page, the
       * form each comes in set as a plain tag on its left. */}
      <Section aria-labelledby="send-title" id="send" inner="gap-y-10">
        <SectionTitle className="md:col-span-6" id="send-title">
          {labels.send}
        </SectionTitle>
        <p className="max-w-[46ch] text-body text-ink md:col-span-6 md:pt-3">{labels.sendNote}</p>
        <ul className="border-t border-rule md:col-span-12">
          {copy.send.map((line) => (
            <li
              className="grid gap-x-(--gutter) gap-y-1 border-b border-rule py-4 md:grid-cols-12 md:items-baseline"
              key={line.item}
            >
              <span className="text-note text-faint md:col-span-3">
                <span className="sr-only">{labels.format}: </span>
                {line.format}
              </span>
              <span className="max-w-[56ch] text-lede text-ink md:col-span-9">{line.item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* The steps: a real sequence, so numbered, under ink rules: five in
       * one row, six in two rows of three, so no row ends on a gap. */}
      <Section aria-labelledby="steps-title" id="steps" inner="gap-y-12">
        <div className="flex flex-col gap-5 md:col-span-10 lg:col-span-7">
          <SectionTitle id="steps-title">{labels.steps}</SectionTitle>
          <Lede>{labels.stepsNote}</Lede>
        </div>
        <ol
          className={cn(
            "grid gap-x-(--gutter) gap-y-10 md:col-span-12",
            copy.steps.length % 3 === 0 ? "md:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-5",
          )}
        >
          {copy.steps.map((step, index) => (
            <li className="flex flex-col gap-3 border-t border-rule pt-5" key={step.title}>
              <span aria-hidden="true" className="font-heading text-headline tabular-nums">
                {index + 1}
              </span>
              <h3 className="text-title">{step.title}</h3>
              <p className="max-w-[38ch] text-body text-prose">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* What is checked: the checker's own list on a sheet, a tick beside
       * each line. */}
      <Section aria-labelledby="checks-title" id="checks" inner="gap-y-10 items-start">
        <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-5">
          <SectionTitle id="checks-title">{labels.checks}</SectionTitle>
          <Statement>{labels.checksNote}</Statement>
        </div>
        <div className="bg-shelf p-3 sm:p-5 md:col-span-6 lg:col-span-6 lg:col-start-7">
          <Paper className="flex flex-col gap-1">
            <PaperHead meta={`${labels.checker}: ${founder}`} title={labels.checklist} />
            <ul>
              {copy.checks.map((item) => (
                <li className="flex gap-3 border-b border-hairline py-3 text-body last:border-b-0" key={item}>
                  <CheckTick className="mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Paper>
        </div>
      </Section>

      {/* Where it stops: the cases on rules beside the heading, then who
       * prepares, who checks and who signs, as the foot of a document. */}
      <Section aria-labelledby="stops-title" id="stops" inner="gap-y-14">
        <SectionTitle className="md:col-span-6 lg:col-span-5" id="stops-title">
          {labels.stops}
        </SectionTitle>
        <div className="flex flex-col gap-6 md:col-span-6 md:pt-3 lg:col-start-7">
          <Lede>{labels.stopsNote}</Lede>
          <ul className="border-t border-rule">
            {copy.stops.map((stop) => (
              <li className="border-b border-rule py-3.5 text-body text-ink" key={stop}>
                {stop}
              </li>
            ))}
          </ul>
        </div>
        <Signatures className="md:col-span-12" entries={signatures} />
      </Section>

      <Section aria-labelledby="price-title" id="price" inner="gap-y-6">
        <h2 className="font-heading text-title" id="price-title">
          {labels.price}
        </h2>
        <Statement className="max-w-[52ch] lg:col-span-11">{priceRule[locale]}</Statement>
      </Section>

      <TrialBlock heading={labels.closing} locale={locale} subject={subject}>
        {labels.closingNote}
      </TrialBlock>
    </PageShell>
  );
}
