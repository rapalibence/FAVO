import { hero, waitlist } from "@/lib/content";
import { storesLive, waitlistHref } from "@/lib/cta";
import { rv } from "@/lib/reveal";
import StoreButtons from "./StoreButtons";

/** CTA-blokk: élesben az áruházgombok, előtte a várólista az elsődleges akció. */
function HeroActions({ centered = false }: { centered?: boolean }) {
  return (
    <div className={`bottom-content hero-actions${centered ? " center-button" : ""}`}>
      <p className="heading-h6 hero-kicker">{storesLive ? hero.downloadLabel : hero.comingSoonLabel}</p>
      {storesLive ? (
        <div className="hero-cta-row">
          <div className="hero-stores">
            <StoreButtons />
          </div>
          <a href="#hogyan-mukodik" className="hero-link">
            {hero.howLabel}
          </a>
        </div>
      ) : (
        <>
          <div className="hero-cta-row">
            <a href={waitlistHref} className="nav-button hero-primary">
              {waitlist.label}
            </a>
            <a href="#hogyan-mukodik" className="hero-link">
              {hero.howLabel}
            </a>
          </div>
          <div className="hero-stores hero-stores--soon">
            <StoreButtons />
          </div>
        </>
      )}
    </div>
  );
}

function HeroTags() {
  return (
    <ul className="hero-tags" aria-label="A FAVO röviden">
      {hero.tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Hero() {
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
            <HeroActions />
          </div>
          <div className="right-block" />
        </div>

        {/* Mobil / tablet nézet */}
        <div className="mobile-banner" {...rv("slideInBottom", 171, 10)}>
          <h1 className="heading-h1-2">{hero.title}</h1>
          <img
            src="/images/hero-phone-mobile.webp"
            alt="A FAVO alkalmazás szavazási képernyője egy telefonon – Számít."
            width={720}
            height={834}
            className="image-4"
            fetchPriority="high"
          />
          <HeroTags />
          <p className="paragrapgh-md-2 center-p hero-lead">{hero.lead}</p>
          <HeroActions centered />
        </div>
      </div>
      <div className="image hero-visual" {...rv("slideInRight", 114, 4)}>
        <img
          src="/images/hero-phone-clean.webp"
          alt="A FAVO alkalmazás egy telefonon – Számít."
          width={952}
          height={790}
          fetchPriority="high"
        />
        <HeroTags />
      </div>
    </section>
  );
}
