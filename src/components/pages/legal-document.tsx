import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import {
  HeroTitle,
  Lede,
  Note,
  PageHero,
  Prose,
  Section,
  SplitBody,
  SplitHead,
} from "@/components/section";
import type { PageRecord } from "@/content";

/* One section of a legal text: a heading and its paragraphs. */
export type LegalSection = { id: string; title: string; body: ReactNode[] };

/* The words a legal page passes, once per language. */
export type LegalCopy = {
  heading: string;
  lede: string;
  /* The words before the date the copy last changed. */
  changed: string;
  sections: LegalSection[];
};

/*
 * A legal text as the privacy page and the terms print it: the heading and
 * the lede, then one band per section, and under the last one the day the
 * copy last changed, read off the page record.
 */
export function LegalDocument({ page, copy }: { page: PageRecord; copy: LegalCopy }) {
  return (
    <PageShell page={page}>
      <PageHero>
        <HeroTitle>{copy.heading}</HeroTitle>
        <Lede>{copy.lede}</Lede>
      </PageHero>

      {copy.sections.map((section, index) => (
        <Section aria-labelledby={`${section.id}-title`} key={section.id}>
          <SplitHead title={section.title} titleId={`${section.id}-title`} />
          <SplitBody>
            {section.body.map((paragraph, at) => (
              <Prose key={at}>{paragraph}</Prose>
            ))}
            {index === copy.sections.length - 1 ? (
              <Note>
                {copy.changed} <time dateTime={page.date}>{page.date}</time>.
              </Note>
            ) : null}
          </SplitBody>
        </Section>
      ))}
    </PageShell>
  );
}
