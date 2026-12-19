import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import TrunkPlate, { type PlateKind } from "../TrunkPlate";
import PanelHeading from "../PanelHeading";

export const TRUNKS = [
  {
    no: "01",
    title: "Tailored web solutions",
    description:
      "High-performance websites and web applications designed around how your customers actually buy.",
    spec: "Design, build, launch · quoted per project",
    plate: "web" as PlateKind,
    cord: "var(--color-cord-red)",
  },
  {
    no: "02",
    title: "Bespoke mobile apps",
    description:
      "Native and cross-platform applications that put your business in your customer's pocket.",
    spec: "iOS and Android · quoted per project",
    plate: "mobile" as PlateKind,
    cord: "var(--color-cord-green)",
  },
  {
    no: "03",
    title: "Cloud solutions",
    description:
      "Scalable, secure infrastructure so your systems stay available as the business grows.",
    spec: "Migration, hosting, hardening · quoted per project",
    plate: "cloud" as PlateKind,
    cord: "var(--color-cord-ochre)",
  },
  {
    no: "04",
    title: "Custom software",
    description:
      "Software built for the operation you actually run, including the parts Kyro OS doesn't cover.",
    spec: "Discovery to delivery · quoted per project",
    plate: "custom" as PlateKind,
    cord: "var(--color-cord-blue)",
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-title"
      className="recess scroll-mt-20 border-t border-panel-edge py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <Reveal>
          <PanelHeading
            id="solutions-title"
            eyebrow="Custom web, mobile, cloud and software builds"
            title={
              <>
                And the lines
                <br />
                we run by hand.
              </>
            }
            intro="Trunk lines are the work the platform doesn't cover: built for you, quoted per project, delivered by the same people who run the exchange."
          />
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-12 flex flex-col sm:mt-14">
            {TRUNKS.map((t) => (
              <li
                key={t.no}
                id={`tr-${t.no}`}
                className="group scroll-mt-24 border-t border-panel-seam last:border-b"
              >
                <div className="grid gap-5 py-7 sm:gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-panel-edge bg-panel-recess lg:col-span-4 lg:aspect-[4/3]">
                    <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <TrunkPlate kind={t.plate} cord={t.cord} />
                    </div>
                    <span className="legend absolute left-3 top-3 bg-panel/85 px-2 py-1 text-[9px] text-ivory">
                      TR {t.no}
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="font-display text-[1.45rem] font-bold leading-tight text-ivory sm:text-[1.7rem]">
                      {t.title}
                    </h3>
                    <p className="mt-3 max-w-[34rem] text-[0.98rem] leading-relaxed text-ivory-dim">
                      {t.description}
                    </p>
                    <p className="legend mt-4 text-[10px]">{t.spec}</p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <Link
                      href={`/get-quote?line=TR-${t.no}`}
                      className="key-dark inline-flex items-center gap-1.5 px-6 py-3.5 text-[12px]"
                    >
                      Request a quote <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
