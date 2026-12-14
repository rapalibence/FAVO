import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { getContent } from "@/lib/content";
import { LANG_PATH, LANGS, OG_LOCALE, PRIVACY_PATH, type Lang } from "@/lib/i18n";
import { isIndexable, siteUrl } from "@/lib/siteUrl";
import { gtmBootstrap, validGtmId, validPixelId } from "@/lib/consent";
import CookieConsent from "@/components/CookieConsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "@/styles/webflow.css";
import "@/styles/embeds.css";
import "@/styles/site.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-figtree",
});

const OG_IMAGE: Record<Lang, string> = { hu: "/og.jpg", en: "/og-en.jpg" };

export function buildMetadata(lang: Lang): Metadata {
  const { copy } = getContent(lang);
  const path = LANG_PATH[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: copy.meta.title,
    description: copy.meta.description,
    applicationName: "FAVO",
    alternates: {
      canonical: path,
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, LANG_PATH[l]])), "x-default": LANG_PATH.hu },
    },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url: path,
      siteName: "FAVO",
      title: copy.meta.title,
      description: copy.meta.description,
      images: [{ url: OG_IMAGE[lang], width: 1200, height: 630, alt: copy.meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.meta.title,
      description: copy.meta.description,
      images: [OG_IMAGE[lang]],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/apple-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f8f8ff",
  width: "device-width",
  initialScale: 1,
};

/** A nyelvi változatok közös <html> váza (mindkét nyelvnek saját root layoutja van). */
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const { copy, settings } = getContent(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FAVO",
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    email: settings.email,
    telephone: settings.phone,
    slogan: copy.hero.title,
  };
  const gtmId = validGtmId(settings.gtmId);
  const pixelId = validPixelId(settings.metaPixelId);
  return (
    <html lang={lang} className={figtree.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager + Consent Mode v2: hozzájárulásig minden mérés tiltva. */}
        {gtmId && <script dangerouslySetInnerHTML={{ __html: gtmBootstrap(gtmId) }} />}
        {/* A beúszó animációk kezdőállapota csak JS mellett aktív (Webflow w-mod-js megfelelője). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if('ontouchstart'in window)document.documentElement.classList.add('touch');",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="body">
        {children}
        {(gtmId || pixelId) && (
          <CookieConsent
            lang={lang}
            email={settings.email}
            privacyHref={settings.links.privacy || PRIVACY_PATH[lang]}
            metaPixelId={pixelId}
          />
        )}
      </body>
    </html>
  );
}
