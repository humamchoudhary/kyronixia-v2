"use client";

import { useEffect, useRef, useState } from "react";

export default function ArticleSidebar({
  headings,
}: {
  headings: { text: string; slug: string }[];
}) {
  const [active, setActive] = useState<string | null>(headings[0]?.slug ?? null);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const nodes = headings
      .map((h) => document.getElementById(h.slug))
      .filter((n): n is HTMLElement => Boolean(n));
    if (nodes.length === 0) return;

    observer.current?.disconnect();
    observer.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -72% 0px", threshold: [0, 1] },
    );
    nodes.forEach((n) => observer.current?.observe(n));
    return () => observer.current?.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page">
      <p className="legend text-[9px]">On this page</p>
      <ul className="mt-4 flex flex-col border-l border-panel-edge">
        {headings.map((h) => {
          const isActive = active === h.slug;
          return (
            <li key={h.slug}>
              <a
                href={`#${h.slug}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px block border-l-2 py-2 pl-4 text-[0.85rem] leading-snug transition-colors duration-200 ${
                  isActive
                    ? "border-lamp text-ivory"
                    : "border-transparent text-ivory-faint hover:text-ivory-dim"
                }`}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
