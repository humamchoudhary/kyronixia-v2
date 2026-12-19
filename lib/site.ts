/**
 * Single source of truth for the facts search engines and answer engines read
 * off this site. Everything here is verified in PRODUCT.md — nothing in this
 * file may be invented, because it all ends up in structured data.
 */

export const SITE_URL = "https://kyronixia.com";
/** Existing pre-launch host is retained for compatibility while the product is renamed Kyro OS. */
export const OS_URL = "https://hub.kyronixia.com/";
export const OS_STATUS = "prelaunch" as const;

export const ORG = {
  /** Legal/display name. The product and wordmark are "Kyro". */
  legalName: "Kyronixia",
  name: "Kyronixia",
  alternateName: ["Kyro", "Kyro OS"],
  tagline: "Built to last.",
  email: "contact@kyronixia.com",
  telephone: "+92 300 553 1968",
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  description:
    "Kyronixia builds Kyro OS, a pre-launch operating system for business that brings CRM, ERP, HR, mail, chatbots, marketing automation, SEO, analytics, integrations and workflows together with full API access on every plan, and delivers the bespoke work the platform does not cover.",
} as const;

/** The byline on every article. One practice, one voice. */
export const DEFAULT_AUTHOR = "The Kyronixia Team";

export const AUTHORS: Record<
  string,
  { name: string; description: string; url: string }
> = {
  [DEFAULT_AUTHOR]: {
    name: DEFAULT_AUTHOR,
    description:
      "Kyronixia has spent five years building software for small and medium-sized businesses — 150+ projects for 50+ clients and partners. These notes come out of that work.",
    url: `${SITE_URL}/articles`,
  },
};

export const absolute = (pathOrUrl: string): string =>
  /^https?:\/\//.test(pathOrUrl)
    ? pathOrUrl
    : `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
