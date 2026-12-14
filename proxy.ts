import { NextResponse, type NextRequest } from "next/server";
import { LOCK_COOKIE, LOCK_PATH, lockPassword, lockToken, safeNext } from "@/lib/previewLock";

/**
 * Ha a SITE_PASSWORD be van állítva, minden oldal helyett a „Fejlesztés alatt” zároló oldal
 * jelenik meg (az URL marad), amíg a látogató meg nem adja a jelszót.
 * Kivétel: statikus fájlok, /api/* és a tartalomkezelő (/keystatic, ott GitHub-belépés véd).
 */
export async function proxy(request: NextRequest) {
  const password = lockPassword();
  const { pathname, search } = request.nextUrl;

  const unlocked = !password || request.cookies.get(LOCK_COOKIE)?.value === (await lockToken(password));
  if (unlocked) {
    return pathname === LOCK_PATH ? NextResponse.redirect(new URL("/", request.url)) : NextResponse.next();
  }

  const failed = request.nextUrl.searchParams.get("hiba") === "1";
  const next = pathname === LOCK_PATH ? "/" : safeNext(pathname + search);

  const headers = new Headers(request.headers);
  headers.set("x-favo-lock-next", next);
  headers.set("x-favo-lock-error", failed ? "1" : "0");

  const response = NextResponse.rewrite(new URL(LOCK_PATH, request.url), { request: { headers } });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!api/|keystatic|_next/|.*\\..*).*)"],
};
