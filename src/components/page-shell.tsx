import type { ReactNode } from "react";
import { graphHtml, pageNodes, type Question } from "@/app/structured-data";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { PageRecord } from "@/content";

/*
 * What every page we publish wraps its body in: the header and the footer
 * in the page's language, the main element the skip link lands on, and the
 * page's own graph nodes, built from the same record its metadata is. A page
 * that answers questions passes the list it prints, so the graph and the
 * copy cannot drift apart.
 */
export function PageShell({
  page,
  questions,
  children,
}: {
  page: PageRecord;
  questions?: Question[];
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader page={page} />
      <main id="main">{children}</main>
      <SiteFooter page={page} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: graphHtml(pageNodes(page, { questions })) }}
      />
    </>
  );
}
