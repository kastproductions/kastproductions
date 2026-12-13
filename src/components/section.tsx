import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { contactEmail, type Locale, localized, trial, trialHref } from "@/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The shapes every page is built from, so a page states what a block is and
 * never restates how it looks. A page is a stack of bands. A band holds a
 * unit: the heading column and the body column, under one rule that runs the
 * width of the content.
 * Type that recurs across pages (the hero heading, a lede, a note, a pull
 * link, a row of label and body, the trial action) is a component here
 * rather than a string of utilities copied into every page file.
 */

type Tone = "paper" | "panel" | "ink";

const tones: Record<Tone, string> = {
  paper: "",
  panel: "bg-secondary",
  /* `ink` turns the theme over for everything inside the band: the band is
   * set in the ink colour. */
  ink: "inverse",
};

/* A full-width section with the band rhythm. `flush` is the first band on a
 * page, with a shorter top. */
export function Band({
  tone = "paper",
  flush = false,
  className,
  ...props
}: ComponentProps<"section"> & { tone?: Tone; flush?: boolean }) {
  return (
    <section
      className={cn(
        "py-(--band)",
        flush && "pt-[clamp(2.5rem,5vw,4.5rem)]",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

/* A heading column and a body column under the section's rule. They stack
 * below lg. `across` stacks them at every width, for a body that takes the
 * full width under its heading (see `UnitHead`). */
export function Unit({
  across = false,
  className,
  ...props
}: ComponentProps<"div"> & { across?: boolean }) {
  return (
    <div
      className={cn(
        "wrap grid items-start gap-6 border-t border-line pt-8 lg:pt-10",
        across
          ? "lg:gap-10"
          : "lg:grid-cols-[var(--head-col)_minmax(0,1fr)] lg:gap-(--split)",
        className,
      )}
      {...props}
    />
  );
}

/* The heading column: the section's h2, then whatever the page says beside
 * it. It stays in view while the body scrolls, from lg up. `across` is for a
 * section whose body takes the full width under it (a price list, a quote):
 * from lg the h2 keeps the heading column, what the page says beside it moves
 * into the body column on the same line, and nothing sticks. Put such a head
 * in a `Unit` with `across` too, so the body runs the width of the content. */
export function UnitHead({
  title,
  titleId,
  across = false,
  children,
}: {
  title: ReactNode;
  titleId?: string;
  across?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start",
        across
          ? "lg:grid lg:grid-cols-[var(--head-col)_minmax(0,1fr)] lg:items-baseline lg:gap-x-(--split) lg:[&>*:nth-child(n+2)]:col-start-2 lg:[&>p]:mt-0 lg:[&>p]:max-w-(--measure)"
          : "lg:sticky lg:top-24",
      )}
    >
      <h2
        className="font-heading text-headline font-medium text-balance"
        id={titleId}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

/* The short paragraph under a section's h2. */
export function HeadNote({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mt-4 max-w-(--measure) text-note leading-relaxed text-muted-foreground lg:max-w-[36ch]",
        className,
      )}
      {...props}
    />
  );
}

/* The body column. A paragraph set straight in it reads as body copy, a
 * `Note` included, and its links are the olive. */
export function UnitBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "min-w-0 [&>p]:max-w-(--measure) [&>p]:text-body [&>p]:leading-[1.65] [&>p]:text-prose [&>p_a]:text-signal-foreground [&>p+p]:mt-4",
        className,
      )}
      {...props}
    />
  );
}

/* A paragraph of body copy at reading measure. */
export function Prose({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mt-4 max-w-(--measure) text-body leading-[1.65] text-prose first:mt-0 [&_a]:text-signal-foreground",
        className,
      )}
      {...props}
    />
  );
}

/* The hero column: heading, lede, actions, stacked. */
export function HeroCopy({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-6", className)} {...props} />;
}

/* The first screen of a page: the hero column. A page with words only sets
 * it left aligned at reading width; the home page sets it `centered`, with
 * the heading, the lede and the action on one axis (ADR-0010). */
export function HeroFrame({
  centered = false,
  className,
  children,
}: {
  centered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("wrap", className)}>
      <HeroCopy
        className={cn(
          "max-w-[52rem]",
          centered && "mx-auto items-center text-center *:mx-auto",
        )}
      >
        {children}
      </HeroCopy>
    </div>
  );
}

