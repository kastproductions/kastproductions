import { CircleIcon } from "lucide-react";
import { Artefact, CheckedBy, Figure, Paper, PaperHead, PenTick } from "@/components/document";
import { exampleLog, founder, home, type Locale } from "@/content";
import { cn } from "@/lib/utils";

/*
 * The home page's artefact (ADR-0011, ADR-0012): one day of the agent's
 * work set as a paper log, a line for each function, what came in and what
 * was done, with the checker's red tick beside each line he passed and an
 * open ring beside the one that waits for the client. It ends on the open
 * question and "Patikrino: Karolis Stulgys" with the date. It is made up, so
 * `Artefact` labels it as an example. It is the page's one entrance: the
 * ticks draw themselves in turn on load, and a reader who asks for reduced
 * motion gets them drawn at once.
 *
 * On a phone the table has no room for three columns of words, so each row
 * becomes a small grid: the time and the function on one line, what came
 * in and what was done under it, and the mark at the right. The column
 * names move in front of the words they head, for the eye only, since the
 * table's own headings stay for a screen reader.
 */
type Words = (typeof home)[Locale]["hero"]["log"];

const cell = "py-2 align-top";

export function HeroWorkLog({ locale }: { locale: Locale }) {
  const hero = home[locale].hero;
  const words = hero.log;
  /* Every line but the last is ticked, so the checker's line comes next. */
  const ticked = words.lines.length - 1;
  return (
    <Artefact caption={hero.caption} entrance locale={locale}>
      <Paper className="flex flex-col gap-3">
        <PaperHead meta={<Figure value={exampleLog.date} />} title={words.title} />
        <table className="w-full border-collapse text-left max-sm:block">
          <thead className="text-label text-faint max-sm:sr-only">
            <tr className="border-b border-hairline">
              <th className={cn(cell, "w-[5rem] pr-3 font-normal")} scope="col">
                {words.columns.time}
              </th>
              <th className={cn(cell, "pr-3 font-normal")} scope="col">
                {words.columns.received}
              </th>
              <th className={cn(cell, "pr-3 font-normal")} scope="col">
                {words.columns.done}
              </th>
              <th className="w-7" scope="col">
                <span className="sr-only">{words.checkedBy}</span>
              </th>
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {words.lines.map((line, index) => (
              <LogLine
                key={line.area}
                line={line}
                open={index === words.lines.length - 1}
                order={index}
                time={exampleLog.times[index]}
                words={words}
              />
            ))}
          </tbody>
        </table>
        <p className="flex gap-2.5">
          <CircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />
          <span>
            <b className="font-semibold">{words.open}:</b> {words.question}
          </span>
        </p>
        <CheckedBy date={exampleLog.date} label={words.checkedBy} name={founder} order={ticked} />
      </Paper>
    </Artefact>
  );
}

/* One line of the log. The last line is the one the checker leaves open. */
function LogLine({
  line,
  time,
  order,
  open,
  words,
}: {
  line: Words["lines"][number];
  time: string;
  order: number;
  open: boolean;
  words: Words;
}) {
  return (
    <tr className="border-b border-hairline max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_1.75rem] max-sm:pt-1 max-sm:pb-2">
      <th className={cn(cell, "pr-3 font-normal max-sm:flex max-sm:items-baseline max-sm:gap-2 max-sm:pb-1")} scope="row">
        <span className="block font-semibold">
          <Figure value={time} />
        </span>
        <span className="block text-label text-faint">{line.area}</span>
      </th>
      <td className={cn(cell, "pr-3 text-prose max-sm:col-start-1 max-sm:py-0.5")}>
        <span aria-hidden="true" className="mr-1.5 text-label text-faint sm:hidden">
          {words.columns.received}
        </span>
        {line.received}
      </td>
      <td className={cn(cell, "pr-3 max-sm:col-start-1 max-sm:py-0.5")}>
        <span aria-hidden="true" className="mr-1.5 text-label text-faint sm:hidden">
          {words.columns.done}
        </span>
        {line.done}
      </td>
      <td className="pt-2 pl-1 text-right align-top max-sm:col-start-2 max-sm:row-span-3 max-sm:row-start-1">
        <span className="flex justify-end">
          {open ? (
            <>
              <CircleIcon aria-hidden="true" className="size-4 shrink-0 text-faint" />
              <span className="sr-only">{words.open}</span>
            </>
          ) : (
            <PenTick order={order} />
          )}
        </span>
      </td>
    </tr>
  );
}
