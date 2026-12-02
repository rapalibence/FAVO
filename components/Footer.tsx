import { Fragment } from "react";
import { footer, site } from "@/lib/content";

function Socials() {
  return (
    <>
      <a href={site.social.x} className="social-icon w-inline-block" aria-label="FAVO az X-en">
        <img src="/images/social-x.svg" alt="" width={26} height={24} loading="lazy" />
      </a>
      <a href={site.social.instagram} className="social-icon w-inline-block" aria-label="FAVO az Instagramon">
        <img src="/images/social-instagram.svg" alt="" width={24} height={24} loading="lazy" />
      </a>
      <a href={site.social.youtube} className="social-icon w-inline-block" aria-label="FAVO a YouTube-on">
        <img src="/images/social-youtube.svg" alt="" width={24} height={24} loading="lazy" />
      </a>
    </>
  );
}

export default function Footer() {
  return (
    <footer className="footer-dark">
      <div className="footer-content-block">
        <a href="#top" aria-label="FAVO – vissza az oldal tetejére" className="footer-brand w-inline-block w--current">
          <img src="/images/favo-wordmark-footer.webp" alt="FAVO" width={7020} height={1730} loading="lazy" className="image-3" />
        </a>
        <div className="container">
          <div className="footer-wrapper">
            <div className="footer-content">
              {footer.columns.map((col, i) => (
                <div
                  key={col.title}
                  id={i === 0 ? "w-node-_6c850642-bed3-0808-6673-6e644ee03723-55230373" : "w-node-_6c850642-bed3-0808-6673-6e644ee0372c-55230373"}
                  className="footer-block"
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
                <div className="title-small">Kapcsolat</div>
                <a href={site.phoneHref} className="footer-link">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}?subject=Kapcsolatfelv%C3%A9tel`} className="footer-link">
                  {site.email}
                </a>
                <div className="social-icon-wraper">
                  <Socials />
                  <div className="lang hidden-mob">
                    <h6>{footer.lang}</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-block show-mob">
          <div className="title-small">Kapcsolat</div>
          <a href={site.phoneHref} className="footer-link">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}?subject=Kapcsolatfelv%C3%A9tel`} className="footer-link">
            {site.email}
          </a>
          <div className="social-icon-wraper">
            <div className="div-block-3">
              <Socials />
            </div>
            <div className="lang hidden-mob">
              <h6>{footer.lang}</h6>
            </div>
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
              {footer.legal.map((l, i) => (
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
            </div>
            <div className="lang hidden-desktop">
              <h6>{footer.lang}</h6>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
