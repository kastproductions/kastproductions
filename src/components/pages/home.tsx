import { ArrowDownIcon } from "lucide-react";
import { ShelfBinder } from "@/components/binder";
import { CheckTick } from "@/components/document";
import { WorkLog } from "@/components/hero-work-log";
import { PageShell } from "@/components/page-shell";
import {
  HeroTitle,
  Lede,
  Note,
  PullLink,
  Section,
  SectionTitle,
  Signatures,
  SplitBody,
  SplitHead,
  SplitNote,
  Statement,
  TrialAction,
  TrialBlock,
} from "@/components/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  aboutPage,
  clients,
  founder,
  home,
  homePage,
  type Locale,
  priceRule,
  privacyPage,
  references,
  type Sector,
  workListId,
  workPageList,
} from "@/content";
import { cn } from "@/lib/utils";

/*
 * The home page, in either language (ADR-0013). It makes the outreach
 * email's promise believable in the order a buyer doubts it, and each
 * section takes its own form: the hero and its one action; the work as the
 * shelf of six binders; the fit test as a form's four tick boxes; the trial
 * and the month as a timeline; who checks and who signs as a day's work log
 * beside the foot of a document; the data line as one statement; the price
 * as a ledger table; who is behind it; the questions; and the trial on the
 * shelf's grey. Every word is `home` in the content module;
 * `tests/home.test.ts` holds the order by the sections' ids.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const words = home[locale];
  return (
    <PageShell page={homePage[locale]} questions={words.questions.items}>
      <Hero locale={locale} />
      <Shelf locale={locale} />
      <FitSection locale={locale} />
      <HowSection locale={locale} />
      <ChecksSection locale={locale} />
      <DataSection locale={locale} />
      <PriceSection locale={locale} />
      <FounderSection locale={locale} />
      <QuestionsSection locale={locale} />
      <TrialBlock heading={words.closing.heading} locale={locale}>
        {words.closing.body}
      </TrialBlock>
    </PageShell>
  );
}

/* The first screen: the heading in the wide cut on the left, the lede and
 * the trial with the way down to how it works on the right, kept short so
 * the shelf stands in the first view under them. */
function Hero({ locale }: { locale: Locale }) {
  const words = home[locale].hero;
  return (
    <Section
      aria-labelledby="hero-title"
      className="pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(2.5rem,4vw,3.5rem)]"
      id="hero"
      inner="gap-y-8 items-start"
      rule={false}
    >
      <HeroTitle className="md:col-span-12 lg:col-span-7" id="hero-title">
        {words.heading}
      </HeroTitle>
      <div className="flex flex-col gap-7 md:col-span-10 lg:col-span-5 lg:col-start-8 lg:pt-2">
        <Lede>{words.lede}</Lede>
        <TrialAction locale={locale}>
          <PullLink className="inline-flex min-h-11 items-center gap-2 text-body" href="#how">
            {words.how}
            <ArrowDownIcon aria-hidden="true" className="size-4" />
          </PullLink>
        </TrialAction>
      </div>
    </Section>
  );
}

/* The fit test, as the four tick boxes of a form: a piece of work is taken
 * only when every box is ticked, so each stands ticked in ballpoint. */
