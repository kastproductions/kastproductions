import { ArrowDownIcon, ArrowUpRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { BackSheet, SentSheet } from "@/components/hand-back";
import { PageShell } from "@/components/page-shell";
import {
  Band,
  HeadNote,
  HeroTitle,
  Lede,
  Note,
  Prose,
  PullLink,
  Row,
  RowLabel,
  Rows,
  RowText,
  TrialBand,
  Unit,
  UnitBody,
  UnitHead,
} from "@/components/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import {
  aboutPage,
  clients,
  founder,
  home,
  homePage,
  type Locale,
  privacyPage,
  references,
  trial,
  trialHref,
  type Work,
  work,
  workPages,
} from "@/content";
import { cn } from "@/lib/utils";

/*
 * The home page, in either language. It makes the outreach email's promise
 * believable in the order a finance lead doubts it (spec, "Home page
 * order"): the hero with what you send and what comes back; the fit test
 * and the work; how the trial and the month run; who checks and who signs;
 * where the data stays; the price rule against the role cost; who is behind
 * it; the questions; and the trial. Every word is `home` in the content
 * module; `tests/home.test.ts` holds the order by the sections' ids.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const words = home[locale];
  return (
    <PageShell page={homePage[locale]} questions={words.questions.items}>
      <Hero locale={locale} />
      <WorkBand locale={locale} />
      <HowBand locale={locale} />
      <ChecksBand locale={locale} />
      <DataBand locale={locale} />
      <PriceBand locale={locale} />
      <FounderBand locale={locale} />
      <QuestionsBand locale={locale} />
      <TrialBand heading={words.closing.heading} locale={locale}>
        {words.closing.body}
      </TrialBand>
    </PageShell>
  );
}

/* The first screen: the offer on one centred axis, the one action and the
 * way down to how it works, then the two documents side by side (stacked on
 * a phone), all inside the first viewport of a laptop. */
function Hero({ locale }: { locale: Locale }) {
  const words = home[locale].hero;
  return (
    <Band
      flush
      aria-labelledby="hero-title"
      className="pt-[clamp(1.5rem,2vw,2rem)] pb-[clamp(3rem,6vw,5rem)]"
      id="hero"
    >
      <div className="wrap flex flex-col items-center text-center">
        <HeroTitle id="hero-title">{words.heading}</HeroTitle>
        <Lede className="mt-4 max-w-[62ch]">{words.lede}</Lede>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 max-sm:w-full max-sm:flex-col">
          <a className={cn(buttonVariants({ size: "lg" }), "max-sm:w-full")} href={trialHref(locale)}>
            {trial[locale].cta}
            <ArrowUpRightIcon data-icon="inline-end" />
          </a>
          <PullLink className="inline-flex min-h-11 items-center gap-1.5" href="#how">
            {words.how}
            <ArrowDownIcon aria-hidden="true" className="size-4" />
          </PullLink>
        </div>
        <p className="mt-3 text-small leading-relaxed text-pretty text-muted-foreground">
          {trial[locale].promise}
        </p>
        <div className="mt-7 grid w-full max-w-[54rem] items-stretch gap-5 md:grid-cols-2 md:gap-6">
          <SentSheet locale={locale} words={words.sent} />
          <BackSheet locale={locale} words={words.back} />
        </div>
      </div>
    </Band>
  );
}

/* A one-line summary, which the content module writes to follow the name,
 * set as a sentence of its own. */
function sentence(text: string, locale: Locale): string {
  return `${text.charAt(0).toLocaleUpperCase(locale)}${text.slice(1)}.`;
}

/* The page of a kind of work, where it has one: the work page record that
 * goes by the same name in this language. Ticket 03's records light the
 * links up with no edit here. */
function pageOf(item: Work, locale: Locale): string | undefined {
  return workPages.find((page) => page[locale].name === item.name[locale])?.[locale].path;
}

function WorkRows({ items, locale }: { items: Work[]; locale: Locale }) {
  return (
    <Rows>
      {items.map((item) => {
        const path = pageOf(item, locale);
        return (
          <li key={item.name.en}>
            <Row>
              <RowLabel>
                {path ? (
                  <Link
                    className="text-signal-foreground decoration-signal/35 hover:decoration-signal"
                    href={path}
                  >
                    {item.name[locale]}
                  </Link>
                ) : (
                  item.name[locale]
                )}
              </RowLabel>
              <RowText>{sentence(item.summary[locale], locale)}</RowText>
            </Row>
          </li>
        );
      })}
    </Rows>
  );
}

/* The fit test beside the list of work: the four conditions a piece of work
 * must meet, then the six kinds with a page and the five without. */
