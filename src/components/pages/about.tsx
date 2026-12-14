import { ClientsStrip } from "@/components/clients-strip";
import { PageShell } from "@/components/page-shell";
import {
  HeroTitle,
  Lede,
  PageHero,
  Prose,
  PullLink,
  Section,
  SectionTitle,
  Statement,
  TrialBlock,
} from "@/components/section";
import {
  aboutPage,
  brand,
  clients,
  founder,
  founderProfiles,
  imprintPage,
  type Locale,
  localized,
  location,
  references,
} from "@/content";

/* A profile as the page prints it: the host and the path, which is the
 * string a person types, without the scheme. */
const profiles = founderProfiles.map((href) => {
  const url = new URL(href);
  return { href, label: `${url.host}${url.pathname}` };
});

/*
 * Who we are and who answers for the work, in both languages, in the
 * company's voice. Every fact comes from the content module; the words are
 * this page's own (ADR-0004). The page says three things in order: the
 * company checks every result and answers for it, and its founder is named
 * as founder and director (as the register names him); why getting an agent
 * to do this work well is a software engineer's job; and the founder's
 * software career. The seventeen companies and the six references belong to
 * that career, and their headings say so: they are not clients of this
 * service. The quotes are printed as written, in English on both pages, and
 * `tests/about.test.ts` reads each one back out of the export.
 */
const copy = localized({
  lt: {
    heading: "Kiekvieną rezultatą patikriname ir už jį atsakome.",
    lede: `${brand} dirba Vilniuje. Didžiąją jūsų darbo dalį atlieka AI agentas, o kiekvieną rezultatą prieš grąžindami jums patikriname mes. Įmonės įkūrėjas ${founder} yra programuotojas, daug metų kūręs programinę įrangą ir dirbęs su ${clients.length} įmonių keturiuose žemynuose.`,
    founderTitle: "Kas atsako už darbą",
    founderNote: "Užsakymą pasirašote su mūsų įmone, todėl už kiekvieną rezultatą atsakome mes.",
    worksFrom: "Dirbame",
    worksFromValue: `${location.city}, ${location.country.lt}`,
    register: "Įkūrėjas ir vadovas",
    registerValue: founder,
    registerLink: "Peržiūrėti rekvizitus",
    profilesTerm: "Įkūrėjo profiliai",
    profilesValue: "Jo asmeninės paskyros, ne įmonės. Abiejose yra nuoroda į šią svetainę.",
    whyTitle: "Kodėl tai programuotojo darbas",
    why: [
      "AI agentas jau gali atlikti didžiąją dalį pasikartojančio darbo, už kurį įmonės šiandien moka žmonėms: suvesti užsakymus, parengti atsakymus klientams, užregistruoti sąskaitas, patikrinti klientų bylas. Tačiau jis vis dar klysta, o šiame darbe klaida brangiai kainuoja.",
      "Kad agentas šį darbą atliktų gerai, reikia programuotojo darbo: prijungti jį prie jūsų sistemų, išbandyti su jūsų dokumentais ir pritaikyti, kai keičiasi jūsų procesai. Mūsų įkūrėjas programinę įrangą įmonėms kūrė daug metų.",
      "Todėl agento jums neparduodame. Su juo dirbame patys: patikriname kiekvieną jo rezultatą ir už jį atsakome. Jūs gaunate atliktą darbą, o niekam jūsų komandoje nereikia mokytis naujos programos.",
    ],
    clientsHeading: "Prieš tai mūsų įkūrėjas kūrė programinę įrangą šioms įmonėms",
    referencesTitle: "Šešios rekomendacijos iš įkūrėjo programuotojo karjeros",
    referencesNote:
      "Jas parašė žmonės, su kuriais mūsų įkūrėjas kūrė programinę įrangą. Jos cituojamos originalo kalba ir be pakeitimų. Visose jose kalbama apie jo programuotojo darbą, o ne apie šią paslaugą.",
    trialHeading: "Išbandykite su savo dokumentais.",
    trialNote: "Parašykite, koks tai darbas, ir per dvi savaites pamatysite, kaip jis atliekamas.",
  },
  en: {
    heading: "We check every result, and we answer for it.",
    lede: `${brand} works from ${location.city}. An AI agent does most of your work, and we check every result before it comes back to you. Our founder, ${founder}, is a software engineer who built software for ${clients.length} companies on four continents.`,
    founderTitle: "Who answers for the work",
    founderNote: "You sign the order with our company, so we answer for every result.",
    worksFrom: "Works from",
    worksFromValue: `${location.city}, ${location.country.en}`,
    register: "Founder and director",
    registerValue: founder,
    registerLink: "Read the register entry",
    profilesTerm: "Founder’s profiles",
    profilesValue: "His own accounts, apart from the company’s. Both link back to this site.",
    whyTitle: "Why this is a software engineer’s job",
    why: [
      "An AI agent can now do most of the repetitive work companies pay people for: entering orders, drafting replies to customers, posting invoices, checking customer files. It still makes mistakes, and in this work a mistake is expensive.",
      "Getting an agent to do this work well is a software engineer’s job: connecting it to your systems, testing it on your documents, and changing it when your process changes. Our founder built software for companies for years.",
      "So we don’t sell you the agent. We run it, check every result it produces, and answer for it. You get the finished work, and nobody on your team has to learn a new tool.",
    ],
    clientsHeading: "Before this, our founder built software for these companies",
    referencesTitle: "Six references from our founder’s software career",
    referencesNote:
      "People our founder built software with wrote these. They are quoted as written, with nothing edited, and they are about his software work, not about this service.",
    trialHeading: "Try it on your own documents.",
    trialNote: "Tell us which work it is, and in two weeks you will see it done.",
  },
});

