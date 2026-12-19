---
title: "The European Accessibility Act and Your Website: What an SME Actually Has to Do"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Compliance
  - Web & UX
excerpt: The EAA has applied since June 2025. Whether it catches your business depends on what you sell, not only on how big you are. A plain guide to scope, the microenterprise exemption, what conformance means in practice, and the ten fixes that cover most of it.
metaTitle: "European Accessibility Act: What SME Sites Need"
metaDescription: The EAA has applied since June 2025. Who it catches, how the microenterprise exemption really works, and the ten website fixes that cover most of it.
coverImage: /images/eu-acceess-act.svg
---

If you sell to consumers online in the EU and you are not a microenterprise, the European Accessibility Act probably applies to your website: it has to meet the Act's accessibility requirements, which in practice means WCAG 2.1 AA or better, and you have to publish how it does. The Act — [Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj) — has applied since **28 June 2025**. It sets common accessibility requirements for a range of products and services sold to consumers across the EU, and it is enforced through each member state's own implementing law.

Most of the coverage aimed at small businesses has been written by companies selling accessibility products, and it tends in one of two unhelpful directions: either everybody is about to be fined, or nobody small needs to care. Neither is right. This is the version with the conditions in it.

**This is not legal advice.** The EAA is a directive, which means the rules that bind you are in your own country's implementing legislation, and those differ. Treat this as a map for working out whether you need proper advice, not as a substitute for it.

## What Determines Whether It Applies to You

Three questions, in this order. Size is the last one, not the first — which is where most summaries get it backwards.

### 1. Do you sell a covered product or service to consumers?

The directive lists categories rather than applying to everything. The ones most likely to catch an SME:

- **E-commerce** — selling products or services to consumers online. This is the broadest hook and the one that catches the most small businesses.
- **Consumer banking services**, e-books, and electronic communications services.
- **Passenger transport** services (air, bus, rail, waterborne): their websites, apps and electronic ticketing.
- **Access to audiovisual media services.**

Note what is *not* in the list: an ordinary brochure website for a business that does not sell to consumers online. A plumber's site with a contact form is generally not e-commerce; one that takes bookings and payment online may well be. A B2B software company selling to businesses is not selling to consumers. If nothing you offer falls in a listed category, the EAA does not reach you — though see the final section before concluding you are finished.

### 2. Are you selling to consumers (B2C) or businesses (B2B)?

The EAA is consumer-facing legislation. Pure B2B is generally outside it.

The caveat that matters: "pure" is doing real work in that sentence. If a business customer's employees are end users of your service, or you sell to both, the boundary is less clean than it looks, and this is a question for a lawyer rather than a blog.

### 3. Are you a microenterprise?

Microenterprise, in EU terms, means **fewer than 10 employees** and an **annual turnover or balance sheet total not exceeding €2 million**.

The exemption is narrower than it is usually reported:

- **Microenterprises providing services** are exempt from the service-related obligations.
- **Microenterprises dealing in products** are *not* exempt in the same way — they get relief from some procedural requirements rather than from the accessibility requirements themselves.

So a six-person consultancy running an online booking service is likely exempt. A six-person business manufacturing or distributing a covered product is in a different position. Check which side you are on before relying on being small.

There is also a **disproportionate burden** assessment, available to any business in scope, which can relieve specific requirements. It is not a general opt-out: you must actually carry out and document the assessment against the criteria in Annex VI, tell the relevant authority you are relying on it, and, for a service, renew it at least every five years. "It would cost money" is not an assessment.

## What "Accessible" Means in Practice

