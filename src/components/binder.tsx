import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Binder } from "@/content";
import { cn } from "@/lib/utils";

/*
 * The binders of the shelf (ADR-0013). Every office files its repetitive
 * work in lever-arch binders, one for each kind of work, the kind written on
 * a label down the spine. The site files its six functions the same way:
 * each is a binder in its own colour, with a white label window and the
 * finger hole near the foot of the spine.
 *
 * A binder stands on the home page's shelf from md and lies flat in a stack
 * below it, and lies flat again at the top of its function's page, so the
 * reader who pulled it off the shelf finds the same colour and label there.
 * The colour is a code: it marks one function and nothing else.
 */

/* Each binder's colour, as Tailwind must see the class names whole. */
const binderFill: Record<Binder, string> = {
  orders: "bg-binder-orders",
  requests: "bg-binder-requests",
  sales: "bg-binder-sales",
  finance: "bg-binder-finance",
  people: "bg-binder-people",
  compliance: "bg-binder-compliance",
};

/* The finger hole a lever-arch binder is pulled out by: the one round thing
 * on the site, so it states its own radius (`data-hole`, which
 * `tests/anti-slop.test.ts` lets round). It shows the shelf behind. */
function FingerHole({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-hole
      className={cn("block shrink-0 rounded-full border-[3px] border-paper/70 bg-shelf", className)}
    />
  );
}

/* The label in its window, printed in the condensed cut. Lying, it runs
 * across the binder; standing (from md), it runs up the spine from the
 * foot, as a European spine label reads. */
function SpineLabel({ children }: { children: ReactNode }) {
  return (
    <span className="flex min-h-11 min-w-0 flex-1 items-center bg-paper px-3 font-label text-spine font-bold text-ink md:flex-col md:justify-end md:px-2 md:py-4">
      <span className="md:max-h-full md:rotate-180 md:[writing-mode:vertical-rl]">{children}</span>
    </span>
  );
}

/*
 * One binder on the shelf, and the link to its function's page. From md it
 * stands, its label up the spine and the hole near the foot, on the shelf's
 * black board, with the sectors where its work repeats on the shelf-edge
 * label under it; below md it lies flat in the stack, its label across it,
 * the hole at its end and the sectors under it. A reader's hand pulls it a
 * little off the shelf. `order` is its turn in the home page's entrance,
 * which brings the binder down onto the board; the board and its label
 * stay put.
 */
export function ShelfBinder({
  binder,
  href,
  order,
  caption,
  children,
}: {
  binder: Binder;
  href: string;
  order: number;
  caption: ReactNode;
  children: ReactNode;
}) {
  const style = { "--shelve-delay": `${0.15 + order * 0.09}s` } as CSSProperties;
  return (
    <li className="flex min-w-0 flex-col md:flex-1">
      <div className="motion-safe:animate-shelve md:px-[3px]" style={style}>
        <Link
          className={cn(
            "group flex gap-2.5 p-2 no-underline transition-transform duration-300 ease-settle",
            "max-md:items-center",
            "md:h-[clamp(18rem,25vw,23rem)] md:flex-col md:px-2.5 md:pt-6 md:pb-5 md:hover:-translate-y-3 md:focus-visible:-translate-y-3",
            binderFill[binder],
          )}
          href={href}
        >
          <SpineLabel>{children}</SpineLabel>
          <FingerHole className="size-9 md:mx-auto md:mt-6 md:size-[clamp(2.25rem,3vw,2.75rem)]" />
        </Link>
      </div>
      <span aria-hidden="true" className="hidden h-2.5 bg-ink md:block" />
      <span className="pt-2 pb-1 text-small text-prose md:px-1 md:pt-3">{caption}</span>
    </li>
  );
}

/*
 * The binder lying flat across the top of its function's page: the colour
 * full width, the label window with the function's name, and the hole at
 * its end. It names the page's function, so it is a label, not a heading.
 */
export function BinderBand({ binder, children }: { binder: Binder; children: ReactNode }) {
  return (
    <div className={cn("py-2.5", binderFill[binder])} data-binder={binder}>
      <div className="wrap flex items-center gap-3">
        <span className="flex min-h-11 flex-1 items-center bg-paper px-3 font-label text-spine font-bold text-ink">
          {children}
        </span>
        <FingerHole className="size-9" />
      </div>
    </div>
  );
}

/* A small square of a binder's colour, beside its name in a list. */
export function BinderTab({ binder, className }: { binder: Binder; className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-3 shrink-0", binderFill[binder], className)} />;
}
