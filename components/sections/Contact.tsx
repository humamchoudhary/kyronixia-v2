import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import CalendlyEmbed from "../CalendlyEmbed";
import Reveal from "../Reveal";
import PanelHeading from "../PanelHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-panel-edge py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col lg:col-span-5">
            <PanelHeading
              id="contact-title"
              title={
                <>
                  Throw the key.
                  <br />
                  We&rsquo;ll pick up.
                </>
              }
              intro="A free 30-minute consultation. Bring the stack you're running now and we'll tell you honestly what consolidates and what doesn't."
            />

            <ul className="mt-9 flex flex-col gap-3 lg:mt-auto lg:pt-9">
              <li className="subpanel flex items-center gap-5 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center border border-panel-edge bg-panel-deep">
                  <Mail size={18} className="text-brass" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="legend block text-[9px]">Email us</span>
                  <Link
                    href="mailto:contact@kyronixia.com"
                    className="inline-flex min-h-[26px] max-w-full items-center truncate py-[2px] text-[0.98rem] text-ivory underline decoration-panel-edge underline-offset-4 transition-colors hover:decoration-lamp"
                  >
                    contact@kyronixia.com
                  </Link>
                </span>
              </li>
              <li className="subpanel flex items-center gap-5 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center border border-panel-edge bg-panel-deep">
                  <Phone size={18} className="text-brass" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="legend block text-[9px]">Call us</span>
                  <Link
                    href="tel:+923005531968"
                    className="inline-flex min-h-[26px] max-w-full items-center truncate py-[2px] text-[0.98rem] text-ivory underline decoration-panel-edge underline-offset-4 transition-colors hover:decoration-lamp"
                  >
                    +92 300 553 1968
                  </Link>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            {/* Calendly will not theme its widget on this plan, so the white
                panel is mounted as deliberate ivory furniture rather than left
                as a hole in the bakelite. */}
            <div className="subpanel relative p-3 sm:p-4">
              <p className="legend px-2 pb-3 pt-2 text-[9px]">Book a meeting — 30 minutes</p>
              {["left-1.5 top-1.5", "right-1.5 top-1.5", "left-1.5 bottom-1.5", "right-1.5 bottom-1.5"].map(
                (pos) => (
                  <span
                    key={pos}
                    aria-hidden
                    className={`pointer-events-none absolute ${pos} z-10 size-[8px] rounded-full`}
                    style={{
                      background:
                        "radial-gradient(circle at 34% 30%,var(--color-brass-lit) 0%,var(--color-brass) 46%,var(--color-brass-deep) 100%)",
                      boxShadow: "inset 0 -1px 1px rgba(0,0,0,.45)",
                    }}
                  />
                ),
              )}
              <div className="overflow-hidden bg-panel-deep ring-1 ring-brass-deep">
                <CalendlyEmbed />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
