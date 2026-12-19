import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "../Reveal";

type Plan = {
  no: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  bestFor: string;
  popular: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    no: "01",
    name: "Starter",
    price: 50,
    currency: "£",
    period: "per month",
    bestFor: "New businesses and entrepreneurs getting started.",
    popular: false,
    features: [
      "2 user seats",
      "Up to 500 marketing contacts",
      "3 marketing campaigns",
      "Up to 500 chatbot conversations / mo",
      "Full API access",
      "Basic analytics and reporting",
      "Email support",
    ],
  },
  {
    no: "02",
    name: "Growth",
    price: 100,
    currency: "£",
    period: "per month",
    bestFor: "Growing businesses ready to automate and scale.",
    popular: true,
    features: [
      "Everything in Starter",
      "Up to 10 user seats",
      "Up to 1,000 marketing contacts",
      "5 marketing campaigns",
      "Up to 1,000 chatbot conversations / mo",
      "Full API access",
      "Advanced analytics and reporting",
      "Priority email and chat support",
    ],
  },
  {
    no: "03",
    name: "Scale",
    price: 500,
    currency: "£",
    period: "per month",
    bestFor: "Established companies needing advanced features.",
    popular: false,
    features: [
      "Everything in Growth",
      "Up to 100 user seats",
      "Up to 5,000 marketing contacts",
      "10 marketing campaigns",
      "Unlimited chatbot conversations",
      "Full API access",
      "Custom reporting dashboards",
      "External application integrations",
      "Dedicated account manager",
    ],
  },
];

function PlanPanel({ plan }: { plan: Plan }) {
  return (
    <div
      className={`relative flex h-full flex-col bg-ivory p-6 text-panel sm:p-7 ${
        plan.popular ? "ring-2 ring-panel" : "ring-1 ring-[#c5b89b]"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-[11px] left-6 bg-panel px-3 py-1 font-display text-[9px] font-bold uppercase tracking-[0.16em] text-ivory">
          Most chosen
        </span>
      )}

      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-[1.2rem] font-bold">{plan.name}</h3>
        <span className="font-display text-[10px] font-bold tracking-[0.2em] text-[#685b49]">
          PL {plan.no}
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-2.5">
        <span className="font-display text-[2.9rem] font-black leading-none">
          {plan.currency}
          {plan.price}
        </span>
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#685b49]">
          {plan.period}
        </span>
      </div>

      <p className="mt-3 text-[0.9rem] leading-relaxed text-[#4a4134]">{plan.bestFor}</p>

      <Link
        href="/#contact"
        className={`mt-6 block px-5 py-3.5 text-center text-[12px] ${
          plan.popular
            ? "engraved-key"
            : "border border-panel font-display font-bold uppercase tracking-[0.1em] transition-colors duration-200 hover:bg-panel hover:text-ivory"
        }`}
      >
        Get started
      </Link>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#c5b89b]" aria-hidden />
        <span className="font-display text-[9px] font-bold uppercase tracking-[0.18em] text-[#685b49]">
          Included
        </span>
        <span className="h-px flex-1 bg-[#c5b89b]" aria-hidden />
      </div>

      <ul className="flex flex-col gap-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[0.9rem] leading-snug text-[#4a4134]">
            <Check size={14} strokeWidth={2.5} className="mt-[3px] shrink-0 text-[#8a5f17]" aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <div className="relative bg-[#e7dfcd] px-6 py-14 text-panel shadow-[0_1px_0_rgba(239,231,214,.06)] ring-1 ring-brass-deep sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          {/* bolted at the four corners, like every other plate on this panel */}
          {[
            "left-3 top-3",
            "right-3 top-3",
            "left-3 bottom-3",
            "right-3 bottom-3",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={`pointer-events-none absolute ${pos} size-[9px] rounded-full`}
              style={{
                background:
                  "radial-gradient(circle at 34% 30%,var(--color-brass-lit) 0%,var(--color-brass) 46%,var(--color-brass-deep) 100%)",
                boxShadow: "inset 0 -1px 1px rgba(0,0,0,.45)",
              }}
            />
          ))}
        <Reveal>
          <h2
            id="pricing-title"
            className="font-display text-[clamp(2rem,1.1rem+3.6vw,3.5rem)] font-black leading-[0.98]"
          >
            What the exchange costs.
          </h2>
          <p className="mt-5 measure text-[clamp(0.95rem,0.88rem+0.3vw,1.125rem)] leading-relaxed text-[#4a4134]">
            Three plans on the same scale, so you can read them against each other. Full API
            access on all three.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((p) => (
              <PlanPanel key={p.no} plan={p} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-5 flex flex-col items-start gap-6 bg-panel p-6 text-ivory sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-[1.45rem] font-bold">Enterprise</h3>
                <span className="font-display text-[10px] font-bold tracking-[0.2em] text-ivory-faint">
                  PL 04
                </span>
              </div>
              <p className="mt-3 max-w-[46rem] text-[0.95rem] leading-relaxed text-ivory-dim">
                For large-scale deployments with unique requirements — bespoke integrations,
                custom feature development and service-level agreements. Priced on scope.
              </p>
            </div>
            <Link href="/get-quote?line=PL-04" className="key shrink-0 px-7 py-4 text-[12px]">
              Contact sales
            </Link>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
