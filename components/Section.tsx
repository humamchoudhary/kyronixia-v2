import type { ReactNode } from "react";

/**
 * One continuous panel surface. Sections are divided by seams and recesses,
 * never by alternating full-bleed colour bands.
 */
export default function Section({
  id,
  children,
  recessed = false,
  className = "",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  recessed?: boolean;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative scroll-mt-20 ${recessed ? "recess" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
