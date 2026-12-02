import { specExample } from "@/app/content";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/*
 * What step 2 of a build sends back, drawn as the sheet a buyer reads: the
 * work, the accounts the agent needs, what it may do alone, the written test
 * of correct, and the price line. The gate sits at the foot in signature blue,
 * as it does on the console, because that is where a person at the client
 * signs. It is written for a custom job, so it shows what a buyer whose work
 * is not on the list gets back.
 *
 * Synthetic, so it carries the "Example" badge and `data-example`: see the
 * Claims section of README.md.
 */
export function SpecSheet({ className }: { className?: string }) {
  const facts = [
    { label: "The work", value: specExample.work },
    {
      label: "Accounts it needs",
      value: (
        <ul className="flex flex-col gap-0.5">
          {specExample.accounts.map((account) => (
            <li key={account.name}>
              <b className="font-semibold text-foreground">{account.name}</b>, {account.use}
            </li>
          ))}
        </ul>
      ),
    },
    { label: "May do alone", value: specExample.alone },
    {
      label: "Correct means",
      value: (
        <ul className="flex list-disc flex-col gap-0.5 pl-4 marker:text-faint">
          {specExample.correct.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ),
    },
    { label: "Price", value: specExample.price },
  ];

  return (
    <figure
      aria-labelledby="spec-title"
      className={cn("flex flex-col overflow-hidden rounded-xl border bg-card shadow-sheet", className)}
      data-example
    >
      <figcaption className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-5">
        <b className="font-heading text-note font-semibold" id="spec-title">
          Spec for{" "}
          <span className="font-mono text-caption" translate="no">
            {specExample.handle}
          </span>
          , a custom agent
        </b>
        <Badge variant="signal">{specExample.label}</Badge>
      </figcaption>

      <dl className="divide-y divide-hairline px-4 text-small leading-normal sm:px-5">
        {facts.map((fact) => (
          <div
            className="grid gap-1 py-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4"
            key={fact.label}
          >
            <dt className="text-label font-medium text-faint sm:pt-px">{fact.label}</dt>
            <dd className="text-pretty text-prose">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-1 border-t-2 border-signal bg-signal-tint px-4 py-3 text-small sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4 sm:px-5">
        <span className="inline-flex items-center gap-2 text-label font-semibold text-signal-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
          Needs a name on it
        </span>
        <span className="font-semibold text-foreground">{specExample.gate}</span>
      </div>
    </figure>
  );
}
