import Link from "next/link";

export const LINES = [
  { no: "01", label: "Chatbots" },
  { no: "02", label: "Marketing" },
  { no: "03", label: "SEO" },
  { no: "04", label: "Analytics" },
  { no: "05", label: "Integrations" },
  { no: "06", label: "Workflows" },
] as const;

/**
 * The termination strip: six named lines on one rule, each addressing its row
 * in the Hub section. The 1px grid gaps are the hairlines, so the dividers stay
 * correct at every breakpoint including wrapped rows — no border bookkeeping.
 */
export default function LineField() {
  return (
    /* -mx-5 cancels the cells' px-5 so each label lands exactly on the page
       grid. The cells carry no outer border, so the overhang is invisible. */
    <ul className="-mx-5 grid grid-cols-2 gap-px bg-panel-seam sm:grid-cols-3 lg:grid-cols-6">
      {LINES.map((line) => (
        <li key={line.no}>
          <Link
            href={`/#ln-${line.no}`}
            className="group flex h-full flex-col gap-2.5 bg-panel-recess px-5 py-7 transition-colors duration-[120ms] hover:bg-panel-raise focus-visible:bg-panel-raise sm:py-8"
          >
            <span className="font-display text-[10px] font-bold tracking-[0.2em] text-ivory-faint transition-colors duration-[120ms] group-hover:text-lamp group-focus-visible:text-lamp">
              LN {line.no}
            </span>
            <span className="legend text-[11px] leading-tight text-ivory">{line.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
