import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { site } from "@/lib/content";
import { isIndexable, siteUrl } from "@/lib/siteUrl";
import "@/styles/webflow.css";
import "@/styles/embeds.css";
import "@/styles/site.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "FAVO – Mondd el a véleményed." }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og.jpg"],
  },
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FAVO",
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  email: site.email,
  telephone: site.phone,
  slogan: "Mondd el a véleményed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={figtree.variable} suppressHydrationWarning>
      <head>
        {/* A beúszó animációk kezdőállapota csak JS mellett aktív (Webflow w-mod-js megfelelője). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if('ontouchstart'in window)document.documentElement.classList.add('touch');",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="body">{children}</body>
    </html>
  );
}
