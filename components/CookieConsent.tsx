"use client";

import { useEffect } from "react";
import * as CC from "vanilla-cookieconsent";
import { CONSENT_COOKIE, CONSENT_TEXT } from "@/lib/consent";
import type { Lang } from "@/lib/i18n";

type Gtag = (...args: unknown[]) => void;

/** A döntést továbbadja a Google Consent Mode-nak és a GTM-nek (dataLayer esemény a Pixel stb. triggereihez). */
function syncConsent() {
  const analytics = CC.acceptedCategory("analytics");
  const marketing = CC.acceptedCategory("marketing");
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  const ad = marketing ? "granted" : "denied";
  w.gtag?.("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: ad,
    ad_user_data: ad,
    ad_personalization: ad,
  });
  w.dataLayer?.push({ event: "consent_update", consent_analytics: analytics, consent_marketing: marketing });
}

export default function CookieConsent({ lang, email, privacyHref }: { lang: Lang; email: string; privacyHref: string }) {
  useEffect(() => {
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
  }, [lang, email, privacyHref]);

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
