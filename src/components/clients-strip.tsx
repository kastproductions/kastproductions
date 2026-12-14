import type { ReactNode } from "react";
import { clients } from "@/content";
import { Section } from "@/components/section";

/*
 * The seventeen companies the founder built software for, as one strip on
 * the about page: a heading in the left columns, the names in the right,
 * each linked to its company. The home page sets the same names as a run-in
 * list in plain text inside its "behind it" section, where seventeen links
 * would put seventeen Tab stops between the hero and the rest of the page.
 */
export function ClientsStrip({ heading }: { heading: ReactNode }) {
  return (
    <Section aria-labelledby="clients-title" id="clients" inner="gap-y-5 items-baseline">
      <h2 className="text-body text-faint md:col-span-4" id="clients-title">
        {heading}
      </h2>
      <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2 md:col-span-8 md:col-start-5">
        {clients.map((client) => (
          <li key={client.name}>
            <a
              className="text-body font-medium whitespace-nowrap text-ink no-underline underline-offset-[0.3em] hover:text-pen hover:underline"
              href={client.url}
              rel="noreferrer"
            >
              {client.name}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
