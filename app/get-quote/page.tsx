import type { Metadata } from "next";
import { Suspense } from "react";
import GetQuoteClient from "@/components/Get-Quote";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Tell us which line you need and what you're building. You'll see exactly what gets sent before it goes.",
};

export default function GetQuotePage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="shell flex min-h-[60vh] items-center justify-center pt-28">
            <p className="legend text-[10px]">Loading the form…</p>
          </div>
        }
      >
        <GetQuoteClient />
      </Suspense>
      <Contact />
    </>
  );
}
