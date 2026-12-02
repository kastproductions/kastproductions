import type { ReactNode } from "react";
import { jobs } from "@/app/content";
import { PullLink, Row, RowLabel, RowNote, RowText, Rows } from "@/components/section";

/*
 * The jobs we take, as rows: the job, what an agent does with it, and the
 * systems it touches. The home page indexes them under the work we take and
 * the custom door prints the same list to measure a reader's own job against,
 * so the rows live here rather than in two page files.
 *
 * A job with a page of its own is linked from the row that names it, in the
 * page's own words. A job without one is a row and nothing more: see `jobs` in
 * `content.ts`.
 *
 * `first` is a row the page puts above the jobs, inside the same list: the
 * home page leads with the ready-made agent, so a reader finds the product
 * and the jobs in one place.
 *
 * `brief` is the home page's form: below md each job is its title and its
 * link, and the page it links says the rest. The words stay in the HTML for a
 * crawler and come back from md up. The custom page prints the whole row at
 * every width, because a reader there measures their own job against it.
 */
export function JobRows({ first, brief = false }: { first?: ReactNode; brief?: boolean }) {
  const detail = brief ? "max-md:hidden" : undefined;
  return (
    <Rows>
      {first}
      {jobs.map((job) => (
        <li key={job.title}>
          <Row>
            <RowLabel>{job.title}</RowLabel>
            <RowText className={detail}>{job.body}</RowText>
            <RowNote className={detail}>{job.systems}</RowNote>
            {job.page ? (
              <PullLink className="mt-0.5" href={job.page.path}>
                {job.page.more}
              </PullLink>
            ) : null}
          </Row>
        </li>
      ))}
    </Rows>
  );
}
