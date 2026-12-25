import { MetadataRoute } from "next";
import { languageAlternates, locales, siteUrl } from "./utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: { languages: languageAlternates },
  }));
}
