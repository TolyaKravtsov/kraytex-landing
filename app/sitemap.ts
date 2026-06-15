import type { MetadataRoute } from "next";

const SITE_URL = "https://kraytex.com";
const locales = ["en", "es", "de", "uk", "ru", "pl"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map(locale => ({
    url: locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 1 : 0.8,
  }));
}
