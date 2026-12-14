import type { MetadataRoute } from "next";
import { LANG_PATH, LANGS, PRIVACY_PATH } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";

const abs = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(LANGS.map((l) => [l, abs(LANG_PATH[l])]));
  const privacy = Object.fromEntries(LANGS.map((l) => [l, abs(PRIVACY_PATH[l])]));
  return [
    ...LANGS.map((l) => ({
      url: abs(LANG_PATH[l]),
      changeFrequency: "weekly" as const,
      priority: l === "hu" ? 1 : 0.8,
      alternates: { languages: home },
    })),
    ...LANGS.map((l) => ({
      url: abs(PRIVACY_PATH[l]),
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: { languages: privacy },
    })),
  ];
}
