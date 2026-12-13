import { CheckIcon, CircleHelpIcon, FileTextIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { chrome, founder, home, type Locale } from "@/content";
import { cn } from "@/lib/utils";

/*
 * The hero's two documents: what a client sends at the end of a month, and
 * what comes back (ADR-0010). They are built in HTML, set a little above the
 * page on `shadow-sheet`, and made up, so each carries the example label in
 * the page's language and marks itself `data-example`, which
 * `tests/examples.test.ts` holds to that label.
 *
 * The hand-back is the page's one entrance (`data-entrance`, which
 * `tests/motion.test.ts` reads): its parts rise in turn on load and the last
 * to arrive is the founder's check. A reader who asks for
 * reduced motion gets every part at rest at once, because the rise only
 * moves an element from below into the place it already holds.
 */

type Words = (typeof home)[Locale]["hero"];

/* The frame both documents share: a titled sheet with its period beside the
 * title and the example label in its corner. */
function Sheet({
  locale,
  title,
  period,
  entrance = false,
  className,
  children,
}: {
  locale: Locale;
  title: string;
  period: string;
  entrance?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure
      data-example
      data-entrance={entrance || undefined}
      className={cn(
        "flex flex-col rounded-xl border border-border bg-card text-left shadow-sheet",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3">
        <span className="flex flex-wrap items-baseline gap-x-2.5">
          <span className="text-body font-semibold text-foreground">{title}</span>
          <span className="text-label text-faint">{period}</span>
        </span>
        <Badge variant="signal">{chrome[locale].example}</Badge>
      </figcaption>
      {children}
    </figure>
  );
}

/* One part of the hand-back, rising in its turn. */
function rise(order: number): { className: string; style: CSSProperties } {
  return {
    className: "motion-safe:animate-rise",
    style: { "--rise-delay": `${0.25 + order * 0.18}s` } as CSSProperties,
  };
}

export function SentSheet({ locale, words }: { locale: Locale; words: Words["sent"] }) {
  return (
    <Sheet locale={locale} period={words.period} title={words.title}>
      <ul className="flex flex-col divide-y divide-hairline px-5">
        {words.documents.map((document) => (
          <li className="flex items-center gap-3 py-2 text-small text-prose" key={document.name}>
            <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-faint" />
            <span className="flex-1">{document.name}</span>
            <span className="text-label-sm font-medium text-faint">{document.kind}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto border-t border-hairline px-5 py-2.5 text-label text-faint">
        {words.note}
      </p>
    </Sheet>
  );
}

export function BackSheet({ locale, words }: { locale: Locale; words: Words["back"] }) {
  const waiting = rise(words.done.length);
  const checked = rise(words.done.length + 1);
  return (
    <Sheet entrance locale={locale} period={words.period} title={words.title}>
      <ul className="flex flex-col divide-y divide-hairline px-5">
        {words.done.map((line, index) => {
          const part = rise(index);
          return (
            <li
              className={cn("flex items-center gap-3 py-2 text-small text-prose", part.className)}
              key={line}
              style={part.style}
            >
              <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-signal" />
              {line}
            </li>
          );
        })}
        <li
          className={cn("flex flex-col gap-1 py-2", waiting.className)}
          style={waiting.style}
        >
          <span className="flex items-center gap-3 text-small font-semibold text-foreground">
            <CircleHelpIcon aria-hidden="true" className="size-4 shrink-0 text-faint" />
            {words.waiting}
          </span>
          <ul className="flex flex-wrap gap-x-4 pl-7 text-label text-muted-foreground">
            {words.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </li>
      </ul>
      <p
        className={cn(
          "mt-auto flex items-center gap-2 rounded-b-xl border-t border-hairline bg-signal-tint px-5 py-2.5 text-small text-foreground",
          checked.className,
        )}
        style={checked.style}
      >
        <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-signal" strokeWidth={2.5} />
        <span>
          {words.checkedBy}: <b>{founder}</b>
        </span>
      </p>
    </Sheet>
  );
}
