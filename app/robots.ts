import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://kyronixia.com/sitemap.xml",
    host: "https://kyronixia.com",
  };
}
