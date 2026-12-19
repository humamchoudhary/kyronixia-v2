import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility statement",
  description:
    "Kyronixia's accessibility statement: the standards we work towards, known limitations and how to report an accessibility problem.",
  alternates: { canonical: "/accessibility" },
  openGraph: {
    type: "website",
    title: "Accessibility statement | Kyronixia",
    description:
      "Kyronixia's accessibility statement: working standards, known limitations and how to report a problem.",
    url: "/accessibility",
    images: ["/opengraph-image.png"],
  },
};

export default function AccessibilityPage() {
  return (
    <div className="pt-28 lg:pt-32">
      <div className="shell max-w-[58rem] pb-20 sm:pb-24">
        <header>
          <p className="legend text-[9px]">Reviewed 19 December 2026</p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,1.3rem+4vw,3.9rem)] font-black leading-[0.98]">
            Accessibility statement.
          </h1>
          <p className="mt-6 max-w-[42rem] text-[1.05rem] leading-relaxed text-ivory-dim">
            Kyronixia aims to make this website usable by as many people as possible. We
            use WCAG 2.2 AA as our working target, while recognising that an automated
            check is not proof of full conformance.
          </p>
        </header>

        <div className="article mt-12">
          <h2>What we do</h2>
          <p>
            We use semantic headings, associated form labels, visible keyboard focus,
            descriptive link text, text alternatives for meaningful graphics and
            reduced-motion preferences. We test the main routes with keyboard navigation
            and responsive viewports as part of site changes.
          </p>
          <p>
            Our working target is WCAG 2.2 AA. That target guides design and development,
            but it is not a claim that every page or third-party service conforms at all
            times. We prioritise barriers that prevent people from finding information,
            completing a form or understanding the status of an interaction.
          </p>
          <h2>Known limitations</h2>
          <p>
            Third-party services, including the Calendly booking embed, may not meet the
            same standard as the rest of this site. Some article illustrations are
            generated fallback diagrams rather than editorial images. We do not describe
            either as fully conformant without testing the third-party experience.
          </p>
          <h2>Scope and review</h2>
          <p>
            This statement covers the Kyronixia marketing site, its article pages and the
            quote journey. It does not certify external domains or products linked from
            this site. We review the statement when the site changes materially and update
            the date above when the scope or known limitations change.
          </p>
          <h2>Report a problem</h2>
          <p>
            If you find a barrier, tell us what page you were on, what you were trying to
            do and which device or assistive technology you were using. Email{" "}
            <a href="mailto:contact@kyronixia.com">contact@kyronixia.com</a>. We will
            review the report and reply with what we can do.
          </p>
          <p>
            Please include the page address, a short description of the barrier and whether
            you would prefer a reply by email. Screenshots are useful, but they are
            optional; do not include personal or sensitive information in them.
          </p>
        </div>

        <Link href="/#contact" className="key mt-8 inline-flex px-6 py-3.5 text-[12px]">
          Contact Kyronixia
        </Link>
      </div>
    </div>
  );
}
