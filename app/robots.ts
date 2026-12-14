import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/keystatic"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
