/*
 * Who speaks on the site: the company, never one person.
 *
 * The owner, 2026-12-14: a site written as "I check, I reply" reads as a
 * one-person company, and that costs trust. Every page speaks as
 * KastProductions ("we" / "mes"), in both languages, and no page says the
 * company is one person. The founder is still named where that is a fact
 * (the about page, the register entry, the references about him), in the
 * third person.
 *
 * What a page quotes is not its own voice, so two things are left out of
 * the reading: a blockquote (the references, quoted as written) and an
 * example (`data-example`, whose made-up customers write "Kur mano siunta?").
 * The rest of the page's main, its header and footer, its title and its
 * description are read. The
 * words are written here, not read from the source, so a sentence that
 * slips back into the first person singular fails.
 *
 * Lithuanian drops the pronoun ("Atsakau per vieną darbo dieną"), so the
 * Lithuanian list holds the pronouns and the first-person verbs the copy
 * used, and the singular participles that make the speaker one man
 * ("grąžindamas", "atiduodamas").
 */
import { expect, test } from "bun:test";
import { decodeEntities, documentTitles, everyPage, localeOf, mainOf, metaContents, readExport } from "./export";

const firstPerson = {
  en: /(?<![\p{L}’'])(?:I|I’m|I'm|I’ll|I'll|I’ve|I've|I’d|I'd|me|my|mine|myself)(?![\p{L}’'])/u,
  lt: /(?<!\p{L})(?:aš|man|mane|manęs|mano|manimi|esu|dirbu|dirbau|kūriau|patikrinu|tikrinu|patikrinsiu|atsakau|atsakysiu|nustatau|naudoju|nenaudoju|įdiegiu|nenurodau|neparduodu|grąžinu|perduodu|ištaisysiu|pakeisiu|galiu|grąžindamas|atiduodamas)(?!\p{L})/iu,
};

const onePerson = {
  en: /one-person|one founder|run by one|on my own|I alone|sole trader/i,
  lt: /vieno žmogaus|vienas įkūrėjas|vienas žmogus atsako|dirbu vienas/i,
};

/* The words a reader reads as the page's own: the main without its quotes
 * and examples, the header and the footer, and the title and description
 * in the head. */
function ownWords(file: string): string {
  const document = readExport(file);
  const chrome = ["header", "footer"].map(
    (tag) => new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`).exec(document)?.[1] ?? "",
  );
  const main = mainOf(file)
    .replace(/<blockquote\b[\s\S]*?<\/blockquote>/g, " ")
    .replace(/<figure\b[^>]*\sdata-example\b[\s\S]*?<\/figure>/g, " ");
  const head = [...documentTitles(document), ...metaContents(document, "description")];
  const text = [...chrome, main].join(" ").replace(/<[^>]+>/g, " ");
  return decodeEntities([...head, text].join(" ")).replace(/\s+/g, " ");
}

for (const file of everyPage) {
  const locale = localeOf(file);

  test(`${file} speaks as the company, not in the first person singular`, () => {
    expect(firstPerson[locale].exec(ownWords(file))?.[0] ?? null).toBeNull();
  });

  test(`${file} never says the company is one person`, () => {
    expect(onePerson[locale].exec(ownWords(file))?.[0] ?? null).toBeNull();
  });
}
