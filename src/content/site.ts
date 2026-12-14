import { type Locale, localized } from "./locale";

/* ---------------------------------------------------------------------------
 * Site-wide facts
 *
 * What does not change with the language is written once here: the brand,
 * the mailbox, the founder, the register entry, the client list and the
 * references. What a reader sees on every page in both languages (the trial
 * action and the words of the header and the footer) sits beside them,
 * once per language under the same key.
 * ------------------------------------------------------------------------- */

export const brand = "KastProductions";
export const siteUrl = "https://www.kastproductions.com";
export const contactEmail = "hello@kastproductions.com";

/* Every call to action is a mailto, because the site is a static export with
 * no runtime. The subject names the page's work (or the trial, where a page
 * has no work), so it is both what a click is counted under in the
 * analytics and the first line we read. */
export const mailtoFor = (subject: string, body?: string) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

export const founder = "Karolis Stulgys";
/* Who checks every result, as the site names it on a checker's line, in a
 * signature row and in every example document: the company, never one
 * person (`.scratch/company-voice`). The founder is named where a named
 * person is a fact: the about page, the register entry, the references. */
export const checker = brand;
/* Public profiles that link back to this site. Search engines use them to tie the founder to the brand. */
export const founderProfiles = ["https://github.com/kstulgys", "https://x.com/imkarolis"];
/* The company's own public profiles, as opposed to the founder's. A crawler
 * reads them to corroborate that the company exists outside this website. */
export const companyProfiles = ["https://github.com/kastproductions"];
export const founderHandle = "@imkarolis";
export const location = {
  city: "Vilnius",
  country: localized({ lt: "Lietuva", en: "Lithuania" }),
  countryCode: "LT",
};

/* The company as the Lithuanian register of legal entities holds it. The
 * imprint prints these six lines in each language, and `contactEmail` under
 * them so a reader who has checked us can write; nothing else goes on that
 * page. Read from the register entry at
 * https://rekvizitai.vz.lt/en/company/kast_productions/, and edited only
 * when the register changes. A line that reads differently in English (the
 * legal form explained, the country named) is written in both languages.
 *
 * The registered address is not `location`. `location` is Vilnius, where
 * the founder works; the register holds the address below, and an imprint
 * states the one a reader is checking against the register. */
export const company = {
  legalName: "Kast productions, MB",
  legalForm: localized({
    lt: "Mažoji bendrija",
    en: "mažoji bendrija, a Lithuanian small partnership",
  }),
  registrationCode: "305830693",
  vatNumber: "LT100020218411",
  registeredAddress: localized({
    lt: "Mokyklos g. 13, Verstaminų k., Lazdijų r., Lietuva",
    en: "Mokyklos g. 13, Verstaminų k., Lazdijų r., Lithuania",
  }),
  /* The one person the register names, who is also the founder above. */
  director: founder,
};

/* What each line of `company` is called, in each language: the imprint and
 * the contact page print the register entry under these labels. */
export const registerLabels = localized({
  lt: {
    legalName: "Pavadinimas",
    legalForm: "Teisinė forma",
    registrationCode: "Įmonės kodas",
    vatNumber: "PVM mokėtojo kodas",
    registeredAddress: "Registracijos adresas",
    director: "Vadovas",
    email: "El. paštas",
  },
  en: {
    legalName: "Legal name",
    legalForm: "Legal form",
    registrationCode: "Registration code",
    vatNumber: "VAT number",
    registeredAddress: "Registered address",
    director: "Director",
    email: "Email",
  },
});

/* The seventeen companies the founder built software for, across four
 * continents, before this offer. They show the founder's background; they are not
 * clients of this service, and a page that prints them says so. */
export const clients = [
  { name: "Trustpilot", url: "https://www.trustpilot.com/" },
  { name: "Volkswagen Financial Services", url: "https://www.vwfs.com/" },
  { name: "An Post", url: "https://www.anpost.com/" },
  { name: "Irish Life", url: "https://www.irishlife.ie/" },
  { name: "Rocket Software", url: "https://www.rocketsoftware.com/" },
  { name: "Toptal", url: "https://www.toptal.com/" },
  { name: "Zipmex", url: "https://zipmex.com/" },
  { name: "Bidfood", url: "https://www.bidfood.nl/" },
  { name: "Macaw", url: "https://www.macaw.net/" },
  { name: "RNHB", url: "https://www.rnhb.nl/" },
  { name: "Bound Interactive", url: "https://boundinteractive.com/" },
  { name: "Central Innovation", url: "https://centralinnovation.com/" },
  { name: "All Human", url: "https://allhuman.com/" },
  { name: "Netfront", url: "https://netfront.com.au/" },
  { name: "PEXX", url: "https://pexx.com/" },
  { name: "Apart Tech", url: "https://www.apart.tech/" },
  { name: "visionI", url: "https://www.visioni.com.au/" },
];

/* References about the founder's software work, quoted as written in
 * English on both languages' pages. Do not edit or translate the quotes. */
