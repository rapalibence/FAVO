/**
 * Jelszavas „Fejlesztés alatt” zár a teljes oldalra.
 *
 * - Bekapcsolás: SITE_PASSWORD környezeti változó a Vercelen (Production), majd redeploy.
 *   Ha nincs beállítva, az oldal nyilvános, mint eddig.
 * - Sikeres belépés után egy httpOnly süti 30 napig megjegyzi a látogatót.
 *   A süti értéke a jelszóból képzett HMAC, ezért jelszócsere után mindenkinek újra be kell lépnie.
 * - A jelszó soha nem kerül a repóba (a repó nyilvános).
 */
export const LOCK_COOKIE = "favo_preview";
export const LOCK_PATH = "/fejlesztes-alatt";
export const LOCK_MAX_AGE = 60 * 60 * 24 * 30;

export function lockPassword(): string | undefined {
  const value = process.env.SITE_PASSWORD?.trim();
  return value ? value : undefined;
}

export async function lockToken(password: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("favo-preview-v1"));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Csak saját oldalon belüli útvonal lehet a belépés utáni cél (nincs nyílt átirányítás). */
export function safeNext(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";
  try {
    const base = "https://favo.invalid";
    const url = new URL(value, base);
    if (url.origin !== base) return "/";
    url.searchParams.delete("hiba");
    return url.pathname + url.search;
  } catch {
    return "/";
  }
}
