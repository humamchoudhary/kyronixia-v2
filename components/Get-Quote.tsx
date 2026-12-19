"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { TRUNKS } from "./sections/Solutions";

const OPTIONS = [
  ...TRUNKS.map((t) => ({ value: t.title, code: `TR-${t.no}`, spec: t.spec })),
  {
    value: "Enterprise plan",
    code: "PL-04",
    spec: "Bespoke integrations, custom features and SLAs · priced on scope",
  },
];

type Fields = { name: string; email: string; company: string; details: string };
type Errors = Partial<Record<keyof Fields | "solution", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields, solution: string): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "We need a name to address the reply to.";
  if (!f.email.trim()) e.email = "We need an email to send the quote to.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "That doesn't look like an email address.";
  if (!solution) e.solution = "Pick the line you want quoted.";
  if (!f.details.trim()) e.details = "Tell us what you're trying to build.";
  else if (f.details.trim().length < 20)
    e.details = "A little more detail, please — at least a sentence or two.";
  return e;
}

function resolveSolution(sp: URLSearchParams): string | null {
  const line = sp.get("line");
  const legacy = sp.get("solution");
  if (line) {
    const match = OPTIONS.find((o) => o.code.toLowerCase() === line.toLowerCase());
    return match ? match.value : null;
  }
  if (legacy) {
    const match = OPTIONS.find((o) => o.value.toLowerCase() === legacy.toLowerCase());
    return match ? match.value : legacy;
  }
  return null;
}

