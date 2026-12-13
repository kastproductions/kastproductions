import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, contactEmail, home, type Locale, location } from "@/content";

/*
 * The card a link to this site unfurls with, drawn once per language and
 * written at build time to `out/unfurl.png` (Lithuanian) and
 * `out/en/unfurl.png` (English) by the two route handlers in the language
 * route groups. The card states the sentence that language's home page
 * leads with, so a link preview and the page a reader lands on cannot say
 * two different things, or say them in two languages.
 *
 * Why route handlers and not the `opengraph-image` file convention: inside
 * a route group, Next.js appends a hash of the group's path to a metadata
 * route (`/opengraph-image-35zfd1`), and each language's pages live in a
 * route group (ADR-0009). A path with `.png` on the end is also served as an
 * image by its extension on a static host, so `vercel.json` needs no
 * `Content-Type` header for it. `pageMetadata` in `head-directives.ts` names
 * the card of a page's language.
 */
const unfurlSize = { width: 1200, height: 630 };

/*
 * The page's own tokens, read from globals.css at build time. A preview that
 * drifts from the site it links to is a broken promise before a reader has
 * clicked, so the card states no colour of its own.
 */
const stylesheet = await readFile(join(process.cwd(), "src/app/globals.css"), "utf8");
const rootBlock = stylesheet.match(/:root\s*\{([^}]*)\}/)?.[1] ?? "";
const declared = new Map(
  [...rootBlock.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
);

function token(name: string): string {
  const value = declared.get(name);
  if (!value) throw new Error(`unfurl-card: globals.css declares no --${name} in :root`);
  const reference = value.match(/^var\(--([\w-]+)\)$/)?.[1];
  if (reference) return token(reference);
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`unfurl-card: --${name} is not a hex colour: ${value}`);
  }
  return value;
}

const PAPER = token("paper");
const INK = token("ink");
const FAINT = token("faint");
const LINE_COLOUR = token("line");
const SIGNAL = token("signal-foreground");

/*
 * Satori reads TTF only. Google Fonts serves a static, subset TTF when the
 * request comes from a non-browser client, so each face is fetched at build
 * time with just the glyphs the card of one language uses. The faces and
 * weights are the page's own: Newsreader 500 for the headline, Schibsted
 * Grotesk 700 for the name and 500 for the line under them.
 */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`,
  ).then((response) => response.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) {
    throw new Error(`unfurl-card: Google Fonts returned no TTF source for ${family} ${weight}`);
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`unfurl-card: ${response.status} fetching ${family} ${weight}`);
  }
  return response.arrayBuffer();
}

/* The card of one language: the brand, the home page's heading, and the
 * city and the mailbox under a rule. */
export async function unfurlCard(locale: Locale): Promise<ImageResponse> {
  const headline = home[locale].hero.heading;
  const line = `${location.city}, ${location.country[locale]}`;

  const [display, nameplate, label] = await Promise.all([
    loadFont("Newsreader", 500, headline),
    loadFont("Schibsted Grotesk", 700, brand),
    loadFont("Schibsted Grotesk", 500, `${line}${contactEmail}`),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: PAPER,
          color: INK,
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em" }}>
          {brand}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontSize: 88,
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: "-0.018em",
            maxWidth: 960,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: `2px solid ${LINE_COLOUR}`,
            fontSize: 24,
            fontWeight: 500,
            color: FAINT,
          }}
        >
          <span>{line}</span>
          <span style={{ color: SIGNAL }}>{contactEmail}</span>
        </div>
      </div>
    ),
    {
      ...unfurlSize,
      fonts: [
        { name: "Newsreader", data: display, weight: 500, style: "normal" },
        { name: "Schibsted Grotesk", data: nameplate, weight: 700, style: "normal" },
        { name: "Schibsted Grotesk", data: label, weight: 500, style: "normal" },
      ],
    },
  );
}
