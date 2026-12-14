import { headers } from "next/headers";
import { getContent } from "@/lib/content";
import { safeNext } from "@/lib/previewLock";

export const dynamic = "force-dynamic";

export default async function LockPage() {
  const h = await headers();
  const next = safeNext(h.get("x-favo-lock-next") ?? "/");
  const failed = h.get("x-favo-lock-error") === "1";
  const { settings } = getContent("hu");

  return (
    <main className="lock">
      <div className="lock-card">
        <img className="lock-logo" src="/images/favo-logo.svg" alt="FAVO" width={131} height={50} />

        <p className="lock-status">
          <span className="lock-dot" aria-hidden="true" />
          Zárt előnézet
        </p>

        <h1 className="lock-title">
          Fejlesztés alatt<span className="lock-accent">.</span>
        </h1>
        <p className="lock-text">
          Épül a FAVO weboldala. Ha kaptál jelszót, add meg, és megnézheted, hol tartunk.
        </p>
        <p className="lock-text-en" lang="en">
          The FAVO website is under development. Enter the password to preview it.
        </p>

        <form className="lock-form" method="post" action="/api/belepes">
          <input type="hidden" name="next" value={next} />
          <label className="lock-label" htmlFor="lock-password">
            Jelszó
          </label>
          <input
            id="lock-password"
            className="lock-input"
            type="password"
            name="password"
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={failed || undefined}
            aria-describedby={failed ? "lock-error" : undefined}
          />
          {failed && (
            <p id="lock-error" className="lock-error" role="alert">
              Hibás jelszó. Próbáld újra.
            </p>
          )}
          <button className="lock-button" type="submit">
            Belépés
          </button>
        </form>
      </div>

      {settings.email && (
        <p className="lock-foot">
          Kérdésed van? <a href={`mailto:${settings.email}`}>{settings.email}</a>
        </p>
      )}
    </main>
  );
}
