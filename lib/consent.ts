import type { Lang } from "@/lib/i18n";

/** Csak számokból álló Meta Pixel-azonosító fogadható el (a tartalomkezelőből jön). */
export function validPixelId(id: string | undefined): string | null {
  const value = id?.trim();
  return value && /^\d{10,20}$/.test(value) ? value : null;
}

/** Csak érvényes GTM-azonosító kerülhet a <head>-be (a tartalomkezelőből jön). */
export function validGtmId(id: string | undefined): string | null {
  const value = id?.trim().toUpperCase();
  return value && /^GTM-[A-Z0-9]{4,12}$/.test(value) ? value : null;
}

export const CONSENT_COOKIE = "cc_cookie";

/**
 * A <head> legelején futó kód (Google Consent Mode v2):
 * 1. alapból minden mérés és hirdetési süti TILTVA,
 * 2. ha a látogató korábban már döntött, a döntése azonnal érvényesül,
 * 3. csak ezután töltődik be a Google Tag Manager (Google hivatalos, új GTM-kódja szerint).
 */
export function gtmBootstrap(gtmId: string): string {
  return `(function(){
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var m=document.cookie.match(/(?:^|;\\s*)${CONSENT_COOKIE}=([^;]+)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));var k=c&&c.categories||[];var a=k.indexOf('analytics')>-1?'granted':'denied';var d=k.indexOf('marketing')>-1?'granted':'denied';gtag('consent','update',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});}}catch(e){}
gtag('js',new Date());
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';
var f=document.getElementsByTagName('script')[0];if(f&&f.parentNode){f.parentNode.insertBefore(s,f);}else{document.head.appendChild(s);}
})();`;
}

type ConsentText = {
  consent: { title: string; description: string; acceptAll: string; rejectAll: string; settings: string; privacy: string };
  prefs: {
    title: string;
    acceptAll: string;
    rejectAll: string;
    save: string;
    close: string;
    intro: string;
    necessaryTitle: string;
    necessaryText: string;
    analyticsTitle: string;
    analyticsText: string;
    marketingTitle: string;
    marketingText: string;
    moreTitle: string;
    moreText: (email: string) => string;
  };
  footerLink: string;
};

export const CONSENT_TEXT: Record<Lang, ConsentText> = {
  hu: {
    consent: {
      title: "Sütik a FAVO oldalán",
      description:
        "A működéshez szükséges sütiken túl csak a hozzájárulásoddal mérjük az oldal látogatottságát, és csak így használunk hirdetési sütiket. A döntésedet bármikor módosíthatod a lábléc „Süti-beállítások” linkjén.",
      acceptAll: "Elfogadom mind",
      rejectAll: "Elutasítom",
      settings: "Beállítások",
      privacy: "Adatvédelmi tájékoztató",
    },
    prefs: {
      title: "Süti-beállítások",
      acceptAll: "Elfogadom mind",
      rejectAll: "Elutasítom mind",
      save: "Kiválasztottak mentése",
      close: "Bezárás",
      intro: "Itt kategóriánként eldöntheted, milyen sütiket engedsz. A szükséges sütik nélkül az oldal nem működik, ezért azok nem kapcsolhatók ki.",
      necessaryTitle: "Szükséges sütik",
      necessaryText: "Az oldal alapműködéséhez kellenek, például hogy megjegyezzük a süti-döntésedet.",
      analyticsTitle: "Statisztikai sütik",
      analyticsText:
        "Névtelen látogatottsági adatokat gyűjtenek (például Google Analytics), hogy lássuk, mi működik jól az oldalon, és mit kell javítanunk.",
      marketingTitle: "Marketing sütik",
      marketingText:
        "A hirdetéseink méréséhez és célzásához kellenek (például Meta Pixel és Google Ads), hogy csak releváns FAVO-hirdetéseket láss.",
      moreTitle: "További információ",
      moreText: (email) => `Kérdésed van a sütikkel vagy az adataiddal kapcsolatban? Írj nekünk: <a href="mailto:${email}">${email}</a>.`,
    },
    footerLink: "Süti-beállítások",
  },
  en: {
    consent: {
      title: "Cookies on FAVO",
      description:
        "Apart from the cookies the site needs to work, we only measure visits and use advertising cookies with your consent. You can change your choice any time via “Cookie settings” in the footer.",
      acceptAll: "Accept all",
      rejectAll: "Reject",
      settings: "Settings",
      privacy: "Privacy policy",
    },
    prefs: {
      title: "Cookie settings",
      acceptAll: "Accept all",
      rejectAll: "Reject all",
      save: "Save selection",
      close: "Close",
      intro: "Choose which cookies you allow, category by category. Necessary cookies keep the site working, so they can’t be switched off.",
      necessaryTitle: "Necessary cookies",
      necessaryText: "Required for the site to work, for example to remember your cookie choice.",
      analyticsTitle: "Analytics cookies",
      analyticsText: "Collect anonymous visit statistics (for example Google Analytics) so we can see what works on the site and what to improve.",
      marketingTitle: "Marketing cookies",
      marketingText: "Used to measure and target our ads (for example Meta Pixel and Google Ads), so the FAVO ads you see are relevant.",
      moreTitle: "More information",
      moreText: (email) => `Questions about cookies or your data? Write to us: <a href="mailto:${email}">${email}</a>.`,
    },
    footerLink: "Cookie settings",
  },
};
