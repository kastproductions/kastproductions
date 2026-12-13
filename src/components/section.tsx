import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { contactEmail, type Locale, localized, trial, trialHref } from "@/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The shapes every page is built from (ADR-0011), so a page states what a
 * block is and never restates how it looks.
 *
 * A page is a stack of `Section`s, each under a full-width ink rule, each
 * holding the twelve-column grid. Inside it a section picks its own form:
 * the label-left split (`SplitHead` in columns 1–4, `SplitBody` in 5–12), a
 * signature row, a table, a timeline. No two sections of a page share a
 * form. The first screen is a `PageHero` and the last a `TrialBlock`, the
 * one full-bleed colour block a page may carry.
 */

/* A course of the page: a full-width ink rule over it (`rule={false}` for
 * the first, under the header's own rule), the section rhythm, and the
 * grid. Children place themselves on it with `md:col-span-*`. */
export function Section({
  rule = true,
  className,
  inner,
  children,
  ...props
}: ComponentProps<"section"> & { rule?: boolean; inner?: string }) {
  return (
    <section
      className={cn("py-(--section)", rule && "border-t border-rule", className)}
      {...props}
    >
      <div className={cn("wrap grid-page gap-y-8", inner)}>{children}</div>
    </section>
  );
}

/* A section's h2: the serif at headline size, flush left. */
export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("font-heading text-headline text-balance", className)} {...props} />;
}

/* The label-left form: the heading in columns 1–4, which stays in view
 * from lg while the body scrolls, and the body (`SplitBody`) in columns
 * 5–12. Both sit straight in a `Section`. */
export function SplitHead({
  title,
  titleId,
  children,
}: {
  title: ReactNode;
  titleId?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-5 md:col-span-4 lg:sticky lg:top-24 lg:self-start">
      <SectionTitle id={titleId}>{title}</SectionTitle>
      {children}
    </div>
  );
}

/* What a section says beside its heading: ink, at body size. */
export function SplitNote({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("max-w-[34ch] text-body text-ink", className)} {...props} />;
}

/* The body column of a split. */
export function SplitBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("min-w-0 md:col-span-8 md:col-start-5", className)}
      {...props}
    />
  );
}

/* The first screen of a page: the copy column flush left in columns 1–7
 * (the `HeroTitle`, the `Lede`, the action), and the page's document
 * artefact in columns 8–12 where it has one (below the action on a phone).
 * A page with words only lets the copy run to column 10. */
export function PageHero({
  aside,
  children,
  ...props
}: ComponentProps<"section"> & { aside?: ReactNode }) {
  return (
    <Section
      className="pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(3.5rem,6vw,6rem)]"
      inner="gap-y-12 items-start"
      rule={false}
      {...props}
    >
      <div className={cn("flex flex-col items-start gap-7", aside ? "lg:col-span-7" : "lg:col-span-10")}>
        {children}
      </div>
      {aside ? <div className="min-w-0 md:col-span-9 lg:col-span-5 lg:col-start-8 lg:pt-4">{aside}</div> : null}
    </Section>
  );
}

export function HeroTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("max-w-[13ch] font-heading text-display text-balance", className)}
      {...props}
    />
  );
}

/* The paragraph under the h1, in the sans, ink. */
export function Lede({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("max-w-[44ch] text-lede text-pretty text-ink", className)} {...props} />;
}

/* A paragraph set in the serif at statement size: what a section says
 * first and loudest. */
export function Statement({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("max-w-[38ch] font-heading text-statement text-pretty", className)} {...props} />;
}

/* A paragraph of body copy at reading measure. */
export function Prose({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("mt-4 max-w-(--measure) text-body text-prose first:mt-0", className)}
      {...props}
    />
  );
}

/* A side remark under a block, at body size in the faint ink. */
export function Note({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("mt-6 max-w-(--measure) text-body text-faint", className)} {...props} />;
}

/* The row of calls to action. Below sm each button takes the full row. */
export function Actions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-7 gap-y-4 max-sm:*:flex-[1_1_100%]", className)}
      {...props}
    />
  );
}

const trialWords = localized({
  lt: { or: "Arba rašykite tiesiai" },
  en: { or: "Or write straight to" },
});

/*
 * The one action a reader can take, wherever a page offers it: the trial
 * button in the red pen, the promise that makes it safe to press, and the
 * mailbox in plain text for a reader whose browser has no mail client.
 * `subject` names the page's work, so a click is counted under it and the
 * founder's first line says what the reader wants. On the closing block
 * (`onPen`) the button turns paper with ink type and the words turn white.
 */
