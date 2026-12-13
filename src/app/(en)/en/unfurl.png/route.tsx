import { unfurlCard } from "../../../unfurl-card";

/* The card every English page unfurls with, written to
 * `out/en/unfurl.png`. The drawing is in `src/app/unfurl-card.tsx`. */
export const dynamic = "force-static";

export function GET() {
  return unfurlCard("en");
}
