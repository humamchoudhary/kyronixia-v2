---
title: 5 Signs Your Website Is Actively Losing You Customers
date: 2025-11-07
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Web & UX
  - Growth
coverImage: /images/losing-customers.svg
excerpt: A website does not fail loudly. It leaks. Here are five specific, measurable signs that yours is costing you customers — and how to check each one in an afternoon without hiring anybody.
metaDescription: "Five measurable signs your website is costing you customers — mobile failures, slow loads, unclear copy — and how to check each one yourself in an afternoon."
---

A website is probably losing customers if it fails on a phone, loads slowly, hides what you do, makes contact difficult or does not protect the connection. None of those failures sends you a polite message; people simply leave.

That is what makes this particular problem expensive: it is invisible from the inside. You know where everything is on your own site. You visit it on a desktop, on a fast connection, already knowing what you are looking for. Your customers do none of those things.

Below are five signs that a site is actively losing business, each with a way to check it yourself. None of these require a developer, a budget, or an agency. You can work through all five in an afternoon.

## 1. It Fails on a Mid-Range Phone on Mobile Data

"Mobile-friendly" has quietly come to mean "the text reflows and nothing is cut off." That is the floor, not the bar. The real test is whether somebody can complete your primary action — call you, request a quote, book a slot — one-handed, on a four-year-old Android, on a patchy connection, in under a minute.

Most small business sites fail this test for reasons that look trivial on a laptop:

- **Tap targets too small or too close together.** A phone number rendered as 13px text sitting next to a navigation link is a coin toss, not a link. [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/) sets a 24×24 CSS-pixel minimum for most targets, with exceptions and spacing requirements. If you sell to EU consumers, check whether the [European Accessibility Act](/articles/european-accessibility-act-for-sme-websites) reaches you.
- **Forms that demand a keyboard dance.** A phone-number field that does not set the numeric keypad, an email field that autocapitalises the first letter, a date field that forces manual typing. Each of these adds friction, and friction on mobile compounds fast.
- **Interstitials.** Cookie banner, then newsletter popup, then a chat widget sliding in over the "Call us" button. On a 360px-wide screen, three overlays leave nothing visible.

**How to check it:** pick up your own phone, turn off Wi-Fi, and try to hire your own business. Do not navigate from memory — start at a Google search for what you do. Time it. If you cannot finish in a minute, neither can anyone else.

## 2. It Is Slow in the Way That Actually Matters

"Slow" is not a feeling, and it is not one number. Google measures three things, at the 75th percentile of real visitors, and the thresholds are published and stable:

| Metric | What it measures | Good |
|---|---|---|
| LCP (Largest Contentful Paint) | How long until the main content appears | 2.5 seconds or less |
| INP (Interaction to Next Paint) | How long the page takes to respond when tapped | 200ms or less |
| CLS (Cumulative Layout Shift) | How much the layout jumps around while loading | 0.1 or less |

The one that quietly costs business can be CLS. A page that loads in two seconds but shifts under the reader's thumb as a late banner image arrives can produce mis-taps, back-button presses, and the distinct impression that the business is careless. Reserve the space for images and embeds by setting explicit width and height, and stop injecting content above existing content after load.

**How to check it:** run your homepage and your single most important page through [PageSpeed Insights](https://pagespeed.web.dev/). Ignore the lab score at the top — the number out of 100 is a diagnostic, not a grade. Read the field data section, which is what real visitors experienced. If there is no field data, your traffic may be too low for Google to have collected it.

## 3. Visitors Cannot Tell What You Do in Five Seconds

This is the most common failure and the least often diagnosed, because it does not show up in any tool.

Open your homepage and read only what is visible before scrolling. Can a stranger answer: what does this company sell, who is it for, and what do I do next? A surprising number of SME homepages lead with a mood — a stock photograph, a slogan about passion and innovation, a mission statement — and put the actual offering three screens down.

The fix is not clever copy. It is specificity. "We build custom booking systems for clinics and salons" beats "Innovative digital solutions for forward-thinking businesses" every time, because the first one tells a clinic owner they are in the right place and tells everybody else they are not. Repelling the wrong visitor is a feature.

Related reading: [Why Your 'Creative' Website Design Is Confusing Everyone](/articles/why-your-creative-website-design-is-confusing-everyone) goes into why the design decisions that win awards often lose conversions.

## 4. The Path to Contacting You Has More Than Two Steps

Count the clicks from your homepage to a submitted enquiry. If the answer is more than two, you have a problem, and if the answer involves the word "then" more than once, you have a bigger one.

Common two-step-plus patterns that look reasonable and are not:

- Contact details only on a separate Contact page, with no phone number in the header.
- A contact form with nine fields, three of them required and none of them necessary.
- "Request a demo" that leads to a calendar that has no availability for eleven days.
- A quote request that asks for budget before it has explained what anything costs.

Every field you add to a form reduces completions. That is not a reason to have no form — it is a reason to ask only for what you genuinely need to reply. Name, a way to reach them, and what they want. You can ask the rest on the call.

## 5. It Is Not Served Over HTTPS, or the Certificate Has Quietly Expired

The first half of this one is nearly extinct; the second half is very much alive. Certificates expire, auto-renewal breaks, a DNS change silently invalidates the renewal check, and nobody notices because nobody on the team visits the site in a logged-out browser.

The result is a full-page interstitial warning in every major browser telling your prospective customer that your site may be impersonating itself. Almost none of them will click through it.

**How to check it:** visit your site in a private window, on a device that has never been there, and look at the padlock. Then check the certificate's expiry date, and set a calendar reminder for two weeks before it. While you are there, confirm that `http://` redirects to `https://` and that the `www` and non-`www` versions both resolve to the same place rather than existing as two separate sites.

If security housekeeping is the part you keep deferring, [The 5-Minute Security Checklist for People Who Aren't 'IT Guys'](/articles/the-5-minute-security-checklist) is the shortest version of the rest of it.

## What to Do With the Results

Work through the five checks and you will end up with a list. Resist the urge to fix everything at once, and resist harder the urge to redesign.

A redesign is the most expensive possible response to a conversion problem, and it frequently makes things worse, because it replaces a site with known flaws with a site whose flaws are not yet known. If your site loads slowly, shifts under the thumb, and hides the phone number, those are three specific defects with three specific fixes. Fix them in order of how many visitors they touch: performance and mobile usability affect everyone, copy clarity affects everyone who arrives cold, and form friction affects only the people already trying to buy.

Then measure again in a month. The point of the five checks is not that they are a one-off audit — it is that they are repeatable, and a site that passes them in January can fail them by June after a plugin update, a new tracking script, or a well-meaning banner.

---

If you have worked through the list and the honest answer is that the site needs rebuilding rather than patching, that is the kind of work we do as a custom project, scoped and quoted up front. [Tell us what you're dealing with](/get-quote?line=TR-01) and we will tell you whether it is a fix or a rebuild — including when the answer is that your current site is fine and the problem is somewhere else.
