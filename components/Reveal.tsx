"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The page's quiet entrance. It paints visible and is only hidden when JS has
 * confirmed the element starts below the fold, so content can never be left
 * invisible by a missing observer, a failed script or reduced-motion.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    // Only below-fold content is ever hidden.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset.hidden = "true";
    el.style.transitionDelay = `${delay}ms`;

    const show = () => delete el.dataset.hidden;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        show();
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    io.observe(el);

    // Failsafe: an observer that never fires must not cost the visitor content.
    const failsafe = window.setTimeout(show, 4000);
    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
      show();
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
