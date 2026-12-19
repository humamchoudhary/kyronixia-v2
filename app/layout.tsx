import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    default: "Kyro — every line in your business, patched to one panel",
    template: "%s | Kyro",
  },
  description:
    "Kyro Hub brings chatbots, marketing automation, SEO, analytics, integrations and workflows into one platform with full API access on every plan — and we build the bespoke web, mobile and cloud work it doesn't cover. Built for EU SMEs.",
  keywords: [
    "Kyro Hub",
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
    title: "Kyro — every line in your business, patched to one panel",
    description:
      "Six tools, six bills, six logins. Kyro Hub is one platform with full API access on every plan, from the company that also builds the custom parts.",
    siteName: "Kyro",
    url: "https://kyronixia.com",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kyro — every line in your business, patched to one panel",
      },
    ],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyro — every line in your business, patched to one panel",
    description:
      "One platform for chatbots, marketing, SEO, analytics, integrations and workflows — plus the team that builds the rest.",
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
  alternates: { canonical: "https://kyronixia.com" },
};

export const viewport = {
  themeColor: "#1a1512",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${nullFont.variable} ${chivo.variable} ${archivo.variable}`}>
      <body className="antialiased">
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
