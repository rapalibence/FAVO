"use client";

import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";
import { CONSENT_COOKIE, CONSENT_TEXT } from "@/lib/consent";
import type { Lang } from "@/lib/i18n";

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
type Win = { gtag?: Gtag; dataLayer?: unknown[]; fbq?: Fbq; _fbq?: Fbq };

/** Meta Pixel – csak marketing-hozzájárulás után töltődik be (a Meta hivatalos alapkódja szerint). */
function loadPixel(pixelId: string) {
  const w = window as unknown as Win;
  if (w.fbq) {
    w.fbq("consent", "grant");
    return;
  }
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue!.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  w.fbq = fbq;
  w._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("consent", "grant");
  fbq("init", pixelId);
  fbq("track", "PageView");
}

let pixelId: string | null = null;

/** A döntést továbbadja a Google Consent Mode-nak, a Meta Pixelnek és a GTM-nek (dataLayer esemény). */
function syncConsent() {
  const analytics = CC.acceptedCategory("analytics");
  const marketing = CC.acceptedCategory("marketing");
  const w = window as unknown as Win;
  const ad = marketing ? "granted" : "denied";
  if (pixelId && marketing) loadPixel(pixelId);
  else w.fbq?.("consent", "revoke");
  w.gtag?.("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: ad,
    ad_user_data: ad,
    ad_personalization: ad,
  });
  w.dataLayer?.push({ event: "consent_update", consent_analytics: analytics, consent_marketing: marketing });
}

export default function CookieConsent({
  lang,
  email,
  privacyHref,
  metaPixelId,
}: {
  lang: Lang;
  email: string;
  privacyHref: string;
  metaPixelId: string | null;
}) {
  // Várólista-kattintás → GTM-esemény (GA4 stb.) és Meta „Lead” (csak ha a Pixel hozzájárulással fut).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('[data-track="waitlist"]');
      if (!link) return;
      const w = window as unknown as Win;
      w.dataLayer?.push({ event: "waitlist_click", link_url: link.getAttribute("href") ?? "" });
      if (CC.acceptedCategory("marketing")) w.fbq?.("track", "Lead");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    pixelId = metaPixelId;
    const t = CONSENT_TEXT[lang];
    const footer = privacyHref ? `<a href="${privacyHref}">${t.consent.privacy}</a>` : undefined;

    void CC.run({
      cookie: { name: CONSENT_COOKIE, expiresAfterDays: 182 },
      guiOptions: {
        consentModal: { layout: "box", position: "bottom left", equalWeightButtons: true, flipButtons: false },
        preferencesModal: { layout: "box", equalWeightButtons: true, flipButtons: false },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: { autoClear: { cookies: [{ name: /^_ga/ }, { name: "_gid" }] } },
        marketing: { autoClear: { cookies: [{ name: /^_fb/ }, { name: /^_gcl/ }] } },
      },
      onConsent: syncConsent,
      onChange: syncConsent,
      language: {
        default: lang,
        translations: {
          [lang]: {
            consentModal: {
              title: t.consent.title,
              description: t.consent.description,
              acceptAllBtn: t.consent.acceptAll,
              acceptNecessaryBtn: t.consent.rejectAll,
              showPreferencesBtn: t.consent.settings,
              footer,
            },
            preferencesModal: {
              title: t.prefs.title,
              acceptAllBtn: t.prefs.acceptAll,
              acceptNecessaryBtn: t.prefs.rejectAll,
              savePreferencesBtn: t.prefs.save,
              closeIconLabel: t.prefs.close,
              sections: [
                { description: t.prefs.intro },
                { title: t.prefs.necessaryTitle, description: t.prefs.necessaryText, linkedCategory: "necessary" },
                { title: t.prefs.analyticsTitle, description: t.prefs.analyticsText, linkedCategory: "analytics" },
                { title: t.prefs.marketingTitle, description: t.prefs.marketingText, linkedCategory: "marketing" },
                ...(email ? [{ title: t.prefs.moreTitle, description: t.prefs.moreText(email) }] : []),
              ],
            },
          },
        },
      },
    });
  }, [lang, email, privacyHref, metaPixelId]);

  return null;
}

/** Lábléc-gomb a süti-beállítások újbóli megnyitásához. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="link-block w-inline-block cc-settings-link" onClick={() => CC.showPreferences()}>
      <div>{label}</div>
    </button>
  );
}
