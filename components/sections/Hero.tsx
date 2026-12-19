import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LineField from "../LineField";
import Reveal from "../Reveal";

const meters = [
  { figure: "50+", label: ["Clients and partners", "on the board"] },
  { figure: "5+", label: ["Years operating"] },
  { figure: "150+", label: ["Projects delivered"] },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 lg:pt-24">
      <div className="shell">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.4rem,1.1rem+5.2vw,4.75rem)] font-black leading-[0.95] tracking-[-0.035em]">
              Every line in your
              <br />
              business, patched
              <br className="hidden sm:block" />{" "}
              <span className="text-lamp">to one panel.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[clamp(1rem,0.93rem+0.3vw,1.14rem)] leading-relaxed text-ivory-dim">
              Chatbots, marketing, SEO, analytics, integrations and workflows terminate in a
              single exchange — and the people who run it build whatever it doesn&rsquo;t cover.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/#contact" className="key px-7 py-4 text-center text-[13px]">
                Book a consultation
              </Link>
              <a
                href="https://hub.kyronixia.com/"
                target="_blank"
                rel="noreferrer"
                className="key-dark flex items-center justify-center gap-1.5 px-7 py-4 text-[13px]"
              >
                Open the Hub <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <ul className="flex flex-col gap-3">
              {meters.map((m) => (
                <li
                  key={m.figure}
                  className="subpanel flex items-center gap-5 px-5 py-4 sm:gap-7 sm:px-6 sm:py-5"
                >
                  <span className="size-[7px] shrink-0 rounded-full bg-panel-edge" aria-hidden />
                  <span className="min-w-[4.2rem] font-display text-[clamp(2rem,1.5rem+1.6vw,2.9rem)] font-black leading-none text-ivory sm:min-w-[5.6rem]">
                    {m.figure}
                  </span>
                  <span className="legend text-[10px] leading-[1.55] sm:text-[11px]">
                    {m.label.map((l, i) => (
                      <span key={i} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Line field: the six terminations and the exchange */}
      <div className="recess mt-8 border-t border-panel-edge sm:mt-9">
        <div className="shell">
          <p className="legend pt-4 text-center text-[9px] tracking-[0.3em] sm:text-[10px]">
            Line field — six terminations, one exchange
          </p>
          <LineField />
        </div>
      </div>
    </section>
  );
}
