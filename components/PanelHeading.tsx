import type { ReactNode } from "react";

export default function PanelHeading({
  id,
  title,
  intro,
  eyebrow,
  align = "left",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {eyebrow ? <p className="legend mb-4 text-[9px]">{eyebrow}</p> : null}
      <h2
        id={id}
        className="font-display text-[clamp(2rem,1.1rem+3.6vw,3.5rem)] font-black leading-[0.98] text-ivory"
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 measure text-[clamp(0.95rem,0.88rem+0.3vw,1.125rem)] leading-relaxed text-ivory-dim ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
