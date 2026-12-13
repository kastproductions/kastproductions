/*
 * The page that says who answers for the work, in both languages.
 *
 * Three things have to hold that no source file shows. The founder node the
 * layouts state on every route has to point at this page in the route's
 * language, because a crawler that follows the node lands where the founder
 * is described. The page has to print the founder, every client and every
 * reference as the content module holds them: the quotes are the one block
 * of copy on the site the owner may not edit, and a word lost in a refactor
 * would be an edit nobody made on purpose. And every page a reader can land
 * on has to lead here, because the buyer who wants to know who checks the
 * work is on whichever page brought them in.
 *
 * Every assertion reads the emitted export. The facts come out of the
 * content module, so an edit there is checked as written.
 */
import { expect, test } from "bun:test";
import { aboutPage, clients, founder, homeOf, locales, pageUrl, references } from "../src/content";
import {
  decodeEntities,
  everyPage,
  fileFor,
  graphNodes,
  localeOf,
  mainOf,
  readExport,
  siteUrl,
} from "./export";

const founderId = `${siteUrl}/#founder`;

for (const file of everyPage) {
  test(`${file} links the about page in its language from its header`, () => {
    const found = /<header[^>]*>([\s\S]*?)<\/header>/.exec(readExport(file));
    if (!found) {
      throw new Error(`${file} emits no header.`);
    }
    expect(found[1]).toContain(`href="${aboutPage[localeOf(file)].path}"`);
  });
}

for (const locale of locales) {
  const file = fileFor(aboutPage[locale].path);

  test(`the founder node on the ${locale} pages points at the ${locale} about page`, () => {
    const person = graphNodes(readExport(fileFor(homeOf(locale).path))).find(
      (node) => node["@id"] === founderId,
    );
    if (!person) {
      throw new Error(`the ${locale} home page declares no ${founderId} node.`);
    }
    expect(person.url).toBe(pageUrl(aboutPage[locale].path));
  });

  test(`the ${locale} about page prints the founder, every client and every reference as written`, () => {
    const main = decodeEntities(mainOf(file));
    expect(main).toContain(founder);

    for (const client of clients) {
      expect(main).toContain(`href="${client.url}"`);
      expect(main).toContain(client.name);
    }

    for (const reference of references) {
      /* Quoted as written: the whole quote, and the name and position under it. */
      expect(main).toContain(reference.quote);
      expect(main).toContain(reference.name);
      expect(main).toContain(reference.position);
      expect(main).toContain(`src="${reference.portrait}"`);
    }
  });

  test(`every reference portrait on the ${locale} about page keeps its alt text and its size`, () => {
    /* A portrait with no size moves the quote under it when it loads, and one
     * with no alt text leaves a screen reader to read out a file name. */
    const main = decodeEntities(mainOf(file));
    const images = [...main.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);

    for (const reference of references) {
      const portrait = images.find((tag) => tag.includes(`src="${reference.portrait}"`));
      if (!portrait) {
        throw new Error(`the about page prints no portrait of ${reference.name}.`);
      }
      expect(portrait).toContain(`alt="${reference.name}, ${reference.position}"`);
      expect(portrait).toMatch(/\swidth="\d+"/);
      expect(portrait).toMatch(/\sheight="\d+"/);
    }
  });
}
