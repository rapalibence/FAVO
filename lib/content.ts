/**
 * Az oldal tartalma.
 *
 * - content/hu.json, content/en.json: a látható szövegek nyelvenként
 *   (a tartalomkezelőből, a /keystatic felületről szerkeszthetők)
 * - content/settings.json: nyelvtől független beállítások
 *   (elérhetőség, áruházlinkek, közösségi profilok, jogi oldalak címe)
 * - lib/structure.ts: ikonok, képek, horgonyok
 *
 * Üres szöveg ("") a beállításokban azt jelenti: még nincs megadva, az elem rejtve marad.
 */
import en from "@/content/en.json";
import hu from "@/content/hu.json";
import settingsJson from "@/content/settings.json";
import type { Lang } from "./i18n";

type Item<T> = T[];

export type Copy = {
  meta: { title: string; description: string; ogImageAlt: string };
  misc: {
    skipLink: string;
    download: string;
    comingSoon: string;
    heroWord: string;
    registeredBefore: string;
    registeredMiddle: string;
    registeredAfter: string;
    waitlistNote: string;
    contactTitle: string;
    contactMailSubject: string;
  };
  waitlist: { label: string; title: string; text: string; mailSubject: string; mailBody: string };
  nav: { howItWorks: string; game: string; safety: string; groups: string; faq: string };
  hero: {
    title: string;
    lead: string;
    downloadLabel: string;
    comingSoonLabel: string;
    howLabel: string;
    tags: Item<string>;
  };
  marqueeTopics: Item<string>;
  registeredFallback: string;
  useCases: {
    title: string;
    vote: { title: string; text: string; yes: string; no: string; imageAlt: string };
    ask: { title: string; text: string; imageAlt: string };
    points: { title: string; text: string; imageAlt: string };
  };
  features: { title: string; items: Item<{ title: string; tags: Item<string> }> };
  steps: { title: string; items: Item<{ title: string; text: string; alt: string }> };
  ranks: { title: string; subtitle: string; cta: string; families: Item<{ name: string; text: string }> };
  safety: { title: string; items: Item<{ title: string; text: string }> };
  groups: { title: string; items: Item<{ alt: string; tags: Item<string> }>; cta: string; mailSubject: string };
  testimonials: { title: string; items: Item<{ name: string; age: string; place: string; quote: string }> };
  faq: { title: string; items: Item<{ q: string; a: string }> };
  cta: {
    title: string;
    curious: string;
    newsletterTitle: string;
    placeholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
  };
  footer: {
    productTitle: string;
    companyTitle: string;
    links: {
      howItWorks: string;
      download: string;
      groups: string;
      faq: string;
      roadmap: string;
      about: string;
      blog: string;
      press: string;
      careers: string;
    };
    legal: { privacy: string; terms: string; cookies: string };
    copyright: string;
  };
};

export type Settings = {
  email: string;
  phone: string;
  appStoreUrl: string;
  googlePlayUrl: string;
  registeredCount: string;
  testimonialsEnabled: boolean;
  social: { x: string; instagram: string; youtube: string };
  links: {
    roadmap: string;
    about: string;
    blog: string;
    press: string;
    careers: string;
    privacy: string;
    terms: string;
    cookies: string;
  };
  gtmId: string;
  metaPixelId: string;
};

const COPY: Record<Lang, Copy> = { hu, en };
export const settings: Settings = settingsJson;

/** Csak szerveroldalon (build időben) olvasható: be van-e kötve hírlevél-szolgáltató. */
const newsletterEnabled = Boolean(process.env.NEWSLETTER_WEBHOOK_URL);

const mailto = (email: string, subject: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export function getContent(lang: Lang) {
  const copy = COPY[lang];
  const s = settings;
  return {
    lang,
    copy,
    settings: s,
    /** Mindkét áruházlink megvan-e (különben „Hamarosan” állapot). */
    storesLive: Boolean(s.appStoreUrl && s.googlePlayUrl),
    newsletterEnabled,
    /** A várólista-gomb célja: a feliratkozó űrlap, vagy amíg nincs, egy előre kitöltött e-mail. */
    waitlistHref: newsletterEnabled ? "#letoltes" : mailto(s.email, copy.waitlist.mailSubject, copy.waitlist.mailBody),
    contactHref: mailto(s.email, copy.misc.contactMailSubject),
    groupsHref: mailto(s.email, copy.groups.mailSubject),
    phoneHref: `tel:${s.phone.replace(/[^\d+]/g, "")}`,
  };
}

export type Content = ReturnType<typeof getContent>;
