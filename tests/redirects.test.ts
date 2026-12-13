/*
 * Every URL the old site served keeps working (ADR-0008). A link someone
 * saved or shared to a retired page has to land on a page that exists, with a
 * permanent redirect, so a search engine moves what it knew of the old URL
 * to the new one.
 *
 * The retired paths are written here, from the spec's list, rather than read
 * from `vercel.json`: a redirect dropped from that file is the fault this
 * catches, and a test that read the list from the file would lose the path
 * with it. Each destination is read against the export, so a redirect to a
 * page that is not built fails too.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "bun:test";
import { exportRoot } from "./export";

type Redirect = { source: string; destination: string; permanent?: boolean };

const config = JSON.parse(readFileSync(join(import.meta.dir, "..", "vercel.json"), "utf8")) as {
  redirects: Redirect[];
};

/* The old offer's pages, the old English pages, and the two addresses the
 * unfurl image used to have, which scrapers keep in their caches. */
const retired = [
  "/custom",
  "/standing-agents",
  "/backlog",
  "/issue-to-pull-request",
  "/slack",
  "/eval-suite",
  "/work",
  "/failed-payment-recovery",
  "/content-publishing",
  "/social-scheduling",
  "/support-ticket-triage",
  "/shopify-operations",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/imprint",
  "/og.png",
  "/opengraph-image",
];

/* The file the export serves for a path, or `undefined` where it has none.
 * A page is `<path>.html` (the root is `index.html`); a file with an
 * extension of its own, such as the unfurl image, is the path itself. */
function builtFile(path: string): string | undefined {
  const bare = path.split(/[?#]/)[0];
  const candidates =
    bare === "/" ? ["index.html"] : [`${bare.slice(1)}.html`, bare.slice(1)];
  return candidates.find((file) => existsSync(join(exportRoot, file)));
}

for (const path of retired) {
  test(`${path} redirects permanently to a built page`, () => {
    const found = config.redirects.filter((redirect) => redirect.source === path);
    expect(found).toHaveLength(1);
    expect(found[0].permanent).toBe(true);
    expect({ destination: found[0].destination, built: builtFile(found[0].destination) !== undefined })
      .toEqual({ destination: found[0].destination, built: true });
  });

  test(`${path} is not also a page`, () => {
    /* A host serves the redirect before the file, so a page left at a
     * retired path is a page nobody can reach. */
    expect(builtFile(path)).toBeUndefined();
  });
}

test("every redirect lands on a built page", () => {
  for (const redirect of config.redirects) {
    expect({ redirect, built: builtFile(redirect.destination) !== undefined }).toEqual({
      redirect,
      built: true,
    });
  }
});
