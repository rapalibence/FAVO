import { Fragment } from "react";
import type { Content } from "@/lib/content";
import { LANG_PATH, PRIVACY_PATH, otherLang } from "@/lib/i18n";
import { FOOTER_COMPANY, FOOTER_LEGAL, FOOTER_PRODUCT } from "@/lib/structure";
import { UI } from "@/lib/ui";
import { CONSENT_TEXT, validGtmId, validPixelId } from "@/lib/consent";
import { CookieSettingsButton } from "@/components/CookieConsent";

function Socials({ c }: { c: Content }) {
  const ui = UI[c.lang];
  const { x, instagram, youtube } = c.settings.social;
  return (
    <>
      {x && (
        <a href={x} className="social-icon w-inline-block" aria-label={ui.socialX}>
          <img src="/images/social-x.svg" alt="" width={26} height={24} loading="lazy" />
        </a>
      )}
      {instagram && (
        <a href={instagram} className="social-icon w-inline-block" aria-label={ui.socialInstagram}>
          <img src="/images/social-instagram.svg" alt="" width={24} height={24} loading="lazy" />
        </a>
      )}
      {youtube && (
        <a href={youtube} className="social-icon w-inline-block" aria-label={ui.socialYoutube}>
          <img src="/images/social-youtube.svg" alt="" width={24} height={24} loading="lazy" />
        </a>
      )}
    </>
  );
}

/** Nyelvváltó doboz – az eredeti Webflow-terv „HU” doboza, most működő linkként. */
function LangBox({ c, className, href }: { c: Content; className: string; href?: string }) {
  const other = otherLang(c.lang);
  const ui = UI[c.lang];
  return (
    <a href={href ?? LANG_PATH[other]} hrefLang={other} lang={other} className={`lang ${className}`} aria-label={ui.langSwitch.label}>
      <span className="lang-code">{ui.langSwitch.code}</span>
    </a>
  );
}

export default function Footer({ c, onHome = true, langHref }: { c: Content; onHome?: boolean; langHref?: string }) {
  const { footer, misc } = c.copy;
  const s = c.settings;
  // Aloldalon a szekció-horgonyok a főoldalra mutatnak.
  const anchor = (href: string) => (onHome || !href.startsWith("#") ? href : `${LANG_PATH[c.lang]}${href}`);
  // Az adatvédelmi tájékoztató saját oldal; a Beállításokban megadott link felülírja.
  const legalHref = (key: (typeof FOOTER_LEGAL)[number]) =>
    key === "privacy" ? s.links.privacy || PRIVACY_PATH[c.lang] : key === "cookies" ? s.links.cookies || `${PRIVACY_PATH[c.lang]}#sutik` : s.links[key];
  const hasSocial = Boolean(s.social.x || s.social.instagram || s.social.youtube);

  // Üres link = még nincs mögötte oldal, ezért rejtve marad.
  const product = FOOTER_PRODUCT.map((l) => ({
    label: footer.links[l.key],
    href: "href" in l ? anchor(l.href) : s.links[l.setting],
  })).filter((l) => l.href);
  const company = FOOTER_COMPANY.map((key) => ({ label: footer.links[key], href: s.links[key] })).filter((l) => l.href);
  const columns = [
    { title: footer.productTitle, links: product },
    { title: footer.companyTitle, links: company },
  ].filter((col) => col.links.length > 0);
  const legal = FOOTER_LEGAL.map((key) => ({ label: footer.legal[key], href: legalHref(key) })).filter((l) => l.href);

  const contact = (
    <>
      <div className="title-small">{misc.contactTitle}</div>
      <a href={c.phoneHref} className="footer-link">
        {s.phone}
      </a>
      <a href={c.contactHref} className="footer-link">
        {s.email}
      </a>
    </>
  );

  return (
    <footer className="footer-dark">
      <div className="footer-content-block">
        <a href="#top" aria-label={UI[c.lang].backToTop} className="footer-brand w-inline-block w--current">
          <img src="/images/favo-wordmark-footer.webp" alt="FAVO" width={7020} height={1730} loading="lazy" className="image-3" />
        </a>
        <div className="container">
          <div className="footer-wrapper">
            <div className="footer-content">
              {columns.map((col, i) => (
                <div
                  key={col.title}
                  id={i === 0 ? "w-node-_6c850642-bed3-0808-6673-6e644ee03723-55230373" : "w-node-_6c850642-bed3-0808-6673-6e644ee0372c-55230373"}
                  className={columns.length === 1 ? "footer-block footer-block--solo" : "footer-block"}
                >
                  <div className="title-small">{col.title}</div>
                  {col.links.map((l) => (
                    <a key={l.label} href={l.href} className="footer-link">
                      {l.label}
                    </a>
                  ))}
                </div>
              ))}
              <div id="w-node-fa4e5e10-0b83-a20b-4aba-d36b1a29f65c-55230373" className="footer-block third">
                {contact}
                <div className="social-icon-wraper">
                  {hasSocial && <Socials c={c} />}
                  <LangBox c={c} href={langHref} className="hidden-mob" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-block show-mob">
          {contact}
          <div className="social-icon-wraper">
            {hasSocial && (
              <div className="div-block-3">
                <Socials c={c} />
              </div>
            )}
            <LangBox c={c} href={langHref} className="hidden-mob" />
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <div className="copy-flex">
            <div className="copy-text">
              <div>{footer.copyright}</div>
            </div>
            <div className="center-text">
              {legal.map((l, i) => (
                <Fragment key={l.label}>
                  {i > 0 && (
                    <div className="text-rotate" aria-hidden="true">
                      |
                    </div>
                  )}
                  <a href={l.href} className="link-block w-inline-block">
                    <div>{l.label}</div>
                  </a>
                </Fragment>
              ))}
              {(validGtmId(s.gtmId) || validPixelId(s.metaPixelId)) && (
                <>
                  {legal.length > 0 && (
                    <div className="text-rotate" aria-hidden="true">
                      |
                    </div>
                  )}
                  <CookieSettingsButton label={CONSENT_TEXT[c.lang].footerLink} />
                </>
              )}
            </div>
            <LangBox c={c} href={langHref} className="hidden-desktop" />
          </div>
        </div>
      </div>
    </footer>
  );
}
