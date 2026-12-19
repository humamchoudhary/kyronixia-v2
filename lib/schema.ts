import { ORG, SITE_URL, OS_URL, OS_STATUS, AUTHORS, absolute } from "./site";
import type { ArticleData, ArticleItem } from "@/types";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/** Stable Organization node. Every other node points at this one by @id. */
export const organizationSchema = () => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: ORG.name,
  legalName: ORG.legalName,
  alternateName: [...ORG.alternateName],
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: ORG.logo, width: 512, height: 512 },
  image: ORG.image,
  slogan: ORG.tagline,
  description: ORG.description,
  email: ORG.email,
  telephone: ORG.telephone,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: ORG.email,
      telephone: ORG.telephone,
      availableLanguage: ["en"],
    },
  ],
  knowsAbout: [
    "Business software consolidation",
    "Marketing automation",
    "Search engine optimisation",
    "Conversational AI and chatbots",
    "Custom web application development",
    "Mobile application development",
    "Cloud infrastructure",
  ],
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: "Kyronixia",
  description: ORG.description,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-GB",
});

/**
 * Kyro OS as a product node, with the published price points. Prices are the
 * ones on the pricing section — do not change one without the other.
 */
export const osSoftwareSchema = () => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#kyro-os`,
  name: "Kyro OS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: OS_URL,
  publisher: { "@id": ORG_ID },
  description:
    "A pre-launch operating system for business, bringing CRM, ERP, HR, mail, chatbots, marketing automation, SEO, analytics, integrations and workflows together with full API access on every plan.",
  featureList: [
    "CRM",
    "ERP",
    "HR",
    "Business mail",
    "Chatbot builder",
    "Marketing automation",
    "SEO assistant",
    "Analytics",
    "Integrations",
    "Workflow engine",
    "Full API access on every plan",
  ],
  offers: [
    { name: "Starter", price: "50" },
    { name: "Growth", price: "100" },
    { name: "Scale", price: "500" },
  ].map((o) => ({
    "@type": "Offer",
    name: o.name,
    price: o.price,
    priceCurrency: "GBP",
    url: `${SITE_URL}/#pricing`,
    availability:
      OS_STATUS === "prelaunch"
        ? "https://schema.org/PreOrder"
        : "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: o.price,
      priceCurrency: "GBP",
      unitText: "month",
      billingDuration: 1,
      billingIncrement: 1,
    },
  })),
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((step, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: step.name,
    item: absolute(step.path),
  })),
});

export const blogSchema = (articles: ArticleItem[]) => ({
  "@type": "Blog",
  "@id": `${SITE_URL}/articles#blog`,
  url: `${SITE_URL}/articles`,
  name: "The Kyronixia Blog",
  description:
    "Plain notes on software, automation and growth for the person running a small or medium-sized business.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-GB",
  blogPost: articles.map((a) => ({
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/articles/${a.id}#article`,
    headline: a.title,
    url: `${SITE_URL}/articles/${a.id}`,
    datePublished: a.datePublished || undefined,
    dateModified: a.dateModified || a.datePublished || undefined,
    description: a.excerpt,
    image: `${SITE_URL}/articles/${a.id}/opengraph-image`,
    author: { "@type": "Organization", name: a.author, "@id": ORG_ID },
  })),
});

export const blogPostingSchema = (article: ArticleData) => {
  const url = `${SITE_URL}/articles/${article.id}`;
  const authorProfile = AUTHORS[article.author];
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    isPartOf: { "@id": `${SITE_URL}/articles#blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: article.title,
    description: article.excerpt,
    articleSection: article.categories,
    keywords: article.categories.join(", "),
    datePublished: article.datePublished || undefined,
    dateModified: article.dateModified || article.datePublished || undefined,
    wordCount: article.wordCount,
    timeRequired: `PT${article.readingTime}M`,
    inLanguage: "en-GB",
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: article.author,
      ...(authorProfile ? { description: authorProfile.description } : {}),
    },
    publisher: { "@id": ORG_ID },
  };
};

/** Wraps nodes in a single @graph so one script tag carries the whole page. */
export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
