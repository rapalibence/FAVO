import { hero } from "@/lib/content";
import { rv } from "@/lib/reveal";
import StoreButtons from "./StoreButtons";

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
            <p className="paragrapgh-md-2">{hero.lead}</p>
            <div className="bottom-content">
              <h6 className="heading-h6">{hero.downloadLabel}</h6>
              <div className="banner-button-wrap-2">
                <StoreButtons />
                <a href="#hogyan-mukodik" className="parimary-button-2 w-inline-block">
                  <div>{hero.howLabel}</div>
                </a>
              </div>
            </div>
          </div>
          <div className="right-block" />
        </div>

        {/* Mobil / tablet nézet */}
        <div className="mobile-banner" {...rv("slideInBottom", 171, 10)}>
          <h1 className="heading-h1-2">{hero.title}</h1>
          <img
            src="/images/hero-phone-mobile.webp"
            alt="A FAVO alkalmazás szavazási képernyője egy telefonon"
            width={720}
            height={834}
            className="image-4"
            fetchPriority="high"
          />
          <p className="paragrapgh-md-2 center-p">{hero.lead}</p>
          <div className="bottom-content center-button">
            <h6 className="heading-h6">{hero.downloadLabel}</h6>
            <div className="banner-button-wrap-2">
              <StoreButtons />
            </div>
            <a href="#hogyan-mukodik" className="parimary-button-2 w-inline-block">
              <div>{hero.howLabel}</div>
            </a>
          </div>
        </div>
      </div>
      <img
        className="image"
        src="/images/hero-phone.webp"
        alt="A FAVO alkalmazás egy telefonon – Számít. 14+ korhatár, AI moderátor, GDPR-konform, magyar fejlesztés"
        width={952}
        height={790}
        fetchPriority="high"
        {...rv("slideInRight", 114, 4)}
      />
    </section>
  );
}
