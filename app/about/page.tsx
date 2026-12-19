import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Kyronixia: business systems",
  description:
    "Kyronixia builds business systems for small teams: Kyro OS plus custom web, mobile, cloud and software work. Meet the practice behind the operating system.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About Kyronixia",
    description:
      "Kyronixia builds business systems for small teams: Kyro OS plus custom web, mobile, cloud and software work.",
    url: "/about",
    images: ["/opengraph-image.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-28 lg:pt-32">
      <div className="shell pb-20 sm:pb-24">
        <header className="max-w-[48rem]">
          <p className="legend text-[9px]">Kyronixia · business systems for small teams</p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,1.3rem+4vw,3.9rem)] font-black leading-[0.98]">
            We build the system your business runs on.
          </h1>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ivory-dim">
            Kyronixia is the practice behind Kyro OS and the custom work around it. We
            help small and medium-sized businesses replace disconnected tools with a
            clearer system, then build the parts a platform cannot cover.
          </p>
        </header>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            ["5+", "years operating"],
            ["150+", "projects delivered"],
            ["50+", "clients and partners"],
          ].map(([figure, label]) => (
            <div key={label} className="subpanel p-6">
              <p className="font-display text-4xl font-black text-ivory">{figure}</p>
              <p className="legend mt-3 text-[9px]">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <section aria-labelledby="two-offers" className="lg:col-span-7">
            <p className="legend text-[9px]">Two offers, one practice</p>
            <h2 id="two-offers" className="mt-4 font-display text-3xl font-black">
              Platform when it fits. Custom work when it does not.
            </h2>
            <div className="mt-6 space-y-5 text-[0.98rem] leading-relaxed text-ivory-dim">
              <p>
                <strong className="text-ivory">Kyro OS</strong> is a pre-launch operating
                system for business, bringing CRM, ERP, HR, mail, chatbots, marketing
                automation, SEO, analytics, integrations and workflows into one place. Its
                published plans start at £50 per month,
                with full API access on every tier.
              </p>
              <p>
                <strong className="text-ivory">Custom services</strong> cover tailored
                websites, mobile apps, cloud infrastructure and software. These are scoped
                and quoted per project, not included in the Kyro OS subscription.
              </p>
              <p>
                Every custom project includes one month of free support, testing and
                maintenance. Fixed-price maintenance plans follow.
              </p>
            </div>
          </section>

          <aside className="subpanel h-fit p-6 lg:col-span-5">
            <p className="legend text-[9px]">What we believe</p>
            <ul className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-ivory-dim">
              <li>Outcomes before technology.</li>
              <li>Specific claims instead of launch-page noise.</li>
              <li>Documented systems that your team can own.</li>
              <li>An honest answer, including when we are not the right fit.</li>
            </ul>
          </aside>
        </div>

        <div className="mt-16 border-t border-panel-seam pt-8">
          <p className="max-w-[42rem] text-[0.95rem] leading-relaxed text-ivory-dim">
            Have a system that is costing more attention than it saves? Bring the current
            stack and the problem it creates. We will tell you whether it needs a patch,
            a custom build or no change at all.
          </p>
          <Link href="/#contact" className="key mt-6 inline-flex px-6 py-3.5 text-[12px]">
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
