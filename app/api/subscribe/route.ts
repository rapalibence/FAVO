import { NextResponse } from "next/server";

/**
 * Hírlevél-feliratkozás.
 *
 * A Webflow-űrlap a Webflow nélkül nem működik, ezért saját végpontot kapott.
 * A feliratkozást a NEWSLETTER_WEBHOOK_URL címre továbbítja (pl. Make / Zapier /
 * n8n webhook, Brevo vagy Mailchimp integráció, Supabase Edge Function).
 * Ha a változó nincs beállítva, 503-at ad, így senki nem kap hamis
 * „sikeres feliratkozás” visszajelzést.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Spamcsapda: ha a rejtett mezőt kitöltötték, csendben elfogadjuk és eldobjuk.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 256 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    console.warn("[subscribe] NEWSLETTER_WEBHOOK_URL nincs beállítva – a feliratkozás nem került továbbításra.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "favo-web", subscribedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[subscribe] továbbítási hiba", err);
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
  }
}
