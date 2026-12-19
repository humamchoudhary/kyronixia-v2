import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";

const baseUrl = "https://kyronixia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Only real routes. Hash fragments are not separate pages.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/articles`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/get-quote`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const articlePages: MetadataRoute.Sitemap = getAllArticles().map((article) => {
    const parsed = article.date ? new Date(article.date) : null;
    return {
      url: `${baseUrl}/articles/${article.id}`,
      lastModified: parsed && !Number.isNaN(parsed.valueOf()) ? parsed : now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...staticPages, ...articlePages];
}