export default function GetQuoteClient() {
  const searchParams = useSearchParams();
  const [solution, setSolution] = useState(() => resolveSolution(searchParams) ?? "");
  const [lastParams, setLastParams] = useState(() => searchParams.toString());
  const [fields, setFields] = useState<Fields>({ name: "", email: "", company: "", details: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Sync the preselected line when the query string changes. Adjusting state
  // during render (React's recommended pattern) instead of inside an effect.
  if (searchParams.toString() !== lastParams) {
    setLastParams(searchParams.toString());
    const resolved = resolveSolution(searchParams);
    if (resolved !== null) setSolution(resolved);
  }

  const errors = useMemo(() => validate(fields, solution), [fields, solution]);
  const valid = Object.keys(errors).length === 0;
  const show = (k: keyof Fields | "solution") => (touched[k] || submitted) && errors[k];
  const chosen = OPTIONS.find((o) => o.value === solution);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));
  const blur = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setStatus(null);
    if (!valid) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/send-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, solution }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We couldn't send that. Please try again.");
      setStatus({
        type: "success",
        message: "Request received. We'll come back to you within one working day.",
      });
      setFields({ name: "", email: "", company: "", details: "" });
      setSolution("");
      setSubmitted(false);
      setTouched({});
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "We couldn't send that. Please try again, or email contact@kyronixia.com.",
      });
    } finally {
      setSending(false);
    }
  }

  const field = "slot w-full px-4 py-3.5 text-[0.95rem]";

  return (
    <div className="shell pt-10 lg:pt-12">
      <div className="grid gap-8 pb-20 lg:grid-cols-12 lg:gap-10">
        <form noValidate onSubmit={handleSubmit} className="lg:col-span-7">
          <div className="subpanel flex flex-col gap-6 p-6 sm:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="legend block text-[9px]">
                  Your name <span className="text-cord-red-lit">*</span>
                </label>
                <input
                  id="name" name="name" type="text" autoComplete="name" value={fields.name}
                  onChange={set("name")} onBlur={blur("name")}
                  aria-invalid={show("name") ? "true" : undefined}
                  aria-describedby={show("name") ? "err-name" : undefined}
                  className={`${field} mt-2.5`} placeholder="Jane Okafor"
                />
                {show("name") && <FieldError id="err-name">{errors.name}</FieldError>}
              </div>
              <div>
                <label htmlFor="email" className="legend block text-[9px]">
                  Email <span className="text-cord-red-lit">*</span>
                </label>
                <input
                  id="email" name="email" type="email" autoComplete="email" value={fields.email}
                  onChange={set("email")} onBlur={blur("email")}
                  aria-invalid={show("email") ? "true" : undefined}
                  aria-describedby={show("email") ? "err-email" : undefined}
                  className={`${field} mt-2.5`} placeholder="jane@company.eu"
                />
                {show("email") && <FieldError id="err-email">{errors.email}</FieldError>}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="legend block text-[9px]">
                  Company <span className="text-ivory-faint">(optional)</span>
                </label>
                <input
                  id="company" name="company" type="text" autoComplete="organization"
                  value={fields.company} onChange={set("company")}
                  className={`${field} mt-2.5`} placeholder="Okafor &amp; Co."
                />
              </div>
              <div>
                <label htmlFor="solution" className="legend block text-[9px]">
                  Line <span className="text-cord-red-lit">*</span>
                </label>
                <select
                  id="solution" name="solution" value={solution}
                  onChange={(e) => setSolution(e.target.value)} onBlur={blur("solution")}
                  aria-invalid={show("solution") ? "true" : undefined}
                  aria-describedby={show("solution") ? "err-solution" : undefined}
                  className={`${field} mt-2.5 cursor-pointer appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C08A2E' stroke-width='1.8' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
                  }}
                >
                  <option value="">Choose a line…</option>
                  {OPTIONS.map((o) => (
                    <option key={o.code} value={o.value}>
                      {o.code} — {o.value}
                    </option>
                  ))}
                </select>
                {show("solution") && <FieldError id="err-solution">{errors.solution}</FieldError>}
              </div>
            </div>

            <div>
              <label htmlFor="details" className="legend block text-[9px]">
                What are you building? <span className="text-cord-red-lit">*</span>
              </label>
              <textarea
                id="details" name="details" rows={7} value={fields.details}
                onChange={set("details")} onBlur={blur("details")}
                aria-invalid={show("details") ? "true" : undefined}
                aria-describedby={show("details") ? "err-details" : "hint-details"}
                className={`${field} mt-2.5 resize-y`}
                placeholder="What the business does, what's not working now, roughly when you need it, and anything it has to integrate with."
              />
              {show("details") ? (
                <FieldError id="err-details">{errors.details}</FieldError>
              ) : (
                <p id="hint-details" className="mt-2 text-[0.82rem] text-ivory-faint">
                  Goals, timeline and anything it must connect to.
                </p>
              )}
            </div>

            <div className="seam" />

            <div className="flex flex-col gap-4">
              <button type="submit" disabled={sending} className="key flex items-center justify-center gap-2 px-7 py-4 text-[13px]">
                {sending ? (
                  <>
                    <Loader2 size={15} className="animate-spin" aria-hidden /> Sending…
                  </>
                ) : (
                  <>
                    Send the request <ArrowRight size={15} aria-hidden />
                  </>
                )}
              </button>

              {/* Honest gating: say what's missing, where the eye already is. */}
              {!valid && (submitted || Object.keys(touched).length > 0) ? (
                <p className="text-[0.85rem] text-ivory-faint" aria-live="polite">
                  {Object.keys(errors).length} field
                  {Object.keys(errors).length === 1 ? "" : "s"} still needed before this can go.
                </p>
              ) : null}

              {status ? (
                <p
                  role="status"
                  className={`flex items-start gap-2.5 border p-4 text-[0.9rem] leading-relaxed ${
                    status.type === "success"
                      ? "border-cord-green/60 bg-cord-green/10 text-ivory"
                      : "border-danger/60 bg-danger/10 text-ivory"
                  }`}
                >
                  {status.type === "success" ? (
                    <Check size={16} className="mt-0.5 shrink-0 text-cord-green" aria-hidden />
                  ) : (
                    <AlertCircle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />
                  )}
                  {status.message}
                </p>
              ) : null}
            </div>
          </div>
        </form>

        {/* Preview before commit */}
        <aside className="lg:col-span-5">
          <div className="subpanel sticky top-24 p-6 sm:p-7">
            <p className="legend text-[9px]">What gets sent</p>
            <dl className="mt-5 flex flex-col">
              <Row label="Line" value={chosen ? `${chosen.code} — ${chosen.value}` : null} />
              {chosen ? <p className="-mt-1 pb-4 text-[0.82rem] text-ivory-faint">{chosen.spec}</p> : null}
              <Row label="Name" value={fields.name.trim() || null} />
              <Row label="Email" value={fields.email.trim() || null} />
              <Row label="Company" value={fields.company.trim() || "—"} />
              <div className="border-t border-panel-seam py-4">
                <dt className="legend text-[9px]">Brief</dt>
                <dd className="mt-2 whitespace-pre-wrap text-[0.92rem] leading-relaxed text-ivory-dim">
                  {fields.details.trim() || (
                    <span className="text-ivory-faint">Nothing written yet.</span>
                  )}
                </dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-panel-seam pt-5 text-[0.82rem] leading-relaxed text-ivory-faint">
              Goes to contact@kyronixia.com and a copy to you. Typical reply: one working day.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex items-baseline justify-between gap-5 border-t border-panel-seam py-3.5 first:border-t-0">
      <dt className="legend shrink-0 text-[9px]">{label}</dt>
      <dd className={`text-right text-[0.92rem] ${value ? "text-ivory" : "text-ivory-faint"}`}>
        {value ?? "Not set"}
      </dd>
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.82rem] text-danger">
      <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden />
      {children}
    </p>
  );
}
