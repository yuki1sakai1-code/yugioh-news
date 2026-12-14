import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    entries.push(
      {
        url: `${SITE_URL}/${locale}`,
        lastModified: now,
        changeFrequency: "hourly",
        priority: 1.0,
      },
      {
        url: `${SITE_URL}/${locale}/formats/1103`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${SITE_URL}/${locale}/formats/1209`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${SITE_URL}/${locale}/automation`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.6,
      },
      {
        url: `${SITE_URL}/${locale}/about`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.5,
      },
      {
        url: `${SITE_URL}/${locale}/privacy`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.4,
      },
      {
        url: `${SITE_URL}/${locale}/contact`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.4,
      }
    );

    for (const article of articles) {
      entries.push({
        url: `${SITE_URL}/${locale}/news/${article.slug}`,
        lastModified: new Date(article.updatedAt || article.publishedAt),
        changeFrequency: "daily",
        priority: 0.85,
      });
    }
  }

  return entries;
}
