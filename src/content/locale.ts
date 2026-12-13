/*
 * The two languages the site is written in (ADR-0009): Lithuanian at the
 * root, English under /en. Every word a reader sees exists once per language
 * under the same key, and `localized` is how the content module writes it:
 * the Lithuanian copy fixes the shape, and the English copy must match it
 * key for key, so a missing translation fails the type check and not a
 * reader.
 */
export const locales = ["lt", "en"] as const;

export type Locale = (typeof locales)[number];

/* The language a reader gets at the bare domain, and the one `x-default`
 * names for a searcher whose language is neither. */
export const defaultLocale: Locale = "lt";

/* One value per language. */
export type Localized<T> = { readonly [L in Locale]: T };

/*
 * Words in both languages. `T` is read off the Lithuanian copy alone, so
 * the English copy cannot drop a key or add one of its own:
 *
 *   localized({ lt: { cta: "Pradėti" }, en: { cta: "Start" } })
 */
export function localized<T>(copy: { lt: T; en: NoInfer<T> }): Localized<T> {
  return copy;
}

/* The locale as Open Graph spells it: a language and a region, joined by an
 * underscore. English is British English. */
export const openGraphLocale: Localized<string> = { lt: "lt_LT", en: "en_GB" };
