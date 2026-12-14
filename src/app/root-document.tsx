import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@/components/analytics";
import { brand, chrome, founder, founderHandle, homeOf, type Locale, siteUrl } from "@/content";
import { cn } from "@/lib/utils";
import { graphHtml, siteNodes } from "./structured-data";
import { paper } from "./theme";

/*
 * What both languages' root layouts share. Each language has a root layout
 * of its own, in the route groups `(lt)` and `(en)`, because the root layout
 * is the one place `<html lang>` is written and a static export has no
 * runtime to choose it per request (ADR-0009). Everything else the two
 * layouts write is here, so they differ in the language and nothing else.
 *
 * The one family of the Shelf theme (ADR-0013), Archivo, on its --font-*
 * variable: globals.css maps it onto Tailwind's font-sans, font-heading and
 * font-label, which set it at three widths from the same file. next/font
 * self-hosts it, so no request leaves for Google at runtime, and loads the
 * Latin Extended subset for the Lithuanian letters (ą, č, ę, ė, į, š, ų, ū,
 * ž). It loads `swap` with a size-adjusted fallback, which keeps the hero
 * from moving when the font arrives after the first paint, and as a variable
 * font with its width axis, so every weight and width comes from one file
 * per subset.
 */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

export const siteViewport: Viewport = {
  themeColor: paper,
  width: "device-width",
  initialScale: 1,
};

/*
 * Site-wide defaults for one language. Every page states its own title,
 * description, canonical URL, alternates and unfurl fields through
 * `pageMetadata`, so what is left here is what holds for the whole site.
 * Robots stays out: the not-found route would inherit it, and an
 * `index, follow` there would sit next to the `noindex` the route emits.
 */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: homeOf(locale).title,
      template: `%s | ${brand}`,
    },
    description: homeOf(locale).description,
    applicationName: brand,
    authors: [{ name: founder, url: siteUrl }],
    creator: founder,
    publisher: brand,
    category: "business",
    twitter: {
      card: "summary_large_image",
      creator: founderHandle,
    },
    formatDetection: {
      telephone: false,
    },
  };
}

/* The document both root layouts render: the language, the fonts, the skip
 * link, the page, the site-wide graph and the analytics. */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={cn(archivo.variable)}>
      <body>
        {/* The first stop of the Tab key: a slip that drops in from above the
         * viewport when it takes focus. */}
        <a
          className="fixed top-4 left-4 z-100 -translate-y-[160%] bg-foreground px-4 py-3 text-note font-medium text-background no-underline transition-transform duration-200 ease-settle focus:translate-y-0"
          href="#main"
        >
          {chrome[locale].skip}
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: graphHtml(siteNodes(locale)) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
