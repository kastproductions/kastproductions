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
import { company, contactEmail, imprintPage, legalPages, locales, privacyPage } from "../src/content";
import { decodeEntities, everyPage, fileFor, localeOf, mainOf, readExport } from "./export";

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