export const references = [
  {
    name: "Cathal McAliskey",
    position: "Lead IT Consultant, GemPool",
    portrait: "/reviewers/cathal-mcaliskey.jpeg",
    quote:
      "Karolis is the consummate professional. Highly personable, excellent communication skills, dedicated and technically astute. Along with all that he is a nice guy.",
  },
  {
    name: "Kristian Tasevski",
    position: "Head of Mobile, Bound",
    portrait: "/reviewers/kristian-tasevski.jpeg",
    quote:
      "Karolis is one of those rare developers who has an exceptional eye for detail, everything that he works on has a certain visual aesthetic to it. I was directly managing Karolis on a number of different projects at UserCentric for high profile enterprise clients of ours and all of the front-end work that Karolis did on those projects just looked great. He also has a strong self driven motivation to continue to learn and to stay up to date with whatever is topical in the dev community, and contributed a lot to our Engineering culture at UserCentric by always sharing with us what was the latest and greatest in the scene.",
  },
  {
    name: "Orla Lewis",
    position: "Product Design Manager, Irish Life",
    portrait: "/reviewers/orla-lewis.jpeg",
    quote:
      "Karolis worked as a react developer with my UX team. He was instrumental in building and developing our design system, a first for the company. I found him to be highly skilled and knowledgeable and an expert in his field. He is a strong communicator and diligent in his work. I highly recommend Karolis and hope to work with him again in the future.",
  },
  {
    name: "Greg Stephenson",
    position: "Founder, Netfront",
    portrait: "/reviewers/greg-stephenson.jpeg",
    quote:
      "I have had the pleasure of working with Karolis across a few projects. Karolis has a very keen eye for detail and a great analytical approach to programming. I was impressed with the polished UI and UX considerations Karolis made while working with him. In addition to his solid programming skills, Karolis is a great communicator and easy to work with. I would recommend Karolis to anyone who is looking for a good react developer, he would be a true asset to your team.",
  },
  {
    name: "Nando Mogollon",
    position: "Founder and Director, BuilDigital",
    portrait: "/reviewers/nando-mogollon.jpeg",
    quote:
      "I had the opportunity to work with Karolis from 2016 to 2019 while he was in Australia. I can attest he is a highly motivated, committed and responsible individual. Working with him gives you the confidence that work is going to be done and to the best standard. He would be a tremendous asset for you to hire or to get his services as a highly qualified professional.",
  },
  {
    name: "Povilas Nanevičius",
    position: "Mainframe Engineer, Rocket Software",
    portrait: "/reviewers/povilas-nanevicius.jpeg",
    quote:
      "I know Karolis was in his element in Reactjs: researching, delivering latest and greatest Reactjs UI in his work, spending free time rewriting Three.js games with React components, building web apps. Full of energy, efficient, right on the point. Looking forward to working (and having lunch time IT discussions) with you again!",
  },
];


/* ---------------------------------------------------------------------------
 * The one action
 *
 * Every page offers one thing to do: start the free trial. It opens a mail
 * to the mailbox with a subject that names the page's work, or the trial
 * itself from a page with no work, and a body with the three prompts we
 * need answered: which work, how much of it, and in what system.
 * ------------------------------------------------------------------------- */
export const trial = localized({
  lt: {
    /* The words on the primary button of a page. */
    cta: "Pradėti nemokamą bandymą",
    /* The same action where a full sentence does not fit: the header. */
    ctaShort: "Nemokamas bandymas",
    /* The subject of a mail sent from a page with no work of its own. */
    subject: "Nemokamas bandymas",
    prompts: [
      "Koks darbas",
      "Kiek maždaug dokumentų ar užklausų per mėnesį",
      "Kokią sistemą naudojate dabar",
    ],
    /* The promise beside the button, as the spec fixes it. */
    promise:
      "Pirmąsias dvi savaites dirbame su jūsų tikrais dokumentais. Jei rezultatas netiks, nieko nemokėsite.",
  },
  en: {
    cta: "Start the free trial",
    ctaShort: "Free trial",
    subject: "Free trial",
    prompts: [
      "Which work",
      "Roughly how many documents or requests a month",
      "Which system you use today",
    ],
    promise:
      "The first two weeks run on your real documents. If the result isn’t good enough, you pay nothing.",
  },
});

/* The price rule, as the spec fixes it (ADR-0008): how the fee is set, and
 * no number. The home page, every work page and the terms print it, so it
 * is written once here. */
export const priceRule = localized({
  lt: "Fiksuotą mėnesio kainą nustatome po bandymo pagal tikrą darbų apimtį. Ji visada mažesnė, nei jums kainuoja darbuotojas šiose pareigose. Jums nereikia nei ieškoti darbuotojo, nei jo mokyti, nei rūpintis pavadavimu atostogų metu.",
  en: "One fixed monthly fee, set after the trial from the real volume, and always lower than what the role costs you. You don’t have to recruit, train or cover holidays.",
});

/* The trial mail from a page in one language. A page that has a work of its
 * own passes that work's name as the subject. */
export function trialHref(locale: Locale, subject: string = trial[locale].subject): string {
  const body = trial[locale].prompts.map((prompt) => `${prompt}:\n\n`).join("");
  return mailtoFor(subject, body);
}

/* ---------------------------------------------------------------------------
 * The chrome
 *
 * The words the header, the footer and the skip link print on every page.
 * The links themselves come from the page records, which name each page.
 * ------------------------------------------------------------------------- */
export const chrome = localized({
  lt: {
    skip: "Pereiti prie turinio",
    menu: "Meniu",
    pages: "Puslapiai",
    /* The language switch, printed in the language it leads to. */
    switchLabel: "English",
    tagline:
      "Atliktas darbas, ne dar viena programa. Didžiąją jo dalį atlieka AI agentas, o kiekvieną rezultatą patikrina mūsų specialistas. Už rezultatą atsakome mes.",
    work: "Darbai",
    company: "Įmonė",
    legal: "Teisinė informacija",
    registration: "Įmonės kodas",
    /* The label on anything synthetic, such as an example hand-back. */
    example: "Pavyzdys",
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    pages: "Pages",
    switchLabel: "Lietuviškai",
    tagline:
      "Finished work, not another piece of software. An AI agent does most of it, a person on our side checks every result, and we answer for it.",
    work: "Work",
    company: "Company",
    legal: "Legal",
    registration: "Registration",
    example: "Example",
  },
});
