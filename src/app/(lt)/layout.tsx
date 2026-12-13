import type { ReactNode } from "react";
import { RootDocument, siteMetadata, siteViewport } from "../root-document";
import "../globals.css";

/* The root layout of every Lithuanian page, which is every page outside
 * `/en`. See `src/app/root-document.tsx`. */
export const viewport = siteViewport;

export const metadata = siteMetadata("lt");

export default function LithuanianLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="lt">{children}</RootDocument>;
}
