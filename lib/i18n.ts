/** Az oldal nyelvei. A magyar a gyökérben (/), az angol a /en alatt él. */
export const LANGS = ["hu", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "hu";

/** Az egyes nyelvi változatok útvonala. */
export const LANG_PATH: Record<Lang, string> = { hu: "/", en: "/en" };

/** Open Graph locale-ok. */
export const OG_LOCALE: Record<Lang, string> = { hu: "hu_HU", en: "en_US" };

/** A másik nyelv (a nyelvváltóhoz). */
export const otherLang = (lang: Lang): Lang => (lang === "hu" ? "en" : "hu");

/** Az adatvédelmi tájékoztató útvonala nyelvenként. */
export const PRIVACY_PATH: Record<Lang, string> = { hu: "/adatvedelem", en: "/en/privacy" };
