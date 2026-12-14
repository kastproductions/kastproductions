import Link from "next/link";
import type { ReactNode } from "react";
import {
  aboutPage,
  brand,
  chrome,
  company,
  contactEmail,
  contactPage,
  defaultLocale,
  homeOf,
  legalPages,
  type Locale,
  location,
  type PageRecord,
  trial,
  trialHref,
  workPageList,
} from "@/content";
import { BinderTab } from "@/components/binder";
import { MobileNav } from "@/components/mobile-nav";
import { Actions, PullLink } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The header and the footer every page shares, in the page's language. A
 * page passes its record; the page a wrong address lands on passes none and
 * gets the default language, with the switch leading to the English home
 * page.
 *
 * The header carries the name, the pages a buyer asks for before writing,
 * the switch to the same page in the other language, and the trial. On a
 * narrow screen the links fold into a sheet (`MobileNav`); the wide header's
 * links are in the HTML either way, so a crawler reads them whether or not
 * the sheet ever opens.
 */
type Chrome = { page?: PageRecord };

/* The language a chrome is drawn in, and where its switch leads. */
function placeOf(page: PageRecord | undefined): { locale: Locale; path?: string; twin: string } {
  if (page) return { locale: page.locale, path: page.path, twin: page.twin };
  return { locale: defaultLocale, twin: homeOf(defaultLocale).twin };
}

/* The other language, which the switch names in its own words. */
const otherLocale = (locale: Locale): Locale => (locale === "lt" ? "en" : "lt");

/* The pages the header links, after the name. */
const navPages = [aboutPage, contactPage];

/* The nameplate: the name, set as a word, leading to the home page of the
 * reader's language. */
function Brand({ locale, path }: { locale: Locale; path?: string }) {
  const home = homeOf(locale).path;
  return (
    <Link
      className="inline-flex min-h-11 shrink-0 items-center text-lede font-semibold tracking-[-0.025em] no-underline"
      href={home}
      prefetch={path === home ? false : undefined}
    >
      <span translate="no">{brand}</span>
    </Link>
  );
}

function PageLink({
  current,
  href,
  className,
  children,
}: {
  current?: string;
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const here = current === href;
  return (
    <Link
      aria-current={here ? "page" : undefined}
      className={className}
      href={href}
      prefetch={here ? false : undefined}
    >
      {children}
    </Link>
  );
}

/* The link to the same page in the other language. It is a plain anchor:
 * each language has its own root layout, so the move is a full page load
 * either way. It states the language it leads to, in that language. */
function LanguageSwitch({
  locale,
  twin,
  className,
}: {
  locale: Locale;
  twin: string;
  className?: string;
}) {
  const other = otherLocale(locale);
  return (
    <a
      className={className}
      href={twin}
      hrefLang={other}
      lang={other}
    >
      {chrome[locale].switchLabel}
    </a>
  );
}

const headerLinkClass =
  "inline-flex min-h-11 items-center text-note font-medium whitespace-nowrap text-ink no-underline underline-offset-[0.45em] hover:underline hover:decoration-1 aria-[current=page]:underline aria-[current=page]:decoration-2";

const sheetLinkClass =
  "block border-b border-rule py-4 text-title font-semibold no-underline aria-[current=page]:underline";

export function SiteHeader({ page }: Chrome) {
  const { locale, path, twin } = placeOf(page);
  const words = chrome[locale];
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <div className="wrap flex min-h-16 items-center gap-3 md:gap-7 lg:gap-9">
        <Brand locale={locale} path={path} />

        <nav aria-label={words.pages} className="ml-auto hidden items-center gap-6 md:flex lg:gap-8">
          {navPages.map((pair) => (
            <PageLink className={headerLinkClass} current={path} href={pair[locale].path} key={pair[locale].path}>
              {pair[locale].name}
            </PageLink>
          ))}
          <LanguageSwitch className={headerLinkClass} locale={locale} twin={twin} />
        </nav>

        {/* On the narrowest screens the trial button gives way to the menu
         * button, which holds the same action. "Nemokamas bandymas" needs
         * about 28rem of header beside the name and the menu, so both
         * languages hand it over below that width. */}
        <div className="ml-auto inline-flex shrink-0 items-center md:ml-0">
          <a
            className={cn(buttonVariants({ size: "sm", variant: "outline" }), "max-md:px-3 max-[28rem]:hidden")}
            href={trialHref(locale)}
          >
            {trial[locale].ctaShort}
          </a>
        </div>

        <MobileNav label={words.menu}>
          {navPages.map((pair) => (
            <PageLink className={sheetLinkClass} current={path} href={pair[locale].path} key={pair[locale].path}>
              {pair[locale].name}
            </PageLink>
          ))}
          <LanguageSwitch className={sheetLinkClass} locale={locale} twin={twin} />
          <Actions className="mt-6 *:flex-1">
            <a className={buttonVariants()} href={trialHref(locale)}>
              {trial[locale].cta}
            </a>
          </Actions>
        </MobileNav>
      </div>
    </header>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("md:col-span-4 lg:col-span-2", className)}>
      <h2 className="mb-4 text-note font-medium text-faint">{title}</h2>
      <ul className="grid gap-1 text-ink [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:text-body [&_a]:no-underline [&_a]:underline-offset-[0.3em] [&_a:hover]:underline [&_a[aria-current=page]]:underline">
        {children}
      </ul>
    </div>
  );
}

export function SiteFooter({ page }: Chrome) {
  const { locale, path } = placeOf(page);
  const words = chrome[locale];
  const work = workPageList.map((entry) => ({ record: entry.record[locale], binder: entry.workFunction.binder }));
  return (
    <footer className="border-t border-rule pt-[clamp(3rem,6vw,4.5rem)] pb-8" id="contact">
      <div className="wrap grid-page gap-y-12">
        <div className="flex flex-col items-start gap-4 md:col-span-12 lg:col-span-5">
          <Brand locale={locale} path={path} />
          <p className="max-w-[38ch] text-body text-prose">{words.tagline}</p>
          <PullLink href={`mailto:${contactEmail}`}>{contactEmail}</PullLink>
        </div>

        {work.length > 0 ? (
          <FooterColumn className="lg:col-span-3" title={words.work}>
            {work.map(({ record, binder }) => (
              <li className="flex items-center gap-2.5" key={record.path}>
                <BinderTab binder={binder} />
                <PageLink current={path} href={record.path}>
                  {record.name}
                </PageLink>
              </li>
            ))}
          </FooterColumn>
        ) : null}

        <FooterColumn title={words.company}>
          {navPages.map((pair) => (
            <li key={pair[locale].path}>
              <PageLink current={path} href={pair[locale].path}>
                {pair[locale].name}
              </PageLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={words.legal}>
          {legalPages.map((pair) => (
            <li key={pair[locale].path}>
              <PageLink current={path} href={pair[locale].path}>
                {pair[locale].name}
              </PageLink>
            </li>
          ))}
        </FooterColumn>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-rule pt-5 text-note text-faint">
          <span>{company.legalName}</span>
          <span>
            {location.city}, {location.country[locale]}
          </span>
          <span className="sm:ml-auto">
            {words.registration}&nbsp;<span translate="no">{company.registrationCode}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
