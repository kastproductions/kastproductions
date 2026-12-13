/*
 * The header and the footer every page shares, read in buyer words.
 *
 * CONTEXT.md lists the words the site avoids: the old offer's ("door",
 * "standing agent") and the ones that sell software instead of finished work
 * ("solution", "platform", "subscription", "pilot", "bot"). A buyer reads the
 * header and the footer on every page, so a term there costs a reader on
 * every page at once. The terms are written here, not read from the source,
 * so a sentence that slips back into that vocabulary fails.
 */
import { expect, test } from "bun:test";
import { decodeEntities, everyPage, readExport } from "./export";

const internal =
  /\bdoors?\b|\bstanding agents?\b|\bsolutions?\b|\bplatforms?\b|\bsubscriptions?\b|\bpilots?\b|\bbots?\b|\bsprendim\p{L}*|\bplatform\p{L}*|\bprenumerat\p{L}*/iu;

/* The text of the one element with this tag, as a reader hears it. */
function textOf(file: string, tag: "header" | "footer"): string {
  const found = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`).exec(readExport(file));
  if (!found) {
    throw new Error(`${file} emits no ${tag}.`);
  }
  return decodeEntities(found[1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
}

for (const file of everyPage) {
  test(`${file}: the header and the footer use no internal term`, () => {
    expect(textOf(file, "header")).not.toMatch(internal);
    expect(textOf(file, "footer")).not.toMatch(internal);
  });
}
