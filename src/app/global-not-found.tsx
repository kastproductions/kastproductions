import type { Metadata } from "next";
import Link from "next/link";
import { Actions, Band, HeroFrame, HeroTitle, Lede } from "@/components/section";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { buttonVariants } from "@/components/ui/button";
import { homePage } from "@/content";
import { RootDocument, siteMetadata, siteViewport } from "./root-document";
import "./globals.css";

/*
 * The page a wrong address lands on. Each language has its own root layout,
 * so no layout sits above both to compose a 404 from, and this file renders
 * the whole document itself (`experimental.globalNotFound` in
 * next.config.ts). A wrong address has no language of its own, so the page
 * is in the default one, Lithuanian, with one line in English beside it and
 * a way into each home page.
 *
 * It carries no canonical and no robots directive of its own: the framework
 * writes `noindex` here, and a second directive beside it would leave a
 * crawler to choose. See `tests/opengraph.test.ts`.
 */
export const metadata: Metadata = {
  ...siteMetadata("lt"),
  title: "Puslapis nerastas",
};

export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <RootDocument locale="lt">
      <SiteHeader />
      <main id="main">
        <Band flush className="min-h-[60dvh]">
          <HeroFrame>
            <HeroTitle>Šiuo adresu puslapio nėra.</HeroTitle>
            <Lede>
              Nuoroda pasenusi arba su klaida. Viskas, ką skelbiame, pasiekiama iš
              pradžios puslapio.
            </Lede>
            <Lede lang="en">
              There is no page at this address. The English pages start at the
              English home page.
            </Lede>
            <Actions>
              <Link className={buttonVariants()} href={homePage.lt.path}>
                Į pradžios puslapį
              </Link>
              <Link
                className={buttonVariants({ variant: "outline" })}
                href={homePage.en.path}
                hrefLang="en"
                lang="en"
              >
                English home page
              </Link>
            </Actions>
          </HeroFrame>
        </Band>
      </main>
      <SiteFooter />
    </RootDocument>
  );
}
