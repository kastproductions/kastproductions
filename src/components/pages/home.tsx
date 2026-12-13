import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { PenTick } from "@/components/document";
import { HeroInvoice } from "@/components/hero-invoice";
import { PageShell } from "@/components/page-shell";
import {
  HeroTitle,
  Lede,
  Note,
  PageHero,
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
  type Work,
  work,
  workListId,
  workPageOf,
} from "@/content";
import { cn } from "@/lib/utils";

/*
 * The home page, in either language (ADR-0011, spec "Home page
 * composition"). It makes the outreach email's promise believable in the
 * order a finance lead doubts it, and each section takes its own form: the
 * hero with the invoice artefact; the fit test as four ruled cells; the
 * work as an index; the trial and the month as a timeline; who checks and
 * who signs as the foot of a document; the data line as one statement; the
 * price as a ledger table; who is behind it; the questions; and the one
 * colour block, the trial. Every word is `home` in the content module;
 * `tests/home.test.ts` holds the order by the sections' ids.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const words = home[locale];
  return (
    <PageShell page={homePage[locale]} questions={words.questions.items}>
      <Hero locale={locale} />
      <FitSection locale={locale} />
      <WorkIndex locale={locale} />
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

/* The first screen: the heading flush left at display size, the lede, the
 * trial and the way down to how it works; the invoice artefact in the
 * right columns (after the action on a phone). */
function Hero({ locale }: { locale: Locale }) {
  const words = home[locale].hero;
  return (
    <PageHero aria-labelledby="hero-title" aside={<HeroInvoice locale={locale} />} id="hero">
      <HeroTitle id="hero-title">{words.heading}</HeroTitle>
      <Lede>{words.lede}</Lede>
      <TrialAction className="mt-2" locale={locale}>
        <PullLink className="inline-flex min-h-11 items-center gap-2 text-body" href="#how">
          {words.how}
          <ArrowDownIcon aria-hidden="true" className="size-4" />
        </PullLink>
      </TrialAction>
    </PageHero>
  );
}

/* The fit test: its label in columns 1–3, then the four conditions across
 * columns 4–12 between vertical rules, each under a red tick. */
function FitSection({ locale }: { locale: Locale }) {
  const words = home[locale].work;
  return (
    <Section aria-labelledby="fit-title" id="fit" inner="gap-y-10">
      <div className="flex flex-col gap-5 md:col-span-12 lg:col-span-3">
        <SectionTitle id="fit-title">{words.heading}</SectionTitle>
        <SplitNote>{words.fit}</SplitNote>
      </div>
      <ul className="grid border-rule max-md:border-t md:grid-cols-2 md:col-span-12 lg:col-span-9 lg:col-start-4 lg:grid-cols-4">
        {words.conditions.map((condition) => (
          <li
            className="flex flex-col gap-5 border-rule py-6 max-md:border-b md:border-l md:px-6 md:py-1 max-lg:md:pb-8"
            key={condition}
          >
            <PenTick className="size-7" />
            <p className="font-heading text-title text-pretty">{condition}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* A one-line summary, which the content module writes to follow the name,
 * set as a sentence of its own. */
function sentence(text: string, locale: Locale): string {
  return `${text.charAt(0).toLocaleUpperCase(locale)}${text.slice(1)}.`;
}

/* The page of a kind of work, where it has one. */
function pageOf(item: Work, locale: Locale): string | undefined {
  return workPageOf(item)?.[locale].path;
}

/* The work as a table of contents: each kind with a page is a row and the
 * row is the link; the kinds without a page follow, quieter, in the sans. */
function WorkIndex({ locale }: { locale: Locale }) {
  const words = home[locale].work;
  /* The content module lists the six kinds with a page first (`work.ts`). */
  const main = work.slice(0, 6);
  const also = work.slice(6);
  return (
    <Section aria-labelledby="work-title" id={workListId} inner="gap-y-0">
      <SectionTitle className="pb-10" id="work-title">
        {words.main}
      </SectionTitle>
      <ul className="border-t border-rule">
        {main.map((item) => {
          const path = pageOf(item, locale);
          const inner = (
            <>
              <span className="font-heading text-index transition-colors group-hover:text-pen md:col-span-6">
                {item.name[locale]}
              </span>
              <span className="max-w-[46ch] text-body text-prose md:col-span-5">
                {sentence(item.summary[locale], locale)}
              </span>
              {path ? (
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-6 transition-transform group-hover:translate-x-1 group-hover:text-pen max-md:hidden md:col-span-1 md:justify-self-end"
                  strokeWidth={1.5}
                />
              ) : null}
            </>
          );
          const row = "group grid items-baseline gap-x-(--gutter) gap-y-2 py-6 md:grid-cols-12 md:py-7";
          return (
            <li className="border-b border-rule" key={item.name.en}>
              {path ? (
                <Link className={cn(row, "no-underline")} href={path}>
                  {inner}
                </Link>
              ) : (
                <div className={row}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="grid gap-x-(--gutter) gap-y-6 pt-12 md:grid-cols-12">
        <h3 className="text-body md:col-span-4">{words.also}</h3>
        <div className="md:col-span-8">
          <ul className="border-t border-rule">
            {also.map((item) => (
              <li
                className="grid gap-x-(--gutter) gap-y-1 border-b border-rule py-3.5 md:grid-cols-8"
                key={item.name.en}
              >
                <span className="text-body font-medium md:col-span-3">{item.name[locale]}</span>
                <span className="text-body text-prose md:col-span-5">{sentence(item.summary[locale], locale)}</span>
              </li>
            ))}
          </ul>
          <Note>{words.missing}</Note>
        </div>
      </div>
    </Section>
  );
}

/* Schibsted Grotesk sets its en dash short and tight against the figures,
 * so "1–14 diena" reads as a hyphen; the dash gets a little air of its own. */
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
            <h3 className="font-heading text-title font-normal">{step.label}</h3>
            <p className="max-w-[34ch] text-body text-prose">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* Who prepares, who checks, who signs: the foot of a document, three
 * signature lines in a row. */
function ChecksSection({ locale }: { locale: Locale }) {
  const words = home[locale].checks;
  return (
    <Section aria-labelledby="checks-title" id="checks" inner="gap-y-14">
      <div className="flex flex-col gap-6 md:col-span-11 lg:col-span-8">
        <SectionTitle id="checks-title">{words.heading}</SectionTitle>
        <Statement>{words.note}</Statement>
      </div>
      <Signatures entries={words.roles} />
      <p className="text-body text-ink">{words.outside}</p>
    </Section>
  );
}

/* Where the documents are processed: one full-width statement in the
 * serif under a small heading, and the way to the privacy page. */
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
  const head = "w-1/2 pb-3 text-left align-bottom font-heading text-title font-normal";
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
              <td className="pt-4 pr-4 align-top font-heading text-title">{words.hire.total}</td>
              <td className="border-l border-rule pt-4 pl-4 align-top font-heading text-title md:pl-6">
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

/* Who answers for the work, in his own words at statement size; the
 * companies from his software career as a run-in list; one reference as a
 * pull quote, headed so nobody reads it as a client of this offer. */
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
            <p className="max-w-[40ch] font-heading text-statement text-pretty">&ldquo;{reference.quote}&rdquo;</p>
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
