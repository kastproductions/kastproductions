import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, contactEmail, home, type Locale, location } from "@/content";
import { unfurlSize } from "./head-directives";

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
const RULE = token("rule");
const BALLPOINT = token("ballpoint");
const BINDERS = ["orders", "requests", "sales", "finance", "people", "compliance"].map((name) =>
  token(`binder-${name}`),
);

/*
 * Satori reads TTF only. Google Fonts serves a static, subset TTF when the
 * request comes from a non-browser client, so each face is fetched at build
 * time with just the glyphs the card of one language uses, at the width
 * the page sets it: Archivo wide (116) at 600 for the headline, and at its
 * normal width at 700 for the name and 500 for the line under them.
 */
async function loadFont(family: string, weight: number, text: string, width = 100): Promise<ArrayBuffer> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wdth,wght@${width},${weight}&text=${encodeURIComponent(text)}`,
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
 * six binders of the shelf beside the city and the mailbox. */
export async function unfurlCard(locale: Locale): Promise<ImageResponse> {
  const headline = home[locale].hero.heading;
  const line = `${location.city}, ${location.country[locale]}`;

  const [display, nameplate, label] = await Promise.all([
    loadFont("Archivo", 600, headline, 116),
    loadFont("Archivo", 700, brand),
    loadFont("Archivo", 500, `${line}${contactEmail}`),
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
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em" }}>
          {brand}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Archivo Wide",
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 40,
            borderBottom: `10px solid ${RULE}`,
            fontSize: 24,
            fontWeight: 500,
            color: FAINT,
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {BINDERS.map((colour) => (
              <div key={colour} style={{ display: "flex", width: 34, height: 110, backgroundColor: colour }} />
            ))}
          </div>
          <div style={{ display: "flex", flex: 1, justifyContent: "space-between", paddingBottom: 14 }}>
            <span>{line}</span>
            <span style={{ color: BALLPOINT }}>{contactEmail}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...unfurlSize,
      fonts: [
        { name: "Archivo Wide", data: display, weight: 600, style: "normal" },
        { name: "Archivo", data: nameplate, weight: 700, style: "normal" },
        { name: "Archivo", data: label, weight: 500, style: "normal" },
      ],
    },
  );
}
