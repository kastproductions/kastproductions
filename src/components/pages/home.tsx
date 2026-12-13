import { Band, HeroFrame, HeroTitle, Lede, TrialAction, TrialBand } from "@/components/section";
import { PageShell } from "@/components/page-shell";
import { home, homePage, type Locale } from "@/content";

/*
 * The home page, in either language. Its words are `home` in the content
 * module, and the hero's heading and lede are the offer as the spec fixes
 * it. The page opens on the centred hero and closes on the trial.
 */
export function HomePage({ locale }: { locale: Locale }) {
  const words = home[locale];
  return (
    <PageShell page={homePage[locale]}>
      <Band flush aria-labelledby="hero-title" className="pb-[clamp(3rem,6vw,5rem)]">
        <HeroFrame centered>
          <HeroTitle id="hero-title">{words.hero.heading}</HeroTitle>
          <Lede>{words.hero.lede}</Lede>
          <TrialAction className="items-center text-center" locale={locale} />
        </HeroFrame>
      </Band>

      <TrialBand heading={words.closing.heading} locale={locale}>
        {words.closing.body}
      </TrialBand>
    </PageShell>
  );
}
