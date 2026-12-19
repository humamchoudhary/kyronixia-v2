import Reveal from "../Reveal";
import PanelHeading from "../PanelHeading";

const lines = [
  {
    no: "01",
    name: "Chatbots",
    claim: "Build and manage intelligent chatbots in minutes.",
    spec: "Prebuilt templates · conversation limits per plan",
    cord: "var(--color-cord-red)",
  },
  {
    no: "02",
    name: "Marketing automation",
    claim: "Plan, execute and measure multichannel campaigns.",
    spec: "Contact and campaign allowances per plan",
    cord: "var(--color-cord-green)",
  },
  {
    no: "03",
    name: "SEO assistant",
    claim: "Optimise content and monitor ranking performance.",
    spec: "Automatic auditing",
    cord: "var(--color-cord-ochre)",
  },
  {
    no: "04",
    name: "Analytics hub",
    claim: "See the full picture across every connected app.",
    spec: "Basic reporting on Starter · custom dashboards on Scale",
    cord: "var(--color-cord-blue)",
  },
  {
    no: "05",
    name: "Integrations",
    claim: "Connect the tools you already run.",
    spec: "GitHub, Slack, HubSpot and dozens more",
    cord: "var(--color-cord-red)",
  },
  {
    no: "06",
    name: "Workflow engine",
    claim: "Automate the processes you repeat by hand.",
    spec: "Full API access on every plan, Starter included",
    cord: "var(--color-cord-green)",
  },
];

export default function Hub() {
  return (
    <section id="hub" aria-labelledby="hub-title" className="scroll-mt-20 border-t border-panel-edge py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <PanelHeading
            id="hub-title"
            title={
              <>
                Six subscriptions,
                <br />
                one exchange.
              </>
            }
            intro="Kyro Hub is the platform the six lines terminate in. Every plan carries full API access, so the exchange is open from the first tier."
          />
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-12 sm:mt-14">
            {lines.map((line) => (
              <li
                key={line.no}
                id={`ln-${line.no}`}
                className="group scroll-mt-24 border-t border-panel-seam last:border-b"
              >
                <div className="grid gap-x-6 gap-y-2 py-6 sm:py-7 lg:grid-cols-12 lg:items-baseline">
                  <div className="flex items-baseline gap-4 lg:col-span-4">
                    <span
                      className="mt-1 h-[2px] w-7 shrink-0 self-start transition-all duration-300 group-hover:w-11"
                      style={{ background: line.cord }}
                      aria-hidden
                    />
                    <div>
                      <span className="block font-display text-[10px] font-bold tracking-[0.2em] text-ivory-faint">
                        LN {line.no}
                      </span>
                      <h3 className="mt-1 font-display text-[1.2rem] font-bold leading-tight text-ivory sm:text-[1.35rem]">
                        {line.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[0.98rem] leading-relaxed text-ivory-dim lg:col-span-5">
                    {line.claim}
                  </p>
                  {/* Nothing floats unexplained: the spec sits beside the claim. */}
                  <p className="legend text-[10px] leading-[1.6] lg:col-span-3 lg:text-right">
                    {line.spec}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
