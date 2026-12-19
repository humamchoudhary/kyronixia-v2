import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Hub from "@/components/sections/Hub";
import Solutions from "@/components/sections/Solutions";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Hub />
      <Solutions />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
}
