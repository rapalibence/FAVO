import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "@/styles/lock.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "FAVO – Fejlesztés alatt",
  description: "A FAVO weboldala fejlesztés alatt áll.",
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f8ff",
  width: "device-width",
  initialScale: 1,
};

/** A zároló oldal saját, a landingtől független váza. */
export default function LockLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={figtree.variable}>
      <body className="lock-body">{children}</body>
    </html>
  );
}
