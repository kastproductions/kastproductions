/*
 * How a reader reaches us, read off the export, in both languages.
 *
 * Two things have to hold that no page's source shows. Every page a reader
 * can land on leads to the contact page in its language, because a page
 * nothing links to is one a crawler finds last and a reader never. And the
 * contact page prints who the reader is writing to: a buyer checks the
 * company before handing over documents, and a fact dropped in a refactor is
 * a defect nothing else in the suite would notice.
 *
 * Nothing here pins page copy. The facts and the hrefs come out of the
 * content module, so an edit there is checked as written.
 */
import { expect, test } from "bun:test";
import {
  company,
  contactEmail,
  contactPage,
  contactSubject,
  locales,
  location,
  mailtoFor,
  trialHref,
} from "../src/content";
import { decodeEntities, everyPage, fileFor, localeOf, mainOf, readExport } from "./export";

for (const file of everyPage) {
  test(`${file} links the contact page from its footer`, () => {
    const found = /<footer[^>]*>([\s\S]*?)<\/footer>/.exec(readExport(file));
    if (!found) {
      throw new Error(`${file} emits no footer.`);
    }
    expect(found[1]).toContain(`href="${contactPage[localeOf(file)].path}"`);
  });
}

for (const locale of locales) {
  const file = fileFor(contactPage[locale].path);

  test(`the ${locale} contact page prints who a reader is writing to`, () => {
    const main = decodeEntities(mainOf(file));

    /* The legal identity a buyer checks against the register, and the city
     * the founder works from, which is not the registered address. */
    for (const fact of [
      company.legalName,
      company.registrationCode,
      company.vatNumber,
      company.registeredAddress[locale],
      location.city,
    ]) {
      expect(main).toContain(fact);
    }
  });

  test(`the ${locale} contact page offers the trial and writes with its own subject`, () => {
    /* The trial is the one action. A plain mail from this page names the
     * page in its subject, so it is counted under the contact page and its
     * first line says so; a mailto with another subject, or with none, would
     * count it somewhere else. */
    const hrefs = [...mainOf(file).matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)]
      .map(([, href]) => decodeEntities(href))
      .filter((href) => href.startsWith(`mailto:${contactEmail}`));
    expect(hrefs).toContain(trialHref(locale));
    const plain = hrefs.filter((href) => href !== trialHref(locale));
    expect(plain.length).toBeGreaterThan(0);
    for (const href of plain) {
      expect(href).toBe(mailtoFor(contactSubject[locale]));
    }
  });
}

for (const locale of locales) {
  test(`the ${locale} contact page lists every section in its contents`, () => {
    /* The contact page is set as a document, like the legal pages: a
     * contents list beside a reading column. */
    const main = mainOf(fileFor(contactPage[locale].path));
    const contents = /<nav\b[^>]*>([\s\S]*?)<\/nav>/.exec(main)?.[1] ?? "";
    const ids = [...main.matchAll(/<h2\b[^>]*\sid="([^"]*)"/g)].map(([, id]) => id);
    expect(ids.length).toBeGreaterThan(1);
    for (const id of ids) expect(contents).toContain(`href="#${id}"`);
  });
}
