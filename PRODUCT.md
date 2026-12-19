# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: owners and operators of small and medium-sized enterprises across the EU — the person who runs the business and also, by default, runs its software. They are not technical buyers. They arrive already paying for several disconnected tools (a CRM, ERP, HR, mail, a chat widget and analytics) and are evaluating whether one operating system plus a partner who can build the custom parts is a better deal than the stack they have.

Secondary: the same owner arriving from a search result on a blog article, reading before they are ready to buy.

## Product Purpose

Kyronixia ("Kyro") sells two things from one site:

1. **Kyro OS** — a pre-launch subscription operating system for business, bringing CRM, ERP, HR, mail, chatbots, marketing automation, SEO, analytics, integrations and workflows into one place, with full API access on every tier. Its pre-launch host is `hub.kyronixia.com`.
2. **Custom services** — bespoke web, mobile, cloud and custom software work, quoted per project.

Success is a booked consultation (Calendly) or a quote request; secondary success is joining the Kyro OS waitlist via the app link.

## Positioning

The combination is the claim a pure SaaS or a pure agency cannot truthfully make: an SME buys the operating system *and* the team that will extend it for them. Full API access is on every tier including the £50 entry plan, which is unusual at that price. The stated audience is deliberately SMEs rather than enterprise — "enterprise-level results at SME budgets".

## Operating Context

- The buyer evaluates on a laptop during a working day, often returns on a phone.
- The sales motion is a consultation call, not self-serve checkout: a Calendly embed is the primary conversion surface on the homepage and the quote page.
- `/get-quote` is reached from a per-solution link and pre-fills the chosen solution; it posts to `/api/send-quote`, which emails via nodemailer.
- A markdown blog at `/articles` (20 published posts in `articles/`, 10 more in `articles_archive/`) is the top-of-funnel; posts carry categories, excerpts, reading time and an auto-generated on-this-page sidebar.

## Capabilities and Constraints

- Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript. `lucide-react` for icons. Articles are filesystem markdown parsed with `gray-matter` + `remark`.
- Kyro OS capabilities confirmed: CRM, ERP, HR, mail, chatbot builder, marketing automation, SEO assistant, analytics, integrations (GitHub, Slack, HubSpot named) and workflow automation.
- Pricing confirmed: Starter £50/mo, Growth £100/mo (marked most popular), Scale £500/mo, plus a quote-only Enterprise tier. Seat, contact, campaign and conversation limits per tier are as listed in `components/sections/Pricing.tsx`.
- **Open product fact:** pricing is denominated in £ while the stated audience is EU SMEs. Not resolved; do not silently convert or invent a second currency.
- Support commitment confirmed: one month of free support, testing and maintenance after every project, then fixed-price maintenance plans.

## Brand Commitments

- **Locked:** the lowercase `kyro.` wordmark, set in the local `Null.otf` face (`fonts/Null.otf`). It survives the redesign exactly as it is.
- **Locked:** the Calendly booking embed (`calendly.com/kyronixia1/30min`), `contact@kyronixia.com`, and `+92 300 553 1968`.
- Legal/display name is Kyronixia; the product and wordmark are "Kyro". Tagline in current use: "The Realistic Realm Of Technology & Power".
- Not locked by the user: the pricing presentation, the blog layout, and the current black/grey/white visual treatment.

## Evidence on Hand

Real and usable as proof (user-confirmed accurate):

- 50+ clients and partners
- 5+ years operating
- 150+ projects completed

Also real: 20 published articles with full text; the Kyro OS capability list; the pricing table; the Calendly availability.

**Absent — must not be fabricated:** no named client logos, no testimonials, no case studies, no screenshots of Kyro OS's actual interface, no press. The four existing solution images (`public/images/web.png`, `mobile_dev.png`, `cloud_sol.png`, `custom_tech.png`) are generic stock, not photographs of Kyro's own work. All 20 article `coverImage` paths referenced in `articles/*.md` point at files that do not exist in `public/images/`.

## Product Principles

1. Sell the consolidation, not the feature count — the buyer's pain is tool sprawl, so the page must make "one operating system instead of a disconnected stack" legible before it lists what Kyro OS does.
2. Two offers, one company — platform and bespoke services must read as one practice, never as two businesses sharing a domain.
3. Speak to a non-technical owner — capability claims land as business outcomes, not architecture.
4. The real numbers carry the credibility — with no logos, testimonials or case studies on hand, the three verified counters and the published writing are the only proof available; design around that scarcity rather than papering over it.
5. Every path ends at a conversation — booked call or quote request, never a dead end.

## Accessibility & Inclusion

No product-specific standard established by the user. Treat WCAG 2.2 AA as the working floor.
