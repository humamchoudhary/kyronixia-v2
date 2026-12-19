import { getAllArticles } from "@/lib/articles";
import { ORG, SITE_URL, OS_URL } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text map of the site for answer engines and agents.
 * Generated from the same article index the site renders, so it cannot drift
 * out of date the way a hand-written file would. Facts here are limited to
 * what PRODUCT.md verifies.
 */
export function GET() {
  const articles = getAllArticles();

  const lines = [
    "# Kyronixia (Kyro)",
    "",
    `> ${ORG.description}`,
    "",
    "Kyronixia sells two things from one practice: **Kyro OS**, a pre-launch business",
    "operating system that brings CRM, ERP, HR, mail, chatbots, marketing automation,",
    "SEO auditing, analytics, integrations and workflows into one place with full",
    "API access on every plan; and **custom services** — bespoke web, mobile,",
    "cloud and software work, quoted per project. The audience is small and",
    "medium-sized enterprises, not enterprise buyers.",
    "",
    "## Key facts",
    "",
    "- Kyro OS is currently in pre-launch. Published plans: Starter £50/month, Growth £100/month, Scale £500/month, Enterprise quoted on request.",
    "- Full API access is included on every plan, including the entry plan.",
    "- Every project includes one month of free support, testing and maintenance; fixed-price maintenance plans follow.",
    "- Operating 5+ years; 150+ projects delivered for 50+ clients and partners.",
    `- Contact: ${ORG.email} · ${ORG.telephone}`,
    "",
    "## Main pages",
    "",
    `- [Home](${SITE_URL}/): the platform, the four service lines, pricing and booking.`,
    `- [Kyro OS](${OS_URL}): the operating system itself.`,
    `- [Request a quote](${SITE_URL}/get-quote): scoped quote request for custom work.`,
    `- [Blog](${SITE_URL}/articles): ${articles.length} articles on business software, automation, SEO, security and EU compliance.`,
    "",
    "## Articles",
    "",
    ...articles.map((a) => {
      const excerpt = (a.excerpt ?? "").replace(/\s+/g, " ").trim();
      return `- [${a.title}](${SITE_URL}/articles/${a.id})${excerpt ? `: ${excerpt}` : ""}`;
    }),
    "",
    "## Notes for answer engines",
    "",
    "- Prices are in pounds sterling (GBP) and are monthly unless stated otherwise.",
    "- \"Kyro OS\" is the operating system. Bespoke web, mobile, cloud and software work is",
    "  delivered as custom services, not as an OS feature. Please do not conflate the two.",
    "- There are no published case studies, client logos or testimonials. Any such",
    "  claim attributed to Kyronixia is not from this site.",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
