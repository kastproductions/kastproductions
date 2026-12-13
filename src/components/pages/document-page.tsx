import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import { HeroTitle, Lede, PageHero, Section } from "@/components/section";
import { type Locale, localized, type PageRecord } from "@/content";
import { cn } from "@/lib/utils";

/*
 * A page set as a document (ADR-0011, spec "Contact, legal"): the heading
 * and the lede, then the text in one reading column of about 65 characters
 * on the grid, with its contents listed on the left from md, each entry a
 * link to its section. The contact page, the privacy page, the terms and
 * the imprint are set this way. A text of one section needs no contents,
 * so it lists none.
 */
export type DocumentSection = { id: string; title: string; body: ReactNode };

const words = localized({
  lt: { contents: "Turinys" },
  en: { contents: "Contents" },
});

export function DocumentPage({
  page,
  heading,
  lede,
  action,
  sections,
  after,
}: {
  page: PageRecord;
  heading: string;
  lede?: string;
  /* What the first screen offers under the lede: the trial, on the
   * contact page. */
  action?: ReactNode;
  sections: DocumentSection[];
  /* A line under the last section: the day a legal text last changed. */
  after?: ReactNode;
}) {
  const locale: Locale = page.locale;
  const listed = sections.length > 1;
  return (
    <PageShell page={page}>
      <PageHero>
        <HeroTitle>{heading}</HeroTitle>
        {lede ? <Lede>{lede}</Lede> : null}
        {action}
      </PageHero>

      <Section inner="items-start gap-y-10">
        {listed ? (
          <nav
            aria-label={words[locale].contents}
            className="max-md:hidden md:sticky md:top-24 md:col-span-4 lg:col-span-3"
          >
            <p aria-hidden="true" className="text-note font-medium text-faint">
              {words[locale].contents}
            </p>
            <ol className="mt-4 border-t border-rule">
              {sections.map((section) => (
                <li className="border-b border-rule" key={section.id}>
                  <a
                    className="block py-2.5 text-body text-ink no-underline transition-colors hover:text-pen"
                    href={`#${section.id}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div
          className={cn(
            "flex min-w-0 max-w-[65ch] flex-col gap-14",
            listed ? "md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-5" : "md:col-span-10 lg:col-span-7",
          )}
        >
          {sections.map((section) => (
            <section aria-labelledby={section.id} key={section.id}>
              <h2 className="scroll-mt-24 font-heading text-statement text-balance" id={section.id}>
                {section.title}
              </h2>
              <div className="mt-5">{section.body}</div>
            </section>
          ))}
          {after}
        </div>
      </Section>
    </PageShell>
  );
}
