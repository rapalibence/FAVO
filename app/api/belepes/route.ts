import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { LOCK_COOKIE, LOCK_MAX_AGE, lockPassword, lockToken, safeNext } from "@/lib/previewLock";

const digest = (value: string) => createHash("sha256").update(value).digest();

/** A „Fejlesztés alatt” oldal jelszavas űrlapja ide küld (JS nélkül is működik). */
export async function POST(request: NextRequest) {
  const password = lockPassword();
  const form = await request.formData().catch(() => null);
  const target = new URL(safeNext(form?.get("next")), request.url);

  if (!password) return NextResponse.redirect(target, 303);

  const given = form?.get("password");
  const ok = typeof given === "string" && timingSafeEqual(digest(given.trim()), digest(password));

  if (!ok) {
    // Kis késleltetés a próbálgatás lassítására.
    await new Promise((resolve) => setTimeout(resolve, 700));
    target.searchParams.set("hiba", "1");
    return NextResponse.redirect(target, 303);
  }

  const response = NextResponse.redirect(target, 303);
  response.cookies.set(LOCK_COOKIE, await lockToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: LOCK_MAX_AGE,
  });
  return response;
}