function FitSection({ locale }: { locale: Locale }) {
  const words = home[locale].work;
  return (
    <Section aria-labelledby="fit-title" id="fit" inner="gap-y-10">
      <div className="flex flex-col gap-4 md:col-span-12 lg:col-span-4">
        <SectionTitle id="fit-title">{words.heading}</SectionTitle>
        <SplitNote>{words.fit}</SplitNote>
      </div>
      <ul className="grid gap-x-(--gutter) gap-y-7 sm:grid-cols-2 md:col-span-12 lg:col-span-8 lg:col-start-5 lg:pt-2">
        {words.conditions.map((condition) => (
          <li className="flex items-start gap-4" key={condition}>
            <span aria-hidden="true" className="mt-0.5 grid size-8 shrink-0 place-items-center border-2 border-ink">
              <CheckTick className="size-6" />
            </span>
            <p className="max-w-[30ch] text-title font-medium text-pretty">{condition}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* A function's sectors as one line: "Gamyba, logistika ir transportas". */
function sectorLine(list: Sector[], locale: Locale): string {
  const names = list.map((sector) => sector[locale]);
  return [names[0], ...names.slice(1).map((name) => name.charAt(0).toLocaleLowerCase(locale) + name.slice(1))].join(
    ", ",
  );
}

/* The six functions as six binders on a shelf, each the link to its page,
 * with the sectors where its work repeats on the shelf-edge label under
 * it. Beside the binders, the section's heading and the offer to check work
 * that is not on the shelf against the four conditions that follow. The
 * binders coming down onto the shelf are the page's one entrance. */
function Shelf({ locale }: { locale: Locale }) {
  const words = home[locale].work;
  return (
    <section aria-labelledby="work-title" className="bg-shelf pt-[clamp(2.5rem,5vw,4rem)] pb-[clamp(2rem,4vw,3rem)]" id={workListId}>
      <div className="wrap grid-page gap-y-10">
        <div className="flex flex-col gap-5 md:col-span-12 lg:order-last lg:col-span-3 lg:col-start-10 lg:pt-6">
          <SectionTitle id="work-title">{words.main}</SectionTitle>
          <p className="max-w-[40ch] text-body text-ink">{words.missing}</p>
        </div>
        <ul
          className="flex flex-col gap-3 md:col-span-12 md:flex-row md:gap-0 lg:col-span-9"
          data-entrance
        >
          {workPageList.map(({ workFunction, record }, index) => (
            <ShelfBinder
              binder={workFunction.binder}
              caption={sectorLine(workFunction.sectors, locale)}
              href={record[locale].path}
              key={record.en.path}
              order={index}
            >
              {workFunction.name[locale]}
            </ShelfBinder>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Archivo sets its en dash short and tight against the figures, so
 * "1–14 dienos" reads as a hyphen; the dash gets a little air of its own. */
function withAiredDash(text: string) {
  return text.split("–").flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <span className="mx-[0.12em]" key={index}>
            –
          </span>,
          part,
        ],
  );
}

/* The trial, then the month, as a timeline across the twelve columns: one
 * ink line, a tick down from it at each stop. On a phone it runs down the
 * left edge instead. */
function HowSection({ locale }: { locale: Locale }) {
  const words = home[locale].how;
  return (
    <Section aria-labelledby="how-title" id="how" inner="gap-y-12">
      <div className="flex flex-col gap-5 md:col-span-10 lg:col-span-7">
        <SectionTitle id="how-title">{words.heading}</SectionTitle>
        <Lede>{words.note}</Lede>
      </div>
      <ol className="grid border-rule max-md:ml-1.5 max-md:gap-y-10 max-md:border-l md:grid-cols-4 md:gap-x-(--gutter) md:border-t">
        {words.steps.map((step) => (
          <li
            className="relative flex flex-col gap-3 before:absolute before:bg-ink max-md:pl-7 max-md:before:top-3 max-md:before:left-0 max-md:before:h-px max-md:before:w-4 md:pt-8 md:before:top-0 md:before:left-0 md:before:h-5 md:before:w-px"
            key={step.label}
          >
            <span className="text-note font-medium text-faint">{withAiredDash(step.when)}</span>
            <h3 className="text-title">{step.label}</h3>
            <p className="max-w-[34ch] text-body text-prose">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* Who prepares, who checks, who signs: a day's work log beside the
 * heading, the agent's lines in print and the checker's ticks in
 * ballpoint, then the foot of a document, three signature lines in a row. */
function ChecksSection({ locale }: { locale: Locale }) {
  const words = home[locale].checks;
  return (
    <Section aria-labelledby="checks-title" id="checks" inner="gap-y-14 items-start">
      <div className="flex flex-col gap-6 md:col-span-12 lg:col-span-5">
        <SectionTitle id="checks-title">{words.heading}</SectionTitle>
        <Statement>{words.note}</Statement>
      </div>
      <WorkLog className="md:col-span-12 lg:col-span-7" locale={locale} />
      <Signatures entries={words.roles} />
      <p className="text-body text-ink">{words.outside}</p>
    </Section>
  );
}

/* Where the documents are processed: one full-width statement under a
 * small heading, and the way to the privacy page. */
function DataSection({ locale }: { locale: Locale }) {
  const words = home[locale].data;
  return (
    <Section aria-labelledby="data-title" id="data" inner="gap-y-6">
      <h2 className="font-heading text-title" id="data-title">
        {words.heading}
      </h2>
      <Statement className="max-w-[52ch] lg:col-span-11">{words.body}</Statement>
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 pt-2">
        <p className="text-body text-ink">{words.training}</p>
        <PullLink className="text-body" href={privacyPage[locale].path}>
          {words.privacy}
        </PullLink>
      </div>
    </Section>
  );
}

/* The price rule, then a ledger table: what a hire costs against the
 * finished work, closed by a double rule and a total in words. No number. */
function PriceSection({ locale }: { locale: Locale }) {
  const words = home[locale].price;
  const columns = [words.hire, words.fee];
  const head = "w-1/2 pb-3 text-left align-bottom text-title font-semibold";
  const body = "w-1/2 border-b border-rule py-3.5 align-top text-body";
  return (
    <Section aria-labelledby="price-title" id="price" inner="gap-y-12">
      <SectionTitle className="md:col-span-6 lg:col-span-5" id="price-title">
        {words.heading}
      </SectionTitle>
      <p className="max-w-[48ch] text-lede text-ink md:col-span-6 md:col-start-7">{priceRule[locale]}</p>
      <div className="min-w-0">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-rule">
              {columns.map((column, index) => (
                <th
                  className={cn(head, index === 1 ? "border-l border-rule pl-4 md:pl-6" : "pr-4")}
                  key={column.title}
                  scope="col"
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {words.rows.map((row) => (
              <tr key={row.hire}>
                <td className={cn(body, "pr-4 text-prose")}>{row.hire}</td>
                <td className={cn(body, "border-l border-rule pl-4 text-ink md:pl-6")}>{row.fee}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-[3px] border-double border-rule">
              <td className="pt-4 pr-4 align-top text-title font-semibold">{words.hire.total}</td>
              <td className="border-l border-rule pt-4 pl-4 align-top text-title font-semibold md:pl-6">
                {words.fee.total}
              </td>
            </tr>
          </tfoot>
        </table>
        <Note>{words.note}</Note>
      </div>
    </Section>
  );
}

/* Who we are, in the company's words at statement size, and the founder by
 * name and role; the companies from his software career as a run-in list;
 * one reference as a pull quote, headed so nobody reads it as a client of
 * this offer. */
function FounderSection({ locale }: { locale: Locale }) {
  const words = home[locale].founder;
  const reference = references.find((entry) => entry.name === "Orla Lewis") ?? references[0];
  return (
    <Section aria-labelledby="founder-title" id="founder" inner="gap-y-12">
      <SplitHead title={words.heading} titleId="founder-title" />
      <SplitBody>
        <Statement>{words.bio}</Statement>
        <p className="mt-6 text-body">
          <b className="font-semibold">{founder}</b>
          <span className="text-faint">, {words.role}</span>
        </p>
        <PullLink className="mt-3 inline-block text-body" href={aboutPage[locale].path}>
          {words.about}
        </PullLink>

        <h3 className="mt-14 border-t border-rule pt-5 text-body font-normal text-faint">{words.clients}</h3>
        <ul className="mt-4 text-lede text-ink">
          {clients.map((client, index) => (
            <li className="inline" key={client.name}>
              {client.name}
              {index < clients.length - 1 ? (
                <span aria-hidden="true" className="px-2 text-faint">
                  /
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        <figure className="mt-14 border-t border-rule pt-8">
          <blockquote lang="en">
            <p className="max-w-[46ch] text-statement text-pretty">&ldquo;{reference.quote}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            <img
              alt={`${reference.name}, ${reference.position}`}
              className="size-14 object-cover"
              decoding="async"
              height={176}
              loading="lazy"
              src={reference.portrait}
              width={176}
            />
            <span className="flex flex-col text-body leading-snug">
              <b className="font-semibold">{reference.name}</b>
              <span className="text-faint">{reference.position}</span>
            </span>
          </figcaption>
        </figure>
        <Note>{words.referenceNote}</Note>
      </SplitBody>
    </Section>
  );
}

/* The questions a buyer asks on a first call. Every answer is in the HTML,
 * hidden until opened or found by the browser's find-in-page, and the same
 * list goes to the page's FAQ node. */
function QuestionsSection({ locale }: { locale: Locale }) {
  const words = home[locale].questions;
  return (
    <Section aria-labelledby="questions-title" id="questions">
      <SplitHead title={words.heading} titleId="questions-title">
        <SplitNote>{words.note}</SplitNote>
      </SplitHead>
      <SplitBody>
        <Accordion hiddenUntilFound multiple>
          {words.items.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                <p>{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SplitBody>
    </Section>
  );
}
