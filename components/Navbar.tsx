"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "Kyro OS", href: "/#hub" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Blog", href: "/articles" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300 ${
        lifted || open
          ? "border-panel-edge bg-panel-rail/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[66px]">
        <Link
          href="/"
          className="font-null text-[28px] leading-none text-ivory transition-opacity hover:opacity-80"
          aria-label="Kyronixia — home"
        >
          kyro.
        </Link>

        {/* Engraved label plates */}
        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="plate px-3.5 py-[7px] text-[11px] transition-colors duration-200 hover:bg-brass-lit lg:text-[12px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="key hidden px-5 py-3 text-[12px] sm:inline-block lg:text-[13px]"
          >
            Book a consultation
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="key-dark flex size-11 items-center justify-center md:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Scrim so the page behind never reads as part of the menu */}
      {open ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setOpen(false)}
          className="fixed inset-0 -z-10 h-screen w-full cursor-default bg-panel/92 md:hidden"
        />
      ) : null}

      {/* Mobile: a panel drawer, not an overlay rail */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="relative border-t border-panel-edge bg-panel-rail md:hidden"
      >
        <nav aria-label="Primary (mobile)" className="shell flex flex-col gap-px py-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-panel-seam py-4 font-display text-[15px] font-bold uppercase tracking-[0.14em] text-ivory"
            >
              {item.label}
              <span className="size-2 rounded-full lamp-off" aria-hidden />
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="key px-5 py-4 text-center text-[13px]"
            >
              Book a consultation
            </Link>
            <a
              href="https://hub.kyronixia.com/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="key-dark flex items-center justify-center gap-1.5 px-5 py-4 text-[13px]"
            >
              Join the Kyro OS waitlist <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
