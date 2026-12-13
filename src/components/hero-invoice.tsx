import type { ReactNode } from "react";
import { Artefact, CheckedBy, Figure, Paper, PaperHead, PaperLabel, PenTick } from "@/components/document";
import { exampleInvoice, founder, home, type Locale } from "@/content";
import { cn } from "@/lib/utils";

/*
 * The home page's artefact (ADR-0011): a Lithuanian PVM invoice set as
 * paper, the ledger entry it became under it, and the checker's red ticks
 * beside each posted line, ending on "Patikrino: Karolis Stulgys" and the
 * date. It is made up, so `Artefact` labels it as an example. It is the
 * page's one entrance: the ticks draw themselves in turn on load, and a
 * reader who asks for reduced motion gets them drawn at once.
 *
 * The English page shows the same Lithuanian invoice: its parties, codes
 * and figures as a Lithuanian invoice prints them, its labels in English.
 */
type Words = (typeof home)[Locale]["hero"];

const cell = "py-1 align-baseline";
const figureCell = cn(cell, "pl-3 text-right whitespace-nowrap");

function Party({ label, words, party }: { label: string; words: Words["invoice"]; party: typeof exampleInvoice.seller }) {
  return (
    <div className="min-w-0">
      <PaperLabel>{label}</PaperLabel>
      <p className="mt-1 font-semibold">{party.name}</p>
      <p className="text-label text-prose">
        {words.codeLabel} {party.code}
        <br />
        {words.vatCodeLabel} {party.vatCode}
        <br />
        {party.address}
      </p>
    </div>
  );
}

function TotalRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={cn("flex justify-between gap-6", strong && "mt-1 border-t border-ink pt-1.5 font-semibold")}>
      <dt>{label}</dt>
      <dd>
        <Figure value={value} />
      </dd>
    </div>
  );
}

/* The invoice, with a tick beside each line the checker matched to the
 * entry; `checked` names that column for a screen reader. */
function Invoice({ words, checked }: { words: Words["invoice"]; checked: string }) {
  return (
    <Paper className="flex flex-col gap-3.5">
      <PaperHead
        meta={
          <>
            {words.number}
            <span className="mx-2 text-faint" aria-hidden="true">
              ·
            </span>
            {words.dateLabel} {exampleInvoice.date}
          </>
        }
        title={words.title}
      />
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Party label={words.sellerLabel} party={exampleInvoice.seller} words={words} />
        <Party label={words.buyerLabel} party={exampleInvoice.buyer} words={words} />
      </div>
      <table className="w-full border-collapse text-left">
        <thead className="text-label text-faint">
          <tr className="border-b border-hairline">
            <th className={cn(cell, "font-normal")} scope="col">
              {words.columns.item}
            </th>
            <th className={cn(figureCell, "font-normal")} scope="col">
              {words.columns.quantity}
            </th>
            <th className={cn(figureCell, "font-normal max-sm:hidden")} scope="col">
              {words.columns.price}
            </th>
            <th className={cn(figureCell, "font-normal")} scope="col">
              {words.columns.amount}
            </th>
            <th className="w-7" scope="col">
              <span className="sr-only">{checked}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {words.lines.map((line, index) => (
            <tr className="border-b border-hairline" key={line.item}>
              <td className={cell}>{line.item}</td>
              <td className={figureCell}><Figure value={line.quantity} /></td>
              <td className={cn(figureCell, "max-sm:hidden")}><Figure value={line.price} /></td>
              <td className={figureCell}><Figure value={line.amount} /></td>
              <td className="py-0.5 pl-2 text-right align-middle">
                <PenTick className="ml-auto" order={index} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="ml-auto flex w-full max-w-[16rem] flex-col gap-0.5">
        <TotalRow label={words.net} value={exampleInvoice.net} />
        <TotalRow label={words.vat} value={exampleInvoice.vat} />
        <TotalRow label={words.total} strong value={exampleInvoice.total} />
      </dl>
      <p className="text-label text-faint">{words.inWords}</p>
    </Paper>
  );
}

/* The entry the invoice became, a tick beside each posted line, and the
 * checker's line under it. Its ticks follow the invoice's (`from`). */
function Entry({ words, from }: { words: Words["entry"]; from: number }) {
  return (
    <div className="flex flex-col gap-2.5 border border-ink bg-paper px-4 py-4 text-small sm:px-6">
      <PaperHead meta={words.vatCode} title={words.title} />
      <table className="w-full border-collapse text-left">
        <thead className="text-label text-faint">
          <tr className="border-b border-hairline">
            <th className={cn(cell, "font-normal")} scope="col">
              {words.columns.account}
            </th>
            <th className={cn(figureCell, "font-normal")} scope="col">
              {words.columns.debit}
            </th>
            <th className={cn(figureCell, "font-normal")} scope="col">
              {words.columns.credit}
            </th>
            <th className="w-8" scope="col">
              <span className="sr-only">{words.checkedBy}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {words.rows.map((row, index) => (
            <tr className="border-b border-hairline" key={row.account}>
              <td className={cell}>{row.account}</td>
              <td className={figureCell}><Figure value={row.debit} /></td>
              <td className={figureCell}><Figure value={row.credit} /></td>
              <td className="py-0.5 pl-2 text-right align-middle">
                <PenTick className="ml-auto" order={from + index} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <CheckedBy
        date={exampleInvoice.checkedOn}
        label={words.checkedBy}
        name={founder}
        order={from + words.rows.length}
      />
    </div>
  );
}

export function HeroInvoice({ locale, caption }: { locale: Locale; caption?: ReactNode }) {
  const words = home[locale].hero;
  return (
    <Artefact caption={caption ?? words.caption} entrance locale={locale}>
      <Invoice checked={words.entry.checkedBy} words={words.invoice} />
      <div className="relative z-10 mt-3 sm:-mt-5 sm:ml-10">
        <Entry from={words.invoice.lines.length} words={words.entry} />
      </div>
    </Artefact>
  );
}
