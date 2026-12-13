import { ClientsStrip } from "@/components/clients-strip";
import { PageShell } from "@/components/page-shell";
import {
  Band,
  FactRows,
  FactTerm,
  FactValue,
  HeadNote,
  HeroFrame,
  HeroTitle,
  Lede,
  PullLink,
  Row,
  TrialBand,
  Unit,
  UnitBody,
  UnitHead,
} from "@/components/section";
import {
  aboutPage,
  brand,
  clients,
  company,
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
 * Who answers for the work, in both languages. Every fact comes from the
 * content module; the words are this page's own (ADR-0004). The seventeen
 * companies and the six references are the founder's software career, and
 * this page says so: they are not clients of this service. The quotes are
 * printed as written, in English on both pages, and
 * `tests/about.test.ts` reads each one back out of the export.
 *
 * The page is rewritten for the new offer in ticket 04 of
 * `.scratch/finished-work-site`; until then it carries the facts over.
 */
const copy = localized({
  lt: {
    heading: `${founder} tikrina kiekvieną rezultatą ir už jį atsako.`,
    lede: `Jis įkūrė ${brand} Vilniuje. Prieš tai jis kūrė programinę įrangą ${clients.length} įmonių keturiuose žemynuose. Dabar didžiąją darbo dalį atlieka AI agentas, o jis patikrina kiekvieną rezultatą prieš grąžindamas jį jums.`,
    founderTitle: "Įkūrėjas",
    founderNote: "Įmonei jis vadovauja iš Vilniaus. Registre jis nurodytas kaip jos vadovas.",
    worksFrom: "Dirba",
    worksFromValue: `${location.city}, ${location.country.lt}`,
    register: "Registre",
    registerValue: `${company.legalName} vadovas`,
    registerLink: "Peržiūrėti rekvizitus",
    profilesTerm: "Profiliai",
    profilesValue: "Jo asmeninės paskyros, atskirai nuo įmonės. Abi nurodo šią svetainę.",
    clientsHeading: "Prieš tai kūriau programinę įrangą šioms įmonėms",
    referencesTitle: "Šešios rekomendacijos, cituojamos be pakeitimų",
    referencesNote: "Jas parašė žmonės, su kuriais Karolis dirbo kurdamas programinę įrangą. Jos cituojamos originalo kalba, nieko nekeičiant.",
    trialHeading: "Išbandykite su savo dokumentais.",
    trialNote: "Parašykite, koks tai darbas, ir per dvi savaites pamatysite, kaip jis atliekamas.",
  },
  en: {
    heading: `${founder} checks every result and answers for it.`,
    lede: `He founded ${brand} in ${location.city}. Before that, he built software for ${clients.length} companies on four continents. Now an AI agent does most of the work, and he checks every result before it comes back to you.`,
    founderTitle: "The founder",
    founderNote: `He runs the company from ${location.city}. The register names him as its director.`,
    worksFrom: "Works from",
    worksFromValue: `${location.city}, ${location.country.en}`,
    register: "In the register",
    registerValue: `Director of ${company.legalName}`,
    registerLink: "Read the register entry",
    profilesTerm: "Profiles",
    profilesValue: "His own accounts, apart from the company’s. Both link back to this site.",
    clientsHeading: "Before this, I built software for these companies",
    referencesTitle: "Six references, quoted as written",
    referencesNote: `People who worked with ${founder} wrote these about his software work. Nothing in them is edited.`,
    trialHeading: "Try it on your own documents.",
    trialNote: "Tell me which work it is, and in two weeks you will see it done.",
  },
});

export function AboutPage({ locale }: { locale: Locale }) {
  const words = copy[locale];
  const page = aboutPage[locale];
  return (
    <PageShell page={page}>
      <Band flush>
        <HeroFrame>
          <HeroTitle>{words.heading}</HeroTitle>
          <Lede>{words.lede}</Lede>
        </HeroFrame>
      </Band>

      <Band id="founder" aria-labelledby="founder-title">
        <Unit>
          <UnitHead title={words.founderTitle} titleId="founder-title">
            <HeadNote>{words.founderNote}</HeadNote>
          </UnitHead>
          <UnitBody>
            <FactRows>
              <Row stack>
                <FactTerm>{words.worksFrom}</FactTerm>
                <FactValue>{words.worksFromValue}</FactValue>
              </Row>
              <Row stack>
                <FactTerm>{words.register}</FactTerm>
                <FactValue>{words.registerValue}</FactValue>
                <dd className="mt-0.5">
                  <PullLink href={imprintPage[locale].path}>{words.registerLink}</PullLink>
                </dd>
              </Row>
              <Row stack>
                <FactTerm>{words.profilesTerm}</FactTerm>
                <FactValue>{words.profilesValue}</FactValue>
                {profiles.map((profile) => (
                  <dd className="mt-0.5" key={profile.href}>
                    <PullLink href={profile.href} rel="me noreferrer" translate="no">
                      {profile.label}
                    </PullLink>
                  </dd>
                ))}
              </Row>
            </FactRows>
          </UnitBody>
        </Unit>
      </Band>

      <ClientsStrip linked heading={words.clientsHeading} />

      <Band id="references" aria-labelledby="references-title">
        <Unit>
          <UnitHead title={words.referencesTitle} titleId="references-title">
            <HeadNote>{words.referencesNote}</HeadNote>
          </UnitHead>
          <ul className="grid min-w-0 divide-y divide-hairline">
            {references.map((reference) => (
              <li className="py-8 first:pt-0" key={reference.name}>
                <figure>
                  <blockquote lang="en">
                    <p className="max-w-[60ch] text-title leading-[1.55] text-foreground">
                      {reference.quote}
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-3.5">
                    <img
                      className="size-11 rounded-full object-cover"
                      src={reference.portrait}
                      alt={`${reference.name}, ${reference.position}`}
                      width={176}
                      height={176}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="flex flex-col text-note leading-[1.35]">
                      <b className="font-semibold text-foreground">{reference.name}</b>
                      <span className="text-small text-faint">{reference.position}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Unit>
      </Band>

      <TrialBand heading={words.trialHeading} locale={locale}>
        {words.trialNote}
      </TrialBand>
    </PageShell>
  );
}
