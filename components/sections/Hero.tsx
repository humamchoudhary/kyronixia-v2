import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LineField from "../LineField";

const meters = [
  { figure: "50+", label: ["Clients and partners", "on the board"] },
  { figure: "5+", label: ["Years operating"] },
  { figure: "150+", label: ["Projects delivered"] },
];

/* The headline is set line by line so each can be uncovered on its own. */
const headline = [
  { text: "Every line in your", accent: false },
  { text: "business, patched", accent: false },
  { text: "to one panel.", accent: true },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 sm:pt-36 lg:pt-48"
      /* the arming script below sets data-intro before React hydrates */
      suppressHydrationWarning
    >
      {/* Arms the entrance during parse, before first paint, so the animation
          never flashes and never traps the content. Runs synchronously: the
          section is this script's own parent. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;" +
            "var s=document.currentScript,e=s&&s.parentElement;" +
            "if(e)e.setAttribute('data-intro','run');}catch(_){}})();",
        }}
      />
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="legend mb-4 text-[9px]">Business systems for small teams</p>
            <h1 className="font-display text-[clamp(2.4rem,1.1rem+5.2vw,4.75rem)] font-black leading-[0.95] tracking-[-0.035em]">
              {headline.map((line, i) => (
                <span
                  key={line.text}
                  className={`wipe-in block ${line.accent ? "text-lamp" : ""}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {line.text}
                </span>
              ))}
            </h1>
            <p
              className="rise-in mt-7 max-w-[34rem] text-[clamp(1rem,0.93rem+0.3vw,1.14rem)] leading-relaxed text-ivory-dim"
              style={{ animationDelay: "210ms" }}
            >
              CRM, ERP, HR, mail, chatbots, marketing, SEO, analytics, integrations and
              workflows terminate in a single exchange — and the people who run it build
              whatever it doesn&rsquo;t cover.
            </p>
            <div
              className="rise-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "270ms" }}
            >
              <Link href="/#contact" className="key px-7 py-4 text-center text-[13px]">
                Book a consultation
              </Link>
              <a
                href="https://hub.kyronixia.com/"
                target="_blank"
                rel="noreferrer"
                className="key-dark flex items-center justify-center gap-1.5 px-7 py-4 text-[13px]"
              >
                Join the Kyro OS waitlist <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          </div>

          <ul className="flex flex-col gap-3 lg:col-span-5">
            {meters.map((m, i) => (
              <li
                key={m.figure}
                className="rise-in subpanel flex items-center gap-5 px-5 py-4 sm:gap-7 sm:px-6 sm:py-5"
                style={{ animationDelay: `${170 + i * 60}ms` }}
              >
                <span className="size-[7px] shrink-0 rounded-full bg-graphite" aria-hidden />
                <span className="min-w-[4.2rem] font-display text-[clamp(2rem,1.5rem+1.6vw,2.9rem)] font-black leading-none text-ivory sm:min-w-[5.6rem]">
                  {m.figure}
                </span>
                <span className="legend text-[10px] leading-[1.55] sm:text-[11px]">
                  {m.label.map((l, j) => (
                    <span key={j} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Six terminations, named and addressable. */}
      <div
        className="rise-in recess mt-20 border-t border-panel-edge sm:mt-24 lg:mt-28"
        style={{ animationDelay: "360ms" }}
      >
        <div className="shell">
          <LineField />
        </div>
      </div>
    </section>
  );
}
