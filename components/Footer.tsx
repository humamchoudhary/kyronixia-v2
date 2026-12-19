import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sections = {
  Exchange: [
    { name: "Kyro OS", href: "/#hub" },
    { name: "Pricing", href: "/#pricing" },
    { name: "Questions", href: "/#faq" },
    { name: "Blog", href: "/articles" },
    { name: "About Kyronixia", href: "/about" },
  ],
  "Trunk lines": [
    { name: "Tailored web solutions", href: "/get-quote?line=TR-01" },
    { name: "Bespoke mobile apps", href: "/get-quote?line=TR-02" },
    { name: "Cloud solutions", href: "/get-quote?line=TR-03" },
    { name: "Custom software", href: "/get-quote?line=TR-04" },
  ],
  Contact: [
    { name: "contact@kyronixia.com", href: "mailto:contact@kyronixia.com" },
    { name: "+92 300 553 1968", href: "tel:+923005531968" },
    { name: "Book a consultation", href: "/#contact" },
    { name: "Accessibility", href: "/accessibility" },
  ],
};

export default function Footer() {
  return (
    <footer className="recess border-t border-panel-edge">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="font-null text-[30px] leading-none text-ivory">
              kyro.
            </Link>
            <p className="mt-3 max-w-[22rem] text-[0.92rem] leading-relaxed text-ivory-dim">
              One platform for the lines you run, and a team for the ones you don&rsquo;t.
            </p>
            <a
              href="https://hub.kyronixia.com/"
              target="_blank"
              rel="noreferrer"
              className="key-dark mt-6 inline-flex items-center gap-1.5 px-5 py-3 text-[11px]"
            >
              Join the Kyro OS waitlist <ArrowUpRight size={13} aria-hidden />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {Object.entries(sections).map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2 className="legend text-[9px]">{title}</h2>
                <ul className="mt-3 flex flex-col">
                  {links.map((l) => (
                    <li key={l.name}>
                      <Link
                        href={l.href}
                        className="inline-flex min-h-[26px] items-center py-[3px] text-[0.92rem] text-ivory-dim transition-colors duration-200 hover:text-lamp"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="seam my-10" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="legend text-[9px]">
            © {new Date().getFullYear()} Kyronixia — all lines reserved
          </p>
           <p className="legend text-[9px]">Built to last.</p>
        </div>
      </div>
    </footer>
  );
}
