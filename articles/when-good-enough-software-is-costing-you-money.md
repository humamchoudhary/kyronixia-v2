---
title: "When 'Good Enough' Software Is Actually Costing You Money"
date: "2025-11-07"
updated: "2026-12-19"
author: The Kyronixia Team
categories:
  - Business software
excerpt: "Off-the-shelf software is the right answer most of the time. Here is how to work out when it has stopped being the right answer for you — with the arithmetic, and the honest case against building."
metaTitle: "When 'Good Enough' Software Costs You Money"
metaDescription: "How to work out when off-the-shelf software has stopped being the right answer — with the arithmetic, and the honest case against building your own."
coverImage: /images/good-enough-software.svg
---

'Good enough' software starts costing you money when the hours your team spends working around it cost more than a tool that fits would, and you can work out whether you have reached that point in about ten minutes. Until then, off-the-shelf software is usually correct. It is cheaper, it works on the first day, somebody else maintains it, and it encodes how thousands of businesses do the same job. The default should be to buy, and most of the time the default should win.

The point at which a tool that works becomes more expensive than a tool that fits is identifiable rather than a matter of feeling. This is how to find it.

## The Three Costs of a Not-Quite-Right Tool

The subscription is the part you see. The expensive parts are:

**Workaround labour.** Every gap between what the tool does and what you need is filled by a person. The spreadsheet kept alongside it. The second data entry. The report assembled by hand each month because the built-in one does not group the way your business groups things. This is the largest cost and it never appears in any budget, because it is distributed across people's days.

**Capability you have given up.** Harder to see, and sometimes larger. The pricing model you do not offer because the system cannot express it. The service you do not sell because there is no way to schedule it. These are not costs on a ledger — they are revenue that never happened, and the fact they are invisible is exactly why they persist.

**Error cost.** Manual steps have error rates. A wrong quote, a missed renewal, a double booking. Rare individually, and each one is remembered as bad luck rather than as a systems cost.

## The Arithmetic

Simple enough to do in ten minutes and it usually settles the argument.

For the process in question, count:

1. **Hours per month** spent on workarounds. Ask the people doing it, not yourself — managers reliably underestimate this.
2. **Loaded hourly cost** of those people. Salary plus roughly 30% for everything else. For scale, [Eurostat puts the EU's 2025 average](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260331-2) at €34.90 an hour, with non-wage costs about a quarter of the total.
3. **Multiply, then multiply by 12.** That is the annual cost of the gap.

Worked example, deliberately modest. Two people, five hours a week each on manual transfers and reconciliation between two systems:

- 10 hours/week × 52 = 520 hours a year
- At €35/hour loaded = **€18,200 a year**

Against which: a custom tool or integration costing, say, €15,000 to build and €2,500 a year to maintain. That pays back in under a year, maintenance included, and saves money every year thereafter.

Now the same arithmetic with one person spending two hours a week:

- 104 hours a year, at €35 = **€3,640 a year**

Against the same €15,000 build, the payback is over four years before maintenance, and more than a decade once the €2,500 a year is counted. The honest answer here is: do not build. Keep the workaround, and revisit if volume grows.

Same structure, opposite conclusions. The variable is hours, and hours scale with volume, which is why the answer legitimately changes as a business grows without anybody having made a mistake earlier.

## The Five Signals

If you do not want to do the arithmetic, these are the qualitative versions. Three or more and it is worth pricing an alternative.

**1. The spreadsheet alongside the system.** The clearest single indicator that a tool does not fit. Somebody maintains a parallel record because the real one cannot express something important.

**2. You have changed how you work to suit the tool.** Note the direction. Changing your process to match good practice is a benefit of buying software. Changing it because the software cannot do what you used to do is a cost, and frequently the thing you stopped doing was a differentiator.

**3. You are paying for a tier you do not use to get one feature you need.** Common and expensive: the £400 plan for a single capability, with the other forty features unused.

**4. Your competitors cannot do what you do — and your software cannot either.** The sharpest version. If your advantage is a way of working that no off-the-shelf tool supports, then by definition no off-the-shelf tool supports your advantage.

**5. Integration is a permanent project.** When keeping the tools talking to each other has become ongoing work rather than a setup task, the stack is the problem. [API, A-OK](/articles/api-a-ok-how-to-connect-all-your-apps) covers the version of this that is fixable without building anything.

## The Honest Case Against Building

A development company telling you when not to hire a development company is worth more than the reverse, so:

**You become the maintainer.** Forever. Framework updates, security patches, OS changes, the integration that breaks when a vendor changes an API. Budget 15–20% of build cost annually, and mean it; custom software that nobody maintains turns into [the tech debt that quietly slows a growing business](/articles/tech-debt-the-silent-killer-of-sme-growth).

**You lose the vendor's roadmap.** Off-the-shelf software improves without you paying for each improvement. Custom software improves when you commission it.

**Requirements are harder than they look.** The most common failure in custom software is not technical, it is a faithful implementation of how somebody said the process worked, which turns out not to be how it actually works.

**It is slower.** Months, not an afternoon with a credit card. Sometimes the speed of buying is worth more than the fit of building.

**A partial build is often the better answer and gets skipped.** You rarely need to replace the whole thing. Keep the CRM and build the one quoting tool it cannot do. Keep the platform and build the integration. The best custom work is usually narrow.

## The Middle Path Most People Miss

The real choice is not buy-or-build. It is:

| Option | When it fits |
|---|---|
| Buy, and change your process | The standard way is fine, or better than yours |
| Buy, and accept a small workaround | The gap is genuinely minor and does not scale |
| Buy a platform with an API, build the gap | Most of the need is standard, one part is not |
| Build the whole thing | The process *is* the business, and nothing supports it |

The third row is the one that is underused, and it is the reason to check for an API before buying anything. A platform you can read and write programmatically lets you keep the 80% you did not need to build and build only the 20% that is actually yours. A platform without one forces the all-or-nothing choice.

It is also why full API access sits on every Kyro OS plan, including the entry tier, rather than being reserved for the expensive one: the entry plan is a perfectly reasonable backend for a custom build, and gating that would have made the third row unavailable to exactly the businesses that need it most.

## Before You Decide

Four things worth doing first, in order, because any of them may resolve the question for free:

1. **Measure the hours honestly.** From the people doing the work. This alone frequently settles it.
2. **Check whether a tool you already pay for does it.** Adequately counts. Redundancy is common.
3. **Check the tool's API and integrations** before concluding that it cannot do the thing. "Not in the interface" and "not possible" are different.
4. **Scope the smallest possible build.** Not the system you would like — the one piece that removes the most hours. The narrow version is cheaper, faster, lower-risk, and tells you whether a bigger one is justified.

And before you commission anything, read [What to Ask a Software Agency Before You Sign](/articles/what-to-ask-a-software-agency-before-you-sign) — particularly the four questions about who owns the result.

## The Short Version

Buying is right until the hours say otherwise. Count the hours, multiply by the loaded cost, and compare against building plus two years of maintenance. If the payback is under about eighteen months, build the narrow version. If it is over three years, keep the workaround and look again when you have grown.

And whatever you buy next, check whether you can get your data out and write to it programmatically. That single question determines whether this decision will be easy or impossible to revisit.

---

We take on the narrow version of this quite often — one tool, one process, built against systems you already run. [Tell us which process is costing you hours](/get-quote?line=TR-04) and we will give you the arithmetic before the quote.
