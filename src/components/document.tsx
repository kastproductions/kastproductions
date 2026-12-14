import { CircleIcon, createLucideIcon } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { chrome, type Locale } from "@/content";
import { cn } from "@/lib/utils";

/*
 * The parts a document artefact is set from (ADR-0011): every example the
 * site shows is a real-looking paper (a work log, an order confirmation, an
 * invoice and its ledger entry, a file note), set on `sheet` with hairlines between its rows and its
 * figures in tabular numerals (`Figure`), and marked by the checker's red
 * pen.
 *
 * Every artefact is made up, so `Artefact` carries the example label in the
 * page's language and marks itself `data-example`, which
 * `tests/examples.test.ts` holds to that label. A page's one entrance is an
 * artefact with `entrance`: its ticks draw themselves in turn on load
 * (`data-entrance`, which `tests/motion.test.ts` reads).
 */

/* The checker's tick, drawn with lucide-react's own factory so it is an
 * icon like any other (`lucide` class, hidden from a screen reader, sized as
 * an icon). Its one path is measured as 1, so the entrance can draw it from
 * nothing to whole through the dash offset. */
const PenTickIcon = createLucideIcon("pen-tick", [
  ["path", { d: "M3.5 13.5c1.7 1.1 3.4 2.9 4.7 5.2C11 12.3 15.3 7.2 20.8 4.2", pathLength: 1, key: "tick" }],
]);

/* One tick in the red pen. `order` sets its turn in the entrance, where the
 * artefact has one; outside an entrance it stands drawn. */
export function PenTick({ order, className }: { order?: number; className?: string }) {
  const style =
    order === undefined ? undefined : ({ "--tick-delay": `${0.35 + order * 0.28}s` } as CSSProperties);
  return (
    <PenTickIcon
      aria-hidden="true"
      className={cn(
        "size-5 shrink-0 text-pen [stroke-dasharray:1]",
        order !== undefined && "motion-safe:animate-tick",
        className,
      )}
      strokeWidth={2.25}
      style={style}
    />
  );
}

/* The word that says a part is made up, in small sans: "Pavyzdys" or
 * "Example". It is a label, not a badge. */
export function ExampleLabel({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <span data-slot="example-label" className={cn("text-label font-semibold text-pen", className)}>
      {chrome[locale].example}
    </span>
  );
}

/* A made-up document on the page: the example label and a caption above
 * it, then the paper. */
export function Artefact({
  locale,
  caption,
  entrance = false,
  className,
  children,
}: {
  locale: Locale;
  caption: ReactNode;
  entrance?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure data-example data-entrance={entrance || undefined} className={cn("flex flex-col", className)}>
      <figcaption className="mb-3 flex items-baseline gap-3 text-small text-prose">
        <ExampleLabel locale={locale} />
        <span>{caption}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/* The paper itself: the sheet colour, square, with a hairline edge. */
export function Paper({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("border border-hairline bg-sheet px-4 py-5 text-small text-ink sm:px-6", className)}
      {...props}
    />
  );
}

/* A document's title line: its name, and its number or date at the right. */
export function PaperHead({ title, meta }: { title: ReactNode; meta?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink pb-2.5">
      <p className="text-body font-semibold">{title}</p>
      {meta ? <p className="text-small text-prose">{meta}</p> : null}
    </div>
  );
}

/* A figure inside a document: its digits in tabular numerals, so a column
 * of amounts lines up, and its comma, point or hyphen at their own width,
 * because the face's tabular punctuation would open a gap around them. A
 * date (2029-04-30) holds together on one line rather than breaking at a
 * hyphen. */
export function Figure({ value }: { value: string }) {
  return value.split(/(\d{4}-\d{2}-\d{2}|\d+)/).map((part, index) => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(part))
      return (
        <span className="whitespace-nowrap" key={index}>
          {part.split("-").map((digits, at) => (
            <span key={at}>
              {at > 0 ? "-" : null}
              <span className="tabular-nums">{digits}</span>
            </span>
          ))}
        </span>
      );
    return /^\d+$/.test(part) ? (
      <span className="tabular-nums" key={index}>
        {part}
      </span>
    ) : (
      part
    );
  });
}

/* A small label inside a document: "Pardavėjas", "Debetas". */
export function PaperLabel({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("block text-label text-faint", className)} {...props} />;
}

/* The line a checker signs on: the label and the name, the date at the
 * right, and the tick in the red pen. */
export function CheckedBy({
  label,
  name,
  date,
  order,
}: {
  label: string;
  name: string;
  date?: string;
  order?: number;
}) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-ink pt-3 text-small">
      <PenTick order={order} />
      <span>
        {label}: <b className="font-semibold">{name}</b>
      </span>
      {date ? <span className="ml-auto whitespace-nowrap text-prose">{date}</span> : null}
    </p>
  );
}

/* The open ring beside a line that waits for the client's decision, and
 * what it means, for a screen reader. */
export function OpenMark({ label, className }: { label: string; className?: string }) {
  return (
    <>
      <CircleIcon aria-hidden="true" className={cn("size-4 shrink-0 text-faint", className)} />
      <span className="sr-only">{label}</span>
    </>
  );
}

/* The one question a hand-back leaves for the client, under its ring. */
export function OpenQuestion({ label, question, className }: { label: string; question: string; className?: string }) {
  return (
    <p className={cn("flex gap-2.5", className)}>
      <CircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />
      <span>
        <b className="font-semibold">{label}:</b> {question}
      </span>
    </p>
  );
}
