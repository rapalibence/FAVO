import type { MetadataRoute } from "next";
import { LANG_PATH, LANGS } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";

const abs = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [l, abs(LANG_PATH[l])]));
  return LANGS.map((l) => ({
    url: abs(LANG_PATH[l]),
    changeFrequency: "weekly",
    priority: l === "hu" ? 1 : 0.8,
    alternates: { languages },
  }));
}
