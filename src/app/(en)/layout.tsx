import type { ReactNode } from "react";
import { RootDocument, siteMetadata, siteViewport } from "../root-document";
import "../globals.css";

/* The root layout of every English page, which is every page under `/en`.
 * See `src/app/root-document.tsx`. */
export const viewport = siteViewport;

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