export function AboutPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const page = aboutPage[locale];
  return (
    <PageShell page={page}>
      <PageHero>
        <HeroTitle>{words.heading}</HeroTitle>
        <Lede>{words.lede}</Lede>
      </PageHero>

      {/* Who answers for the work: the company, as a statement, then the
       * facts in three ruled cells, like the head of a file: where we work,
       * the founder and director with the way to the register entry, and
       * the founder's own profiles. */}
      <Section aria-labelledby="founder-title" id="founder" inner="gap-y-10">
        <SectionTitle className="md:col-span-5" id="founder-title">
          {words.founderTitle}
        </SectionTitle>
        <Statement className="md:col-span-7 md:pt-2">{words.founderNote}</Statement>
        <dl className="grid gap-y-6 border-t border-rule pt-6 md:col-span-12 md:grid-cols-3 md:gap-x-(--gutter)">
          <div className="flex flex-col gap-1.5 md:border-l md:border-rule md:pl-5 md:first:border-l-0 md:first:pl-0">
            <dt className="text-note font-medium text-faint">{words.worksFrom}</dt>
            <dd className="text-title font-semibold">{words.worksFromValue}</dd>
          </div>
          <div className="flex flex-col gap-1.5 md:border-l md:border-rule md:pl-5">
            <dt className="text-note font-medium text-faint">{words.register}</dt>
            <dd className="text-title font-semibold">{words.registerValue}</dd>
            <dd className="mt-1 text-body">
              <PullLink href={imprintPage[locale].path}>{words.registerLink}</PullLink>
            </dd>
          </div>
          <div className="flex flex-col gap-1.5 md:border-l md:border-rule md:pl-5">
            <dt className="text-note font-medium text-faint">{words.profilesTerm}</dt>
            <dd className="text-body text-prose">{words.profilesValue}</dd>
            {profiles.map((profile) => (
              <dd className="text-body" key={profile.href}>
                <PullLink href={profile.href} rel="me noreferrer" translate="no">
                  {profile.label}
                </PullLink>
              </dd>
            ))}
          </div>
        </dl>
      </Section>

      {/* Why: the heading over the text set in two editorial columns. */}
      <Section aria-labelledby="why-title" id="why" inner="gap-y-10">
        <SectionTitle className="md:col-span-10 lg:col-span-8" id="why-title">
          {words.whyTitle}
        </SectionTitle>
        <div className="gap-x-(--gutter) md:col-span-12 lg:columns-2 [&>p]:break-inside-avoid">
          {words.why.map((paragraph) => (
            <Prose className="mt-0 mb-5 max-w-none text-ink" key={paragraph}>
              {paragraph}
            </Prose>
          ))}
        </div>
      </Section>

      <ClientsStrip heading={words.clientsHeading} />

      {/* The references: pull quotes, two to a row, each under an ink rule
       * with its square portrait. */}
      <Section aria-labelledby="references-title" id="references" inner="gap-y-12">
        <SectionTitle className="md:col-span-6" id="references-title">
          {words.referencesTitle}
        </SectionTitle>
        <p className="max-w-[46ch] text-body text-ink md:col-span-6 md:pt-3">{words.referencesNote}</p>
        <ul className="grid gap-x-(--gutter) gap-y-14 md:col-span-12 md:grid-cols-2">
          {references.map((reference) => (
            <li className="border-t border-rule pt-6" key={reference.name}>
              <figure className="flex h-full flex-col">
                <blockquote lang="en">
                  <p className="max-w-[48ch] text-title font-medium text-pretty">
                    &ldquo;{reference.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4">
                  <img
                    alt={`${reference.name}, ${reference.position}`}
                    className="size-16 object-cover"
                    decoding="async"
                    height={176}
                    loading="lazy"
                    src={reference.portrait}
                    width={176}
                  />
                  <span className="flex flex-col text-body leading-snug">
                    <b className="font-semibold">{reference.name}</b>
                    <span className="text-faint">{reference.position}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <TrialBlock heading={words.trialHeading} locale={locale}>
        {words.trialNote}
      </TrialBlock>
    </PageShell>
  );
}
