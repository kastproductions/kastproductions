import { unfurlCard } from "../../unfurl-card";

/* The card every Lithuanian page unfurls with, written to `out/unfurl.png`.
 * The drawing, and why this is a route handler and not the
 * `opengraph-image` convention, is in `src/app/unfurl-card.tsx`. */
export const dynamic = "force-static";

export function GET() {
  return unfurlCard("lt");
}