function WorkBand({ locale }: { locale: Locale }) {
  const words = home[locale].work;
  /* The content module lists the six kinds with a page first (`work.ts`). */
  const main = work.slice(0, 6);
  const also = work.slice(6);
  return (
    <Band aria-labelledby="work-title" id="work">
      <Unit>
        <UnitHead title={words.heading} titleId="work-title">
          <HeadNote>{words.fit}</HeadNote>
          <ul className="mt-4 flex max-w-[36ch] flex-col gap-2.5">
            {words.conditions.map((condition) => (
              <li className="flex gap-2.5 text-note leading-snug text-prose" key={condition}>
                <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />
                {condition}
              </li>
            ))}
          </ul>
        </UnitHead>
        <UnitBody>
          <h3 className="text-title text-foreground">{words.main}</h3>
          <WorkRows items={main} locale={locale} />
          <h3 className="mt-10 text-title text-foreground">{words.also}</h3>
          <WorkRows items={also} locale={locale} />
          <Note className="mt-6">{words.missing}</Note>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* The trial, then the month: steps in order, so they are numbered. */
function HowBand({ locale }: { locale: Locale }) {
  const words = home[locale].how;
  return (
    <Band aria-labelledby="how-title" id="how" tone="panel">
      <Unit>
        <UnitHead title={words.heading} titleId="how-title">
          <HeadNote>{words.note}</HeadNote>
        </UnitHead>
        <UnitBody>
          <Rows sequence>
            {words.steps.map((step) => (
              <li key={step.label}>
                <Row>
                  <RowLabel>{step.label}</RowLabel>
                  <RowText>{step.text}</RowText>
                </Row>
              </li>
            ))}
          </Rows>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* The agent prepares, the founder checks, the client's own person signs. */
function ChecksBand({ locale }: { locale: Locale }) {
  const words = home[locale].checks;
  return (
    <Band aria-labelledby="checks-title" id="checks">
      <Unit>
        <UnitHead title={words.heading} titleId="checks-title">
          <HeadNote>{words.note}</HeadNote>
        </UnitHead>
        <UnitBody>
          <Rows>
            {words.roles.map((role) => (
              <li key={role.label}>
                <Row>
                  <RowLabel>{role.label}</RowLabel>
                  <RowText>{role.text}</RowText>
                </Row>
              </li>
            ))}
          </Rows>
          <Note>{words.outside}</Note>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* Where the documents are processed, which model reads them, and the
 * client's own servers for a company that allows no outside processor. */
function DataBand({ locale }: { locale: Locale }) {
  const words = home[locale].data;
  return (
    <Band aria-labelledby="data-title" id="data">
      <Unit>
        <UnitHead title={words.heading} titleId="data-title" />
        <UnitBody>
          {/* The fixed line leads at lede size; a paragraph set straight in
              the body column would read as body copy. */}
          <div>
            <Lede wide>{words.body}</Lede>
          </div>
          <Prose>{words.training}</Prose>
          <PullLink className="mt-5 inline-block" href={privacyPage[locale].path}>
            {words.privacy}
          </PullLink>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* The price rule, set against what the role costs, with no number. */
function PriceBand({ locale }: { locale: Locale }) {
  const words = home[locale].price;
  return (
    <Band aria-labelledby="price-title" id="price">
      <Unit>
        <UnitHead title={words.heading} titleId="price-title" />
        <UnitBody>
          <Prose>{words.rule}</Prose>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            {[words.hire, words.fee].map((column, index) => (
              <div key={column.title}>
                <h3 className="border-b border-line pb-3 text-title text-foreground">
                  {column.title}
                </h3>
                <ul className="flex flex-col divide-y divide-hairline">
                  {column.items.map((item) => (
                    <li
                      className={cn(
                        "flex items-baseline gap-2.5 py-3 text-body text-prose",
                        index === 1 && "text-foreground",
                      )}
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Note>{words.note}</Note>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* Who answers for the work, and the companies and the reference from his
 * software career, headed so that nobody reads them as clients of this
 * offer. The reference is quoted in English, as written. */
function FounderBand({ locale }: { locale: Locale }) {
  const words = home[locale].founder;
  const reference = references.find((entry) => entry.name === "Orla Lewis") ?? references[0];
  return (
    <Band aria-labelledby="founder-title" id="founder" tone="panel">
      <Unit>
        <UnitHead title={words.heading} titleId="founder-title">
          <div className="mt-6 flex flex-col items-start">
            <p className="font-heading text-quote font-medium">{founder}</p>
            <p className="text-small text-faint">{words.role}</p>
            <p className="mt-4 max-w-[36ch] text-note leading-relaxed text-prose">{words.bio}</p>
            <PullLink className="mt-5" href={aboutPage[locale].path}>
              {words.about}
            </PullLink>
          </div>
        </UnitHead>
        <UnitBody>
          <h3 className="text-title text-foreground">{words.clients}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {clients.map((client) => (
              <li className="text-body font-semibold whitespace-nowrap text-muted-foreground" key={client.name}>
                {client.name}
              </li>
            ))}
          </ul>
          <figure className="mt-10 border-t border-line pt-8">
            <blockquote lang="en">
              <p className="max-w-[52ch] text-lede leading-[1.5] text-pretty text-prose">
                &ldquo;{reference.quote}&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3.5">
              <img
                alt={`${reference.name}, ${reference.position}`}
                className="size-11 rounded-full object-cover"
                decoding="async"
                height={176}
                loading="lazy"
                src={reference.portrait}
                width={176}
              />
              <span className="flex flex-col text-note leading-[1.35]">
                <b className="font-semibold">{reference.name}</b>
                <span className="text-small text-faint">{reference.position}</span>
              </span>
            </figcaption>
          </figure>
          <Note>{words.referenceNote}</Note>
        </UnitBody>
      </Unit>
    </Band>
  );
}

/* The questions a buyer asks on a first call. Every answer is in the HTML,
 * hidden until opened or found by the browser's find-in-page, and the same
 * list goes to the page's FAQ node. */
function QuestionsBand({ locale }: { locale: Locale }) {
  const words = home[locale].questions;
  return (
    <Band aria-labelledby="questions-title" id="questions">
      <Unit>
        <UnitHead title={words.heading} titleId="questions-title">
          <HeadNote>{words.note}</HeadNote>
        </UnitHead>
        <UnitBody>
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
        </UnitBody>
      </Unit>
    </Band>
  );
}
