import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { graph, organizationSchema, websiteSchema, osSoftwareSchema } from "@/lib/schema";

const nullFont = localFont({
  src: "../fonts/Null.otf",
  variable: "--font-null-face",
  display: "swap",
});

const chivo = localFont({
  src: [
    { path: "../fonts/chivo-latin.woff2", style: "normal" },
    { path: "../fonts/chivo-latin-ext.woff2", style: "normal" },
  ],
  variable: "--font-chivo",
  display: "swap",
  weight: "400 900",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const archivo = localFont({
  src: [
    { path: "../fonts/archivo-latin.woff2", style: "normal" },
    { path: "../fonts/archivo-latin-ext.woff2", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
  weight: "400 800",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kyronixia.com"),
  title: {
    default: "Kyronixia — business systems for small teams",
    template: "%s | Kyronixia",
  },
  description:
    "Kyro OS is a pre-launch business operating system bringing CRM, ERP, HR, mail, chatbots, marketing, SEO, analytics and workflows together.",
  keywords: [
    "Kyro OS",
    "CRM software",
    "ERP software",
    "HR software",
    "business email platform",
    "all-in-one business platform",
    "SME software consolidation",
    "marketing automation platform",
    "chatbot builder",
    "SEO assistant tool",
    "workflow automation",
    "custom web development",
    "bespoke mobile app development",
    "cloud solutions",
    "EU SME digital solutions",
  ],
  authors: [{ name: "Kyronixia" }],
  creator: "Kyronixia",
  publisher: "Kyronixia",
  openGraph: {
    type: "website",
    title: "Kyronixia — business systems for small teams",
    description:
      "Kyro OS is a pre-launch business operating system bringing CRM, ERP, HR, mail, chatbots, marketing, SEO, analytics and workflows together.",
     siteName: "Kyronixia",
    url: "https://kyronixia.com",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kyronixia — business systems for small teams",
      },
    ],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyronixia — business systems for small teams",
    description:
      "Kyro OS brings CRM, ERP, HR, mail, marketing, SEO, analytics and workflows together — plus the team that builds the rest.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Technology",
  manifest: "/site.webmanifest",
  /**
   * No `alternates` here on purpose. Next merges parent metadata into every
   * child route, so a canonical set at the root is inherited verbatim: it
   * previously pointed /articles and all 20 article URLs at the homepage and
   * told Google they were duplicates of it. Each route declares its own.
   */
};

export const viewport = {
  themeColor: "#0d121b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${nullFont.variable} ${chivo.variable} ${archivo.variable}`}>
      <body className="antialiased">
        <JsonLd
          data={graph(organizationSchema(), websiteSchema(), osSoftwareSchema())}
        />
        <a
          href="#main"
          className="key sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:px-5 focus:py-3 focus:text-[13px]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
