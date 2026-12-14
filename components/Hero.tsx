import type { Content } from "@/lib/content";
import { HERO_WORD_DESKTOP, HERO_WORD_MOBILE, heroWordSize, type HeroWordLayout } from "@/lib/heroWord";
import { rv } from "@/lib/reveal";
import { UI } from "@/lib/ui";
import StoreButtons from "./StoreButtons";

/** CTA-blokk: élesben az áruházgombok, előtte a várólista az elsődleges akció. */
function HeroActions({ c, centered = false }: { c: Content; centered?: boolean }) {
  const { hero, waitlist } = c.copy;
  return (
    <div className={`bottom-content hero-actions${centered ? " center-button" : ""}`}>
      <p className="heading-h6 hero-kicker">{c.storesLive ? hero.downloadLabel : hero.comingSoonLabel}</p>
      {c.storesLive ? (
        <div className="hero-cta-row">
          <div className="hero-stores">
            <StoreButtons c={c} />
          </div>
          <a href="#hogyan-mukodik" className="hero-link">
            {hero.howLabel}
          </a>
        </div>
      ) : (
        <>
          <div className="hero-cta-row">
            <a href={c.waitlistHref} className="nav-button hero-primary" data-track="waitlist">
              {waitlist.label}
            </a>
            <a href="#hogyan-mukodik" className="hero-link">
              {hero.howLabel}
            </a>
          </div>
          <div className="hero-stores hero-stores--soon">
            <StoreButtons c={c} />
          </div>
        </>
      )}
    </div>
  );
}

function HeroTags({ c }: { c: Content }) {
  return (
    <ul className="hero-tags" aria-label={UI[c.lang].heroTags}>
      {c.copy.hero.tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** A „Számít.” felirat a kép koordinátarendszerében (lásd lib/heroWord.ts). */
function HeroWord({ text, layout }: { text: string; layout: HeroWordLayout }) {
  return (
    <svg className="hero-word" viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true" focusable="false">
      <text x={layout.x} y={layout.baseline} fontSize={heroWordSize(text, layout)}>
        {text}
      </text>
    </svg>
  );
}

export default function Hero({ c }: { c: Content }) {
  const { hero, misc } = c.copy;
  const ui = UI[c.lang];
  return (
    <section className="section_banner-2" aria-labelledby="hero-title">
      <div className="container">
        {/* Asztali nézet */}
        <div className="banner-block-content">
          <div className="left-block" {...rv("slideInLeft", 0, 14)}>
            <h1 id="hero-title" className="heading-h1-2">
              {hero.title}
            </h1>
            <p className="paragrapgh-md-2 hero-lead">{hero.lead}</p>
            <HeroActions c={c} />
          </div>
          <div className="right-block" />
        </div>

        {/* Mobil / tablet nézet */}
        <div className="mobile-banner" {...rv("slideInBottom", 171, 10)}>
          <h1 className="heading-h1-2">{hero.title}</h1>
          <div className="hero-figure">
            <img
              src="/images/hero-phone-mobile.webp"
              alt={`${ui.heroMobileImageAlt} – ${misc.heroWord}`}
              width={720}
              height={834}
              className="image-4"
              fetchPriority="high"
            />
            <HeroWord text={misc.heroWord} layout={HERO_WORD_MOBILE} />
          </div>
          <HeroTags c={c} />
          <p className="paragrapgh-md-2 center-p hero-lead">{hero.lead}</p>
          <HeroActions c={c} centered />
        </div>
      </div>
      <div className="image hero-visual" {...rv("slideInRight", 114, 4)}>
        <img
          src="/images/hero-phone-clean.webp"
          alt={`${ui.heroImageAlt} – ${misc.heroWord}`}
          width={952}
          height={790}
          fetchPriority="high"
        />
        <HeroWord text={misc.heroWord} layout={HERO_WORD_DESKTOP} />
        <HeroTags c={c} />
      </div>
    </section>
  );
}
