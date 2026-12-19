"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "../Reveal";
import PanelHeading from "../PanelHeading";

const faqs = [
  {
    q: "What is Kyro OS?",
    a: "Kyro OS is our pre-launch operating system for business. It brings CRM, ERP, HR, mail, marketing automation, SEO, chatbots, analytics, integrations and workflows into one place, with an API to connect the software you already use.",
  },
  {
    q: "What are your custom services?",
    a: "Custom services are for the problems the platform doesn't solve. We design and build tailored web applications, mobile apps and complex software from the ground up.",
  },
  {
    q: "Do you offer pre-built websites?",
    a: "Yes. For businesses that need a professional site quickly, we offer a range of prebuilt website templates, each at a fixed price for rapid deployment.",
  },
  {
    q: "Who do you typically work with?",
    a: "Small and medium-sized enterprises. Our work is built to deliver enterprise-level results inside the goals and budgets of a growing business.",
  },
  {
    q: "What is your project process like?",
    a: "Collaborative and transparent. We start with discovery calls, move to planning and prototyping with your feedback, then build and launch the production solution.",
  },
  {
    q: "How does your pricing work?",
    a: "Prebuilt templates have a fixed price, custom projects are quoted on scope, and maintenance plans carry a static monthly or annual fee. Every proposal is itemised, with no hidden costs.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes one month of free support, testing and maintenance. After that we offer fixed-price maintenance plans to keep your project secure and up to date.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="recess scroll-mt-20 border-t border-panel-edge py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <PanelHeading
              id="faq-title"
              eyebrow="Frequently asked questions"
              title={
                <>
                  Before you
                  <br />
                  throw the key.
                </>
              }
            />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <ul className="flex flex-col">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q} className="border-t border-panel-seam last:border-b">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`${uid}-panel-${i}`}
                        id={`${uid}-btn-${i}`}
                        className="flex w-full items-start justify-between gap-6 py-5 text-left"
                      >
                        <span
                          className={`font-display text-[1.05rem] font-bold leading-snug transition-colors duration-200 sm:text-[1.15rem] ${
                            isOpen ? "text-lamp" : "text-ivory"
                          }`}
                        >
                          {item.q}
                        </span>
                        <Plus
                          size={18}
                          aria-hidden
                          className={`mt-1 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? "rotate-45 text-lamp" : "text-ivory-faint"
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`${uid}-panel-${i}`}
                      role="region"
                      aria-labelledby={`${uid}-btn-${i}`}
                      className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="measure pb-6 pr-8 text-[0.98rem] leading-relaxed text-ivory-dim">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
