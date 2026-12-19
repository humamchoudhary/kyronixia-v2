import type { ReactNode } from "react";

export default function PanelHeading({
  id,
  title,
  intro,
  align = "left",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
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
