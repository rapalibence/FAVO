import type { Metadata } from "next";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin", "latin-ext"], weight: ["400", "700", "900"] });

export const metadata: Metadata = {
  title: "404 – FAVO",
  description: "Az oldal nem található. / Page not found.",
};

/*
 * Közös 404-oldal (a két nyelvnek külön root layoutja van, ezért globális).
 * Szándékosan nem importálja az oldal CSS-fájljait: egy újabb belépési pont
 * megváltoztathatná a stíluslapok sorrendjét a fő oldalon.
 */
const button: React.CSSProperties = {
  display: "inline-block",
  padding: "12px 22px",
  borderRadius: 999,
  background: "linear-gradient(#000, #37393a)",
  color: "#fff",
  fontWeight: 700,
  textDecoration: "none",
};

export default function GlobalNotFound() {
  return (
    <html lang="hu" className={figtree.className}>
      <body style={{ margin: 0, background: "#f8f8ff", color: "#0e0e0f" }}>
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            padding: 24,
            textAlign: "center",
          }}
        >
          <img src="/images/favo-logo.svg" alt="FAVO" width={131} height={50} />
          <h1 style={{ fontSize: 56, fontWeight: 900, margin: "8px 0 0" }}>404</h1>
          <p style={{ fontSize: 18, lineHeight: 1.5, margin: 0 }}>
            Ez az oldal nem található.
            <br />
            <span lang="en">This page could not be found.</span>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "center" }}>
            <a href="/" style={button}>
              Vissza a főoldalra
            </a>
            <a href="/en" lang="en" style={{ color: "#0a78ad", fontWeight: 700, textDecoration: "none" }}>
              Go to the English site →
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