export function HeroTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "max-w-[20ch] font-heading text-display font-medium text-balance",
        className,
      )}
      {...props}
    />
  );
}

export function Lede({
  wide = false,
  className,
  ...props
}: ComponentProps<"p"> & { wide?: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[54ch] text-lede leading-[1.5] text-pretty text-prose",
        wide && "max-w-(--measure)",
        className,
      )}
      {...props}
    />
  );
}

/* A side remark under a block. */
export function Note({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "mt-5 max-w-(--measure) text-note leading-relaxed text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/* The row of calls to action. Below sm each button takes the full row. */
export function Actions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mt-2 flex flex-wrap items-center gap-3 max-sm:*:flex-[1_1_100%]",
        className,
      )}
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
 * button, filled in the olive, the promise that makes it safe to press, and
 * the mailbox in plain text for a reader whose browser has no mail client.
 * `subject` names the page's work, so a click is counted under it and the
 * founder's first line says what the reader wants; a page with no work
 * leaves it out and the mail is titled as the trial.
 */
export function TrialAction({
  locale,
  subject,
  className,
}: {
  locale: Locale;
  subject?: string;
  className?: string;
}) {
  const href = trialHref(locale, subject);
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <Actions className="mt-0">
        <a className={buttonVariants({ size: "lg" })} href={href}>
          {trial[locale].cta}
          <ArrowUpRightIcon data-icon="inline-end" />
        </a>
      </Actions>
      <p className="max-w-[46ch] text-note leading-relaxed text-muted-foreground">
        {trial[locale].promise}
      </p>
      <p className="meta font-normal text-faint [&_a]:text-foreground">
        {trialWords[locale].or} <a href={href}>{contactEmail}</a>
      </p>
    </div>
  );
}

/* The band a page closes on: a heading, a line, and the trial action, set
 * on the panel tone so the page ends on the one thing to do. */
export function TrialBand({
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
    <Band aria-labelledby="trial-title" id="trial" tone="panel">
      <Unit className="border-t-0 pt-0 lg:pt-0">
        <UnitHead title={heading} titleId="trial-title">
          {children ? <HeadNote>{children}</HeadNote> : null}
        </UnitHead>
        <TrialAction locale={locale} subject={subject} />
      </Unit>
    </Band>
  );
}

const pullClass =
  "text-note font-semibold text-signal-foreground underline decoration-signal/35 decoration-1 underline-offset-[0.3em] transition-[text-decoration-color] hover:decoration-signal";

/* A link onward, in the olive. A page on this site goes through
 * next/link; a mailbox or another site is a plain anchor. */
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

const rowsClass = "flex flex-col divide-y divide-hairline";
const rowLabelClass = "text-body font-semibold text-foreground";
const rowTextClass =
  "max-w-(--measure) text-body leading-relaxed text-prose [&_a]:text-signal-foreground";

/* Rows of a label and its body on hairlines. `sequence` numbers them, which
 * only a list that really is steps in order may do. */
export function Rows({
  sequence = false,
  className,
  ...props
}: ComponentProps<"ul"> & { sequence?: boolean }) {
  const classes = cn(
    rowsClass,
    sequence &&
      "[counter-reset:seq] *:[counter-increment:seq] **:data-[slot=row-label]:before:mr-2.5 **:data-[slot=row-label]:before:font-medium **:data-[slot=row-label]:before:text-faint **:data-[slot=row-label]:before:tabular-nums **:data-[slot=row-label]:before:content-[counter(seq)'.']",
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
        !stack && "md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8 md:[&>*:nth-child(n+3)]:col-start-2",
        className,
      )}
      {...props}
    />
  );
}

export function RowLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="row-label"
      className={cn(rowLabelClass, className)}
      {...props}
    />
  );
}

export function RowText({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(rowTextClass, className)}
      {...props}
    />
  );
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
