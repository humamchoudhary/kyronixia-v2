"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export const LINES = [
  { no: "01", label: "Chatbots", cord: "var(--color-cord-red)" },
  { no: "02", label: "Marketing", cord: "var(--color-cord-green)" },
  { no: "03", label: "SEO", cord: "var(--color-cord-ochre)" },
  { no: "04", label: "Analytics", cord: "var(--color-cord-blue)" },
  { no: "05", label: "Integrations", cord: "var(--color-cord-red)" },
  { no: "06", label: "Workflows", cord: "var(--color-cord-green)" },
] as const;

type Cord = { d: string; stroke: string; len: number };

export default function LineField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const jackRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const socketRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  const [box, setBox] = useState({ w: 0, h: 0 });
  const [cords, setCords] = useState<Cord[]>([]);
  const [drawn, setDrawn] = useState(false);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    const socket = socketRef.current;
    if (!wrap || !socket) return;

    const wb = wrap.getBoundingClientRect();
    const sb = socket.getBoundingClientRect();
    setBox({ w: wb.width, h: wb.height });

    const sl = sb.left - wb.left;
    const sr = sl + sb.width;
    const sx = sl + sb.width / 2;
    const sy = sb.top - wb.top;
    const sh = sb.height;
    const topSpread = Math.min(sb.width * 0.3, 56);

    const next: Cord[] = [];
    const last = LINES.length - 1;
    jackRefs.current.forEach((jack, i) => {
      if (!jack) return;
      const jb = jack.getBoundingClientRect();
      const jx = jb.left - wb.left + jb.width / 2;
      const jy = jb.top - wb.top + jb.height;

      const t = last > 0 ? i / last - 0.5 : 0;

      // A patch cord plugs into whichever face of the plate it comes from:
      // the inner lines land on its top edge, the outer ones on its sides.
      const onSide = Math.abs(t) > 0.2;
      const ex = onSide ? (t < 0 ? sl : sr) : sx + (t / 0.2) * topSpread;
      const ey = onSide
        ? sy + Math.min(sh * 0.62, 12 + (Math.abs(t) - 0.2) * sh * 1.9)
        : sy + 2;

      const dy = Math.max(ey - jy, 28);
      // Hangs from its jack, then meets the plate square to the face it enters.
      const c1y = jy + dy * 0.58;
      const c2x = onSide
        ? ex + (t < 0 ? -1 : 1) * Math.min(Math.abs(jx - ex) * 0.45, 70)
        : ex;
      const c2y = onSide ? ey : ey - dy * 0.3;
      const d = `M ${jx} ${jy} C ${jx} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`;
      next.push({ d, stroke: LINES[i].cord, len: 0 });
    });
    setCords(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(wrap);
    window.addEventListener("resize", measure);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // The one authored moment: the cords are patched in, once.
  useEffect(() => {
    if (drawn || cords.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = requestAnimationFrame(() => setDrawn(true));
      return () => cancelAnimationFrame(id);
    }
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        pathRefs.current.forEach((p, i) => {
          if (!p) return;
          const len = p.getTotalLength();
          p.style.transition = "none";
          p.style.strokeDasharray = `${len}`;
          p.style.strokeDashoffset = `${len}`;
          // force reflow so the transition takes
          void p.getBoundingClientRect();
          p.style.transition = `stroke-dashoffset 680ms cubic-bezier(0.16,1,0.3,1) ${70 + i * 60}ms`;
          p.style.strokeDashoffset = "0";
        });
        window.setTimeout(() => setDrawn(true), 70 + cords.length * 60 + 680);
      },
      { threshold: 0.2 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, [cords.length, drawn]);

  return (
    <div ref={wrapRef} className="relative pt-5 pb-9 sm:pt-6 sm:pb-11">
      <svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
        width={box.w || undefined}
        height={box.h || undefined}
        aria-hidden="true"
        focusable="false"
      >
        {/* cord casing */}
        {cords.map((c, i) => (
          <path
            key={`casing-${i}`}
            d={c.d}
            fill="none"
            stroke="#000"
            strokeOpacity="0.5"
            strokeWidth={10}
            strokeLinecap="round"
          />
        ))}
        {cords.map((c, i) => (
          <path
            key={`cord-${i}`}
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
            d={c.d}
            fill="none"
            stroke={c.stroke}
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}
      </svg>

      <ul className="relative z-10 mx-auto grid max-w-[560px] grid-cols-3 gap-x-2 gap-y-7 sm:gap-x-4 lg:max-w-[860px] lg:grid-cols-6">
        {LINES.map((line, i) => (
          <li key={line.no} className="flex flex-col items-center">
            {/* One solid plate behind both lines: a cord routed behind a label
                must not reappear in the gap between the name and its number. */}
            <span
              className="mb-2.5 flex flex-col items-center bg-panel-recess px-1.5 py-0.5"
              aria-hidden
            >
              <span className="legend text-center text-[10px] leading-tight sm:text-[11px]">
                {line.label}
              </span>
              <span className="mt-1 font-display text-[9px] font-bold tracking-[0.18em] text-ivory-faint sm:text-[10px]">
                LN {line.no}
              </span>
            </span>
            <Link
              ref={(el) => {
                jackRefs.current[i] = el;
              }}
              href={`/#ln-${line.no}`}
              className="group relative flex size-[46px] items-center justify-center rounded-full sm:size-[52px]"
            >
              <span className="absolute inset-0 rounded-full bg-panel-deep" aria-hidden />
              <span
                className="absolute inset-[4px] rounded-full transition-transform duration-200 group-hover:scale-105"
                style={{
                  background:
                    "linear-gradient(180deg,var(--color-brass-lit) 0%,var(--color-brass) 50%,var(--color-brass-deep) 100%)",
                }}
                aria-hidden
              />
              <span className="absolute inset-[15px] rounded-full bg-panel-deep" aria-hidden />
              <span className="sr-only">{`Line ${line.no}: ${line.label}`}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-16 flex justify-center sm:mt-18">
        <div className="relative">
          <span
            className="pointer-events-none absolute left-1/2 top-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle,rgba(240,180,41,.3) 0%,rgba(240,180,41,0) 68%)",
            }}
            aria-hidden
          />
          <div
            ref={socketRef}
            className="relative bg-ivory px-9 py-3.5 text-center sm:px-12 sm:py-4"
          >
            <p className="font-null text-[26px] leading-none text-panel sm:text-[30px]">kyro.</p>
            <p className="mt-1.5 font-display text-[9px] font-bold uppercase tracking-[0.3em] text-[#685b49] sm:text-[10px]">
              Hub — Exchange
            </p>
          </div>
          <div className="mt-3 flex justify-center gap-2.5" aria-hidden>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span
                key={i}
                className={`size-[7px] rounded-full ${i === 6 ? "lamp-off" : "lamp"} ${
                  drawn ? "opacity-100" : "opacity-0"
                } transition-opacity duration-500`}
                style={{ transitionDelay: `${i * 70}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
