import type { Metadata } from "next";
import { Suspense } from "react";
import GetQuoteClient from "@/components/Get-Quote";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Website, app or software quote",
  description:
    "Tell Kyronixia what you need to build. Request a quote for a website, mobile app, cloud solution or custom software system.",
  alternates: { canonical: "/get-quote" },
  openGraph: {
    type: "website",
    title: "Request a quote | Kyronixia",
    description:
      "Request a quote for a website, mobile app, cloud solution or custom software system.",
    url: "/get-quote",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Kyronixia — business systems for small teams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Request a quote | Kyronixia",
    description:
      "Request a quote for a website, mobile app, cloud solution or custom software system.",
    images: ["/opengraph-image.png"],
  },
};

export default function GetQuotePage() {
  return (
    <>
      <div className="shell pt-28 lg:pt-32">
        <header className="max-w-[44rem]">
          <h1 className="font-display text-[clamp(2.2rem,1.3rem+4vw,3.9rem)] font-black leading-[0.98]">
            Request a quote.
          </h1>
          <p className="mt-5 measure text-[1.02rem] leading-relaxed text-ivory-dim">
            Tell us which line you need and what you&rsquo;re building. You&rsquo;ll see exactly what
            gets sent before it goes.
          </p>
          <div className="mt-8 grid gap-4 text-[0.94rem] leading-relaxed text-ivory-dim sm:grid-cols-3">
            <p>
              <strong className="text-ivory">Tell us the outcome.</strong> A rough brief is
              enough; include the problem, users and anything that must connect.
            </p>
            <p>
              <strong className="text-ivory">See what is sent.</strong> The form shows the
              request before submission, so you can correct it.
            </p>
            <p>
              <strong className="text-ivory">Get a useful answer.</strong> We will scope the
              next step rather than send a generic package.
            </p>
          </div>
          <div className="mt-8 space-y-4 border-t border-panel-seam pt-6 text-[0.94rem] leading-relaxed text-ivory-dim">
            <p>
              <strong className="text-ivory">Useful detail includes:</strong> the tools you
              already use, who will use the result, the process that is currently painful,
              any deadline and whether you need ongoing support. You do not need a finished
              specification.
            </p>
            <p>
              <strong className="text-ivory">What happens next:</strong> we read the request,
              ask only the questions needed to understand the scope and suggest a sensible
              next step. That may be a short discovery call, an estimate or an honest
              recommendation not to build yet.
            </p>
            <p>
              <strong className="text-ivory">Your request is not a commitment.</strong> It
              gives us enough context to respond usefully. If email is easier, you can write
              to{" "}
              <a className="text-ivory underline decoration-lamp/60 underline-offset-4" href="mailto:contact@kyronixia.com">
                contact@kyronixia.com
              </a>{" "}
              instead.
            </p>
          </div>
        </header>
      </div>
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
