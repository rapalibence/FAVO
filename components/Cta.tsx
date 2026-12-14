import type { Content } from "@/lib/content";
import { rv } from "@/lib/reveal";
import { UI } from "@/lib/ui";
import NewsletterForm from "./NewsletterForm";
import StoreButtons from "./StoreButtons";

export default function Cta({ c }: { c: Content }) {
  const { cta, waitlist, misc } = c.copy;
  return (
    <section id="letoltes" className="section-steps" aria-labelledby="letoltes-title">
      <div className="container">
        <div className="service-top-content">
          <h2 id="letoltes-title" className="heading-h2 heading-w">
            {cta.title}
          </h2>
        </div>
        <div className="cta-sec" {...rv("slideInBottom", 152, 7)}>
          <div className="left-block-cta">
            <div className="inner-box-wrap">
              {/* Az eredetin itt drótváz-helykitöltő volt; helyette az app ikonja */}
              <img src="/images/favo-mark.svg" alt={UI[c.lang].ctaIconAlt} width={152} height={150} loading="lazy" className="image-5 cta-app-icon" />
            </div>
            <div className="inner-box-content">
              <div className="inner-top">
                <img src="/images/speed-lines.png" alt="" width={89} height={52} loading="lazy" />
                <div className="text-block-2">{cta.curious}</div>
              </div>
              <div className="button-wrap">
                <StoreButtons c={c} variant="cta" />
              </div>
            </div>
          </div>
          <div className="right-block-cta">
            <div className="form-wraper">
              {c.newsletterEnabled ? (
                <NewsletterForm cta={cta} lang={c.lang} />
              ) : (
                // Amíg nincs hírlevél-szolgáltató: e-mailes várólista, nem egy mindig hibát adó űrlap.
                <div className="waitlist-card">
                  <h3 className="heading-h3">{waitlist.title}</h3>
                  <p className="waitlist-text">{waitlist.text}</p>
                  <a href={c.waitlistHref} className="nav-button waitlist-button" data-track="waitlist">
                    {waitlist.label}
                  </a>
                  <p className="waitlist-note">
                    {misc.waitlistNote} <span>{c.settings.email}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