The directive sets out functional requirements in Annex I rather than naming a technical standard. In practice, conformance is measured against **EN 301 549**, the European standard for ICT accessibility, whose 2021 edition builds on **WCAG 2.1 Level AA** for web content. A new edition, V4.1.1, was published in September 2026. It is the first written specifically for the EAA and it moves to **WCAG 2.2 Level AA**. Once the Commission cites it in the Official Journal, meeting it gives a legal presumption of conformity. At the time of writing that had not happened, and [the Commission's AccessibleEU centre](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en) still names the 2021 edition as the current reference.

What that means for somebody who has to actually do something: build to WCAG 2.1 AA at minimum. Building to **[WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA** is a better target. It keeps every 2.1 requirement except one that was retired as obsolete, it is the baseline of the new edition of the standard, and a site built to it will not need revisiting when that edition takes effect.

## The Ten Fixes That Cover Most of It

A genuinely accessible site is more than a checklist. But in our experience most of the gap on a typical SME site is in the same ten places, and they are all fixable without a redesign.

1. **Text contrast.** 4.5:1 for body text, 3:1 for large text and for the boundaries of interface components. Light grey on white fails and it is everywhere. Measure it rather than judging it — designers consistently overestimate contrast because they work on good screens.

2. **Every interactive thing reachable by keyboard.** Tab through your whole site without touching the mouse. Every link, button, menu and form field must be reachable, usable, and must not trap you. Custom dropdowns and modals are where this usually breaks.

3. **A visible focus indicator.** You must be able to see where you are while tabbing. Someone removed the browser default outline because it looked untidy on roughly half the sites we review, which makes the site unusable for keyboard users.

4. **Real alt text on meaningful images, and empty alt on decorative ones.** `alt=""` for decoration is correct and better than a description. A description that just repeats the nearby heading is noise.

5. **Form labels that are actually labels.** Properly associated `<label>` elements, not placeholder text. Placeholders vanish on typing, often fail contrast, and are not announced reliably.

6. **Errors identified in text, not just colour.** "Please enter a valid email address" next to the field, programmatically associated with it. A red border alone communicates nothing to a screen reader user or to many colour-blind users.

7. **Headings in order, describing structure.** One `h1`, then `h2`, then `h3`, without skipping levels for visual effect. Screen reader users navigate by headings the way sighted users skim.

8. **Captions on video, transcripts for audio.** Auto-generated captions need correcting; uncorrected ones frequently fail on exactly the terms that matter, which are your product names.

9. **Respect `prefers-reduced-motion`.** Users who have asked their system to reduce motion must not be shown parallax, autoplaying carousels or large transitions. A few lines of CSS.

10. **Touch targets of a usable size.** Roughly 24×24 CSS pixels minimum with adequate spacing, which is the WCAG 2.2 requirement. Small links sitting close together are the most common mobile failure.

Work through those ten and you will have closed most of a typical gap. You will not have *proved* conformance, which needs testing, including with an actual screen reader and actual keyboard-only operation.

## The Accessibility Statement

Where the EAA applies to a service, you are generally expected to publish information about how it meets the accessibility requirements. The practical form of this is an accessibility statement page covering:

- Which standard you conform to, and whether conformance is full or partial.
- Known gaps, honestly listed, with what you are doing about them.
- A contact route for accessibility problems, which somebody actually monitors.
- The date it was last reviewed.

An honest partial-conformance statement is a better position than a false claim of full conformance. Overclaiming is the thing most likely to cause you trouble, because it is checkable.

## Three Things Not to Do

**Do not install an accessibility overlay widget.** The pop-up toolbars promising one-line compliance are widely rejected by disability advocacy organisations, do not deliver conformance, and have themselves been the subject of complaints in several jurisdictions. They are the most heavily marketed answer and the one most likely to leave you both non-compliant and poorer.

**Do not rely on an automated scan.** Automated tools catch a minority of real issues — contrast, missing alt, some structural problems. They cannot tell you whether your alt text is meaningful or your keyboard order is sensible. A clean scan is a floor, not a result.

**Do not treat it as a one-off project.** Accessibility regresses with every content update and every new component. The useful version is a check in your publishing routine, not an audit in a drawer.

## Why This Is Worth Doing Even If You Are Exempt

If you are a microenterprise providing services, you can stop reading at the exemption. Here is why we would not.

Many people encounter a disability or access barrier at some point, and the accessibility fixes above are substantially the same work as the usability and SEO fixes we would recommend anyway. Proper headings, real labels, adequate contrast, keyboard operability and captioned video make a site easier for everybody — including search engines and the AI assistants that now read pages on people's behalf. The overlap between an accessible site and a well-built one is nearly total.

There is also a commercial dimension that catches exempt businesses indirectly. If you sell to larger businesses that are themselves in scope, accessibility conformance starts appearing in their procurement requirements, and the exemption you hold does not help you win their contract.

## Where to Check the Actual Rules

Because this article cannot be your source of truth:

- **Directive (EU) 2019/882** on EUR-Lex, for the directive text and Annex I.
- **Your national implementing legislation**, which is what actually binds you — scope details, enforcement and penalties vary by member state.
- **EN 301 549**, for the technical requirements.
- **WCAG 2.2** at the W3C, for the web-specific criteria in a readable form.

Most of the vendor commentary on this subject, including the parts claiming a second deadline in 2030 that applies to all past content, should be treated as unverified until you have checked it against one of the above.

---

Accessibility work is part of how we build, not a line item we add afterwards. If you want an honest assessment of where an existing site stands — including being told it is in better shape than you feared — [tell us the URL](/get-quote?line=TR-01).

Related: [Why Your 'Creative' Website Design Is Confusing Everyone](/articles/why-your-creative-website-design-is-confusing-everyone) covers the overlap between accessible and simply usable, and [5 Signs Your Website Is Actively Losing You Customers](/articles/5-signs-your-website-is-actively-losing-you-customers) has the self-checks.
