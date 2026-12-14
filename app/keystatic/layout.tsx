import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "FAVO – tartalomkezelő",
  robots: { index: false, follow: false },
};

/** Élesben csak GitHub-módban fut (a mentés commit a repóba); addig egy rövid tájékoztató látszik. */
const enabled = process.env.NODE_ENV !== "production" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);

export default function KeystaticLayout() {
  return (
    <html lang="hu">
      <head />
      <body>
        {enabled ? (
          <KeystaticApp />
        ) : (
          <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.5 }}>
            <h1 style={{ fontSize: 24 }}>A tartalomkezelő még nincs bekapcsolva</h1>
            <p>
              Az éles tartalomkezelőhöz a GitHub-belépést kell beállítani a Vercelen (KEYSTATIC_* környezeti változók). A
              lépések a repó README-jében vannak.
            </p>
          </main>
        )}
      </body>
    </html>
  );
}
