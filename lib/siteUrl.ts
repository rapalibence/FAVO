/**
 * Az oldal kanonikus címe.
 * - Ha a NEXT_PUBLIC_SITE_URL be van állítva (pl. https://favo.hu), az az irányadó,
 *   és ilyenkor a keresők indexelhetik az oldalt.
 * - Enélkül a Vercel production címét használjuk, és az oldal noindex marad,
 *   hogy a félkész tartalom (helykitöltők) ne kerüljön be a keresőkbe.
 */
export const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const siteUrl =
  configuredSiteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const isIndexable = Boolean(configuredSiteUrl);
