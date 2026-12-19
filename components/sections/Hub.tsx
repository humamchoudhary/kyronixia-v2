import Reveal from "../Reveal";
import PanelHeading from "../PanelHeading";

const lines = [
  {
    no: "01",
    name: "CRM",
    claim: "Keep customer records, conversations and follow-up in one place.",
    spec: "One contact record across the operating system",
    cord: "var(--color-cord-red)",
  },
  {
    no: "02",
    name: "ERP",
    claim: "Run the operational work behind the business.",
    spec: "Processes, records and reporting in one system",
    cord: "var(--color-cord-green)",
  },
  {
    no: "03",
    name: "HR",
    claim: "Keep the people side of the business organised.",
    spec: "People operations alongside the work they support",
    cord: "var(--color-cord-ochre)",
  },
  {
    no: "04",
    name: "Mail",
    claim: "Handle business communication without another disconnected tool.",
    spec: "Business email connected to the rest of the system",
    cord: "var(--color-cord-blue)",
  },
  {
    no: "05",
    name: "Chatbots",
    claim: "Build and manage intelligent chatbots in minutes.",
    spec: "Prebuilt templates · conversation limits per plan",
    cord: "var(--color-cord-red)",
  },
  {
    no: "06",
    name: "Marketing automation",
    claim: "Plan, execute and measure multichannel campaigns.",
    spec: "Contact and campaign allowances per plan",
    cord: "var(--color-cord-green)",
  },
  {
    no: "07",
    name: "SEO assistant",
    claim: "Optimise content and monitor ranking performance.",
    spec: "Automatic auditing",
    cord: "var(--color-cord-ochre)",
  },
  {
    no: "08",
    name: "Analytics",
    claim: "See the full picture across every connected app.",
    spec: "Basic reporting on Starter · custom dashboards on Scale",
    cord: "var(--color-cord-blue)",
  },
  {
    no: "09",
    name: "Integrations",
    claim: "Connect the tools you already run.",
    spec: "GitHub, Slack, HubSpot and dozens more",
    cord: "var(--color-cord-red)",
  },
  {
    no: "10",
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
            eyebrow="Kyro OS · the business operating system"
            title={
              <>
                Every business line,
                <br />
                one operating system.
              </>
            }
            intro="Kyro OS is a pre-launch operating system for business: CRM, ERP, HR, mail, chatbots, marketing, SEO, analytics, integrations and workflows in one place. Published plans carry full API access, including the first tier."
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
