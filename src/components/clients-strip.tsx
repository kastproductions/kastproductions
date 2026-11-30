import type { ReactNode } from "react";
import { clients } from "@/app/content";
import { Band } from "@/components/section";
import { cn } from "@/lib/utils";

const nameClass =
  "text-body font-semibold tracking-[-0.01em] whitespace-nowrap text-muted-foreground";

/*
 * The seventeen companies, as one strip: a heading beside the names. The
 * about page, which carries the attribution, links each name to its company
 * (`linked`). The home page prints them as plain text: there a company's home
 * page confirms nothing about the work, and seventeen links would put
 * seventeen Tab stops between the hero and the rest of the page. The home page prints it as proof under the hero and
 * the about page prints it under the founder with the attribution, so the
 * strip lives here rather than in two page files. The heading is the one
 * thing the two pages say differently, so the page passes it.
 */
export function ClientsStrip({
  heading,
  linked = false,
}: {
  heading: ReactNode;
  linked?: boolean;
}) {
  return (
    <Band aria-labelledby="clients-title" className="py-8" id="clients">
      <div className="wrap grid items-baseline gap-5 border-t border-line pt-6 lg:grid-cols-[var(--head-col)_minmax(0,1fr)] lg:gap-(--split)">
        <h2
          className="text-small leading-[1.4] text-faint"
          id="clients-title"
        >
          {heading}
        </h2>
        <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          {clients.map((client) => (
            <li key={client.name}>
              {linked ? (
                <a
                  className={cn(nameClass, "no-underline underline-offset-[0.3em] hover:text-foreground hover:underline")}
                  href={client.url}
                  rel="noreferrer"
                >
                  {client.name}
                </a>
              ) : (
                <span className={nameClass}>{client.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
