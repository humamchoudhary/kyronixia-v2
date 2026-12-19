"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "https://assets.calendly.com/assets/external/widget.js";
const BOOKING_URL = "https://calendly.com/kyronixia1/30min";

type State = "loading" | "ready" | "failed";

export default function CalendlyEmbed() {
  const [state, setState] = useState<State>("loading");
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!existing) {
      const script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      script.onerror = () => setState("failed");
      document.body.appendChild(script);
    }

    // The widget swaps an iframe into the host; watch for it rather than
    // trusting the script's load event, which fires before the UI exists.
    const host = hostRef.current;
    if (!host) return;
    const check = () => {
      if (host.querySelector("iframe")) {
        setState("ready");
        return true;
      }
      return false;
    };
    if (check()) return;

    const mo = new MutationObserver(() => check());
    mo.observe(host, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => {
      if (!check()) setState((s) => (s === "ready" ? s : "failed"));
    }, 9000);

    return () => {
      mo.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="relative min-h-[560px]">
      <div
        ref={hostRef}
        className="calendly-inline-widget"
        data-url={`${BOOKING_URL}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=15110e&text_color=efe7d6&primary_color=f0b429`}
        style={{ minWidth: "100%", height: 620, maxWidth: "100%" }}
      />

      {state !== "ready" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 text-center">
          {state === "loading" ? (
            <>
              <span
                className="size-2 animate-pulse rounded-full bg-lamp"
                aria-hidden
              />
              <p className="legend text-[9px]">Connecting the calendar…</p>
            </>
          ) : (
            <>
              <p className="max-w-[26rem] text-[0.95rem] leading-relaxed text-ivory-dim">
                The booking calendar didn&rsquo;t load — it may be blocked by your browser or an
                extension. You can still book directly.
              </p>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="key px-6 py-3.5 text-[12px]">
                Open the calendar
              </a>
              <a
                href="mailto:contact@kyronixia.com"
                className="text-[0.88rem] text-ivory-faint underline underline-offset-4 transition-colors hover:text-lamp"
              >
                or email contact@kyronixia.com
              </a>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
