/*
 * The three pages a buyer reads before writing: what the site collects,
 * what the service is, and who the company is, in both languages.
 *
 * Three things have to hold that no page's source shows. Every page a reader
 * can land on has to offer the way to all three in its own language, because
 * a reader looks for them from wherever they arrived. The imprint has to
 * print every register fact the content module holds, in each language: a
 * detail dropped in a refactor is a legal defect rather than a copy change,
 * and nothing else in the suite would notice. And the privacy page has to
 * give the mailbox, because a page that says how to ask for deletion and
 * gives no address answers nobody.
 *
 * Every assertion reads the emitted export. Nothing here pins page copy: the
 * facts come out of the content module, so an edit there is checked as
 * written.
 */
import { expect, test } from "bun:test";
import {
  company,
  contactEmail,
  imprintPage,
  legalPages,
  locales,
  privacyPage,
  termsPage,
} from "../src/content";
import {
  decodeEntities,
  everyPage,
  fileFor,
  indexableRoutes,
  localeOf,
  mainOf,
  readExport,
} from "./export";

for (const file of everyPage) {
  test(`${file} links every legal page in its language from its footer`, () => {
    const found = /<footer[^>]*>([\s\S]*?)<\/footer>/.exec(readExport(file));
    if (!found) {
      throw new Error(`${file} emits no footer.`);
    }

    for (const page of legalPages) {
      /* Reached from anywhere, including the page a wrong address lands on. */
      expect(found[1]).toContain(`href="${page[localeOf(file)].path}"`);
    }
  });
}

for (const locale of locales) {
  test(`the ${locale} imprint prints every register fact the content module holds`, () => {
    const imprint = decodeEntities(mainOf(fileFor(imprintPage[locale].path)));

    for (const [field, value] of Object.entries(company)) {
      /* A fact that reads differently in each language is held once per
       * language; the rest is written once. */
      const fact = typeof value === "string" ? value : value[locale];
      if (!imprint.includes(fact)) {
        throw new Error(`the ${locale} imprint states no ${field}; the register holds "${fact}".`);
      }
    }

    /* The company is reachable, which is half of what an imprint is for. */
    expect(imprint).toContain(`mailto:${contactEmail}`);
  });

  test(`the ${locale} privacy page gives the mailbox as the way to ask`, () => {
    expect(decodeEntities(mainOf(fileFor(privacyPage[locale].path)))).toContain(
      `mailto:${contactEmail}`,
    );
  });
}

for (const locale of locales) {
  test(`the ${locale} terms and privacy page lead to each other in their language`, () => {
    /* The terms send a reader to the privacy page for how documents are
     * processed, and the privacy page sends them back to the terms that
     * govern the work; a link into the other language loses the reader. */
    const links = (path: string) =>
      [...mainOf(fileFor(path)).matchAll(/\shref="([^"]*)"/g)].map(([, href]) => href);
    expect(links(termsPage[locale].path)).toContain(privacyPage[locale].path);
    expect(links(privacyPage[locale].path)).toContain(termsPage[locale].path);
  });

  test(`the ${locale} terms and privacy page print the day their copy last changed`, () => {
    /* The date under a legal text is the record's date, so a reader and a
     * crawler read the same day. */
    for (const page of [termsPage[locale], privacyPage[locale]]) {
      /* HTML attribute names are case-blind, and React writes `dateTime`. */
      expect(mainOf(fileFor(page.path))).toMatch(new RegExp(`datetime="${page.date}"`, "i"));
    }
  });
}

test("no page claims a certification, insurance cover or a review note", () => {
  /* The offer makes no claim it cannot show (PRODUCT.md): no certificate, no
   * standard it is audited against, no insurance cover. The words are narrow
   * on purpose: insurance claims intake is a kind of work, and a certificate
   * of origin is a document the work handles. And the note that asks the
   * owner to review a legal text lives in the content module, never on a
   * page. */
  const claim =
    /\bcertified\b|\bcertification\b|sertifikuot|sertifikavim|\bISO\s?(?:27001|9001)\b|\bSOC\s?2\b|GDPR[- ]compliant|atitinka BDAR|indemnity|liability insurance|insured\b|atsakomybės draudim|OWNER REVIEW/i;
  for (const route of indexableRoutes) {
    const text = decodeEntities(mainOf(route.file).replace(/<[^>]+>/g, " "));
    expect({ path: route.path, claim: claim.exec(text)?.[0] ?? null }).toEqual({
      path: route.path,
      claim: null,
    });
  }
});

/* The pages set as a document: a contents list beside a reading column.
 * Every section of the text is linked from the contents, so a reader who
 * came to check one thing finds it. */
for (const locale of locales) {
  for (const page of [privacyPage[locale], termsPage[locale]]) {
    test(`${page.path} lists every section of its text in its contents`, () => {
      const main = mainOf(fileFor(page.path));
      const contents = /<nav\b[^>]*>([\s\S]*?)<\/nav>/.exec(main)?.[1] ?? "";
      const ids = [...main.matchAll(/<h2\b[^>]*\sid="([^"]*)"/g)].map(([, id]) => id);
      expect(ids.length).toBeGreaterThan(1);
      for (const id of ids) expect(contents).toContain(`href="#${id}"`);
    });
  }
}
