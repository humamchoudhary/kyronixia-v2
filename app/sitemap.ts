import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";

const baseUrl = "https://kyronixia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only real routes. Hash fragments are not separate pages.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/articles`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/get-quote`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/accessibility`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articlePages: MetadataRoute.Sitemap = getAllArticles().map((article) => {
    // Use the ISO fields, not the display date: `new Date("7 November 2025")`
    // is engine-dependent, and lastModified must be the last *edit*, not the
    // original publication, or re-crawls never see the revisions.
    const stamp = article.dateModified || article.datePublished;
    const parsed = stamp ? new Date(stamp) : null;
    return {
      url: `${baseUrl}/articles/${article.id}`,
      lastModified: parsed && !Number.isNaN(parsed.valueOf()) ? parsed : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...staticPages, ...articlePages];
}
