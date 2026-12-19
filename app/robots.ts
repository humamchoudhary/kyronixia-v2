import type { MetadataRoute } from "next";

/**
 * Kyro wants to be cited by answer engines, so the AI crawlers are allowed
 * explicitly rather than left to the wildcard. Naming them is a record of
 * intent: a future "block the AI bots" decision becomes a visible edit here
 * instead of a silent side effect of some other rule.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "cohere-ai",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Nothing to index behind the quote form's POST endpoint.
        disallow: ["/api/"],
      },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://kyronixia.com/sitemap.xml",
    host: "https://kyronixia.com",
  };
}
