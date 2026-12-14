import type { ReactNode } from "react";
import { DocumentPage } from "@/components/pages/document-page";
import { Note, Prose } from "@/components/section";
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
 * A legal text as the privacy page and the terms print it: set as a
 * document (`DocumentPage`), its sections listed in the contents and read
 * in one column, and under the last one the day the copy last changed, read
 * off the page record.
 */
export function LegalDocument({ page, copy }: { page: PageRecord; copy: LegalCopy }) {
  return (
    <DocumentPage
      after={
        <Note className="mt-0 border-t border-rule pt-5">
          {copy.changed} <time dateTime={page.date}>{page.date}</time>.
        </Note>
      }
      heading={copy.heading}
      lede={copy.lede}
      page={page}
      sections={copy.sections.map((section) => ({
        id: section.id,
        title: section.title,
        body: section.body.map((paragraph, at) => <Prose key={at}>{paragraph}</Prose>),
      }))}
    />
  );
}
