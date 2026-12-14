/**
 * Az oldal szerkezeti adatai: horgonyok, ikonok, képek, rangjelvények.
 * Ezek nyelvtől függetlenek, ezért nem a tartalomkezelőben, hanem itt vannak.
 * A szövegek (content/hu.json, content/en.json) ugyanilyen sorrendben,
 * ugyanennyi elemmel tartoznak hozzájuk.
 */

/** Menüpontok horgonyai, a menü sorrendjében. A szekciók azonosítói nyelvtől függetlenek. */
export const NAV = [
  { key: "howItWorks", href: "#hogyan-mukodik" },
  { key: "game", href: "#jatek" },
  { key: "safety", href: "#biztonsag" },
  { key: "groups", href: "#csoportok" },
  { key: "faq", href: "#gyik" },
] as const;

export type NavKey = (typeof NAV)[number]["key"];

/** „Egy app…” kártyák ikonjai. */
export const FEATURE_ICONS = [
  { icon: "/images/icon-palette.svg", iconW: 45 },
  { icon: "/images/icon-shield.svg", iconW: 35 },
  { icon: "/images/icon-pin.svg", iconW: 21 },
  { icon: "/images/icon-trophy.svg", iconW: 43 },
  { icon: "/images/icon-token.svg", iconW: 39 },
] as const;

/** A 4 lépés telefonos képernyőképei. */
export const STEP_IMAGES = ["/images/step-1.webp", "/images/step-2.webp", "/images/step-3.webp", "/images/step-4.webp"] as const;

/**
 * Rangok – a 2026-11-12-i végleges ranglista: Szikra (3 szint), Láng (3), Csillag (3),
 * Legenda (2), FAVO One (1). A jelvényeken nincs szám: a szintet a szikrák / lángok /
 * csillagok száma mutatja (public/images/rank-*.svg).
 */
export type RankSymbol = "spark" | "flame" | "star";

export const RANK_FAMILIES: { symbol: RankSymbol; one?: boolean; levels: string[] }[] = [
  { symbol: "spark", levels: ["/images/rank-szikra-1.svg", "/images/rank-szikra-2.svg", "/images/rank-szikra-3.svg"] },
  { symbol: "flame", levels: ["/images/rank-lang-1.svg", "/images/rank-lang-2.svg", "/images/rank-lang-3.svg"] },
  { symbol: "star", levels: ["/images/rank-csillag-1.svg", "/images/rank-csillag-2.svg", "/images/rank-csillag-3.svg"] },
  { symbol: "star", levels: ["/images/rank-legenda-1.svg", "/images/rank-legenda-2.svg"] },
  { symbol: "spark", one: true, levels: ["/images/rank-favo-one.svg"] },
];

/** Biztonsági kártyák háttere és ikonja. */
export const SAFETY_ITEMS = [
  { card: "/images/safety-card-purple.webp", icon: "/images/safety-smartphone.svg", iconClass: "" },
  { card: "/images/safety-card-blue.svg", icon: "/images/safety-storage.webp", iconClass: "_2nd-img" },
  { card: "/images/safety-card-green.svg", icon: "/images/safety-globe.svg", iconClass: "" },
] as const;

/** Csoport-kártyák képei. */
export const GROUP_IMAGES = ["/images/group-friends.webp", "/images/group-schools.webp", "/images/group-cities.webp"] as const;

/** Lábléc „Termék” oszlopa: belső horgonyok, illetve a beállításokból jövő külső link. */
export const FOOTER_PRODUCT = [
  { key: "howItWorks", href: "#hogyan-mukodik" },
  { key: "download", href: "#letoltes" },
  { key: "groups", href: "#csoportok" },
  { key: "faq", href: "#gyik" },
  { key: "roadmap", setting: "roadmap" },
] as const;

export const FOOTER_COMPANY = ["about", "blog", "press", "careers"] as const;
export const FOOTER_LEGAL = ["privacy", "terms", "cookies"] as const;
