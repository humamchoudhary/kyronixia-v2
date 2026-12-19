# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes a date and a concrete "Do instead" action.

## Execution & Validation
1. **[2026-12-19] Keep local and live SEO results separate**
   Do instead: label repository checks as local and report deployment drift separately.
2. **[2026-12-19] Run build and lint after metadata/component edits**
   Do instead: run `npm run build` and `npm run lint` before declaring the audit complete.

## Shell & Command Reliability
1. **[2026-12-19] Avoid shell glob argument splitting**
   Do instead: iterate over explicit files or use quoted paths when invoking audit scripts.
2. **[2026-12-19] Audit artifacts belong outside the repository**
   Do instead: write crawl and page-check output under `/home/humam/kyro/kyronixia.com-audit/`.

## Domain Behavior Guardrails
1. **[2026-12-19] Kyro OS is pre-launch**
   Do instead: use Kyro OS and waitlist/pre-launch language with `PreOrder` availability; never present it as live.
2. **[2026-12-19] Use Kyronixia for search identity**
   Do instead: retain `kyro.` only as visual/product branding, not as the organization search name.

## User Directives
1. **[2026-12-19] Article covers use authored Ink + Ember SVGs**
   Do instead: write static SVGs under `public/images/` using only the nine documented hex values and exactly one `#F08A4B` element per cover.
2. **[2026-12-19] Do not invent company facts**
   Do instead: avoid fabricated founder, address, registration, author or customer details.
3. **[2026-12-19] Leave the audit changes uncommitted**
   Do instead: report the uncommitted working tree and let the user decide when to commit.