export function TrialAction({
  locale,
  subject,
  onPen = false,
  className,
  children,
}: {
  locale: Locale;
  subject?: string;
  onPen?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const href = trialHref(locale, subject);
  return (
    <div className={cn("flex flex-col items-start gap-5", className)}>
      <Actions>
        <a className={buttonVariants({ size: "lg", variant: onPen ? "paper" : "default" })} href={href}>
          {trial[locale].cta}
          <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />
        </a>
        {children}
      </Actions>
      <p className={cn("max-w-[48ch] text-body", onPen ? "text-pen-foreground" : "text-prose")}>
        {trial[locale].promise}
      </p>
      <p className={cn("text-note", onPen ? "text-pen-foreground" : "text-faint [&_a]:text-ink")}>
        {trialWords[locale].or} <a href={href}>{contactEmail}</a>
      </p>
    </div>
  );
}

/* The block a page closes on: the one full-bleed colour block, in the red
 * pen, with the heading in white serif at display size and the trial. */
export function TrialBlock({
  locale,
  heading,
  subject,
  children,
}: {
  locale: Locale;
  heading: ReactNode;
  subject?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="trial-title"
      className="bg-pen py-[clamp(4rem,9vw,8rem)] text-pen-foreground"
      id="trial"
    >
      <div className="wrap grid-page gap-y-10">
        <h2 className="max-w-[14ch] font-heading text-display text-balance md:col-span-10" id="trial-title">
          {heading}
        </h2>
        <div className="flex flex-col gap-8 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {children ? <p className="max-w-[46ch] text-lede">{children}</p> : null}
          <TrialAction locale={locale} onPen subject={subject} />
        </div>
      </div>
    </section>
  );
}

const pullClass =
  "font-medium text-ink underline decoration-1 underline-offset-[0.3em] transition-colors hover:text-pen";

/* A link onward, in ink with its underline; it turns to the pen on hover.
 * A page on this site goes through next/link; a mailbox or another site is
 * a plain anchor. */
export function PullLink({
  href,
  className,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const classes = cn(pullClass, className);
  return href.startsWith("/") ? (
    <Link className={classes} href={href} {...props} />
  ) : (
    <a className={classes} href={href} {...props} />
  );
}

/* The foot of a document as a form: who prepares, who checks, who signs,
 * each over a ruled signature line with the name under it and one or two
 * sentences after. Three columns from md. */
export function Signatures({
  entries,
  className,
}: {
  entries: { act: string; who: string; text: string }[];
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-x-(--gutter) gap-y-12 md:grid-cols-3", className)}>
      {entries.map((entry) => (
        <li className="flex flex-col" key={entry.act}>
          <span className="text-note font-medium text-faint">{entry.act}:</span>
          <span className="mt-12 border-b border-ink" aria-hidden="true" />
          <span className="mt-2.5 font-heading text-title">{entry.who}</span>
          <p className="mt-4 max-w-[36ch] text-body text-prose">{entry.text}</p>
        </li>
      ))}
    </ul>
  );
}

const rowsClass = "flex flex-col border-t border-rule [&>*]:border-b [&>*]:border-rule";
const rowLabelClass = "text-body font-semibold text-foreground";
const rowTextClass = "max-w-(--measure) text-body text-prose [&_a]:text-ink";

/* Rows of a label and its body between ink rules. `sequence` numbers them,
 * which only a list that really is steps in order may do. */
export function Rows({
  sequence = false,
  className,
  ...props
}: ComponentProps<"ul"> & { sequence?: boolean }) {
  const classes = cn(
    rowsClass,
    sequence &&
      "[counter-reset:seq] *:[counter-increment:seq] **:data-[slot=row-label]:before:mr-3 **:data-[slot=row-label]:before:font-normal **:data-[slot=row-label]:before:text-faint **:data-[slot=row-label]:before:tabular-nums **:data-[slot=row-label]:before:content-[counter(seq)'.']",
    className,
  );
  return sequence ? (
    <ol className={classes} {...(props as ComponentProps<"ol">)} />
  ) : (
    <ul className={classes} {...props} />
  );
}

/* One row. From md the label takes its own column unless `stack` is set.
 * Anything after the body (a note, a pull link) sits under the body. */
export function Row({
  stack = false,
  className,
  ...props
}: ComponentProps<"div"> & { stack?: boolean }) {
  return (
    <div
      className={cn(
        "grid items-baseline gap-1.5 py-5",
        !stack && "md:grid-cols-[13rem_minmax(0,1fr)] md:gap-x-8 md:[&>*:nth-child(n+3)]:col-start-2",
        className,
      )}
      {...props}
    />
  );
}

export function RowLabel({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="row-label" className={cn(rowLabelClass, className)} {...props} />;
}

export function RowText({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn(rowTextClass, className)} {...props} />;
}

/* The same rows as a definition list, for a page that states facts as a
 * term and its value: each `Row` inside holds one `FactTerm` and its
 * `FactValue`. */
export function FactRows({ className, ...props }: ComponentProps<"dl">) {
  return <dl className={cn(rowsClass, className)} {...props} />;
}

export function FactTerm({ className, ...props }: ComponentProps<"dt">) {
  return <dt className={cn(rowLabelClass, className)} {...props} />;
}

export function FactValue({ className, ...props }: ComponentProps<"dd">) {
  return <dd className={cn(rowTextClass, className)} {...props} />;
}
