import { CircleIcon } from "lucide-react";
import { Artefact, CheckedBy, Figure, Paper, PaperHead, PaperLabel, PenTick } from "@/components/document";
import { type DocumentMark, type DocumentTable, documentWords, founder, type Locale, type WorkDocument } from "@/content";
import { cn } from "@/lib/utils";

/*
 * A work page's artefact (ADR-0011, spec "Work pages"): the made-up paper of
 * that work, set from its record in `src/content/work-documents.ts`. The
 * parties at the top, then its tables (the invoice lines and the entry, the
 * payslip's earnings and deductions, the checks on a KYC file), the facts it
 * states, the one question it leaves for the client, and the checker's line.
 *
 * The checker's red tick stands beside each line he matched, and an open
 * ring beside the line that waits for the client. The ticks are the page's
 * one entrance: they draw in turn on load, ending on the checker's line.
 */
type Words = (typeof documentWords)[Locale];

const cell = "py-1.5 align-baseline";

/* The mark in a row's last cell. A checked row takes the next turn in the
 * entrance; an open row says, to a screen reader, that it waits. */
function Mark({ mark, order, words }: { mark?: DocumentMark; order: number; words: Words }) {
  if (mark === "checked") return <PenTick className="ml-auto" order={order} />;
  if (mark === "open")
    return (
      <>
        <CircleIcon aria-hidden="true" className="ml-auto size-4 shrink-0 text-faint" />
        <span className="sr-only">{words.open}</span>
      </>
    );
  return null;
}

function Table({ table, from, words }: { table: DocumentTable; from: number; words: Words }) {
  const side = (index: number) => (index > 0 && table.figures ? "pl-3 text-right whitespace-nowrap" : "pr-3");
  let turn = from;
  return (
    <div className="flex flex-col gap-1.5">
      {table.title ? <p className="text-small font-semibold">{table.title}</p> : null}
      <table className="w-full border-collapse text-left">
        <thead className="text-label text-faint">
          <tr className="border-b border-hairline">
            {table.columns.map((column, index) => (
              <th className={cn(cell, side(index), "font-normal")} key={column} scope="col">
                {column}
              </th>
            ))}
            <th className="w-7" scope="col">
              <span className="sr-only">{words.marks}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => {
            const order = row.mark === "checked" ? turn++ : turn;
            return (
              <tr className="border-b border-hairline" key={row.cells[0]}>
                {row.cells.map((value, index) =>
                  index === 0 ? (
                    <th className={cn(cell, "pr-3 font-normal")} key={index} scope="row">
                      {value}
                    </th>
                  ) : (
                    <td className={cn(cell, side(index))} key={index}>
                      <Figure value={value} />
                    </td>
                  ),
                )}
                <td className="pt-1.5 pl-2 text-right align-top">
                  <span className="flex justify-end">
                    <Mark mark={row.mark} order={order} words={words} />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
        {table.foot ? (
          <tfoot>
            {table.foot.map((row, at) => {
              const strong = at === table.foot!.length - 1 && table.foot!.length > 1;
              /* The rule over the totals sits on the cells, which win over
               * the last row's hairline where the two borders meet. */
              const ruled = at === 0 && "border-t border-ink";
              return (
                <tr className={cn(strong && "font-semibold")} key={row[0]}>
                  {row.map((value, index) =>
                    index === 0 ? (
                      <th className={cn(cell, ruled, "pr-3", !strong && "font-normal")} key={index} scope="row">
                        {value}
                      </th>
                    ) : (
                      <td className={cn(cell, ruled, side(index))} key={index}>
                        <Figure value={value} />
                      </td>
                    ),
                  )}
                  <td className={cn(ruled)} />
                </tr>
              );
            })}
          </tfoot>
        ) : null}
      </table>
    </div>
  );
}

export function WorkDocumentArtefact({ document, locale }: { document: WorkDocument; locale: Locale }) {
  const words = documentWords[locale];
  /* Where each table's ticks start in the entrance. */
  const starts = document.tables.reduce<number[]>(
    (acc, table, index) => [
      ...acc,
      index === 0 ? 0 : acc[index - 1] + document.tables[index - 1].rows.filter((row) => row.mark === "checked").length,
    ],
    [],
  );
  const last = document.tables.reduce((total, table) => total + table.rows.filter((row) => row.mark === "checked").length, 0);
  return (
    <Artefact caption={document.caption} entrance locale={locale}>
      <Paper className="flex flex-col gap-5">
        <PaperHead meta={document.meta} title={document.title} />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {document.parties.map((party) => (
            <div className="min-w-0" key={party.label}>
              <PaperLabel>{party.label}</PaperLabel>
              <p className="mt-1 font-semibold">{party.lines[0]}</p>
              <p className="text-label text-prose">
                {party.lines.slice(1).map((line, index) => (
                  <span className="block" key={index}>
                    <Figure value={line} />
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        {document.tables.map((table, index) => (
          <Table from={starts[index]} key={table.columns[0]} table={table} words={words} />
        ))}
        {document.remarks ? (
          <dl className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            {document.remarks.map((remark) => (
              <div className="contents" key={remark.label}>
                <dt className="text-label text-faint sm:pt-px">{remark.label}</dt>
                <dd className="max-sm:mb-1.5">{remark.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <p className="flex gap-2.5 border-t border-hairline pt-3">
          <CircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />
          <span>
            <b className="font-semibold">{words.open}:</b> {document.open}
          </span>
        </p>
        <CheckedBy date={document.checkedOn} label={words.checkedBy} name={founder} order={last} />
      </Paper>
    </Artefact>
  );
}
