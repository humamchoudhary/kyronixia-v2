---
title: "Your SME is Leaking Money: How to Plug the Dam on SaaS Subscriptions"
date: "2025-11-07"
updated: "2026-12-19"
author: The Kyronixia Team
categories:
  - Business software
  - Growth
excerpt: "That €10/month app? You have fifteen of them. A step-by-step method for finding every subscription you are paying for, working out which ones are genuinely earning their keep, and cancelling the rest without breaking anything."
metaTitle: "How to Stop Leaking Money on SaaS Subscriptions"
metaDescription: "A step-by-step method for finding every subscription you pay for, working out which earn their keep, and cancelling the rest without breaking anything."
coverImage: /images/leaking-money.svg
---

Plugging the leak takes twelve months of statements and one spreadsheet: list every recurring charge, sort each into one of four buckets, cancel in an order that breaks nothing, and repeat the check every quarter. It needs doing because software is often the only major line in a small business's budget that nobody signs off on. Premises, salaries, equipment, insurance — those get reviewed. Software accretes: a free trial in March, a "just for this project" tool in June, a seat added for a contractor who left in September and whose licence is still billing.

Each decision was individually sensible and the total is not. This is a guide to finding the total, and then doing something about it.

## Step One: Find Everything, Because You Do Not Know What You Pay For

Do not start from memory, and do not start from a list of tools. Start from the money, because the money is the only complete record.

Pull the last twelve months of transactions from three places:

1. **Every business bank account and card statement.** Search for the usual suspects, but more usefully, sort by amount and look at everything recurring. Monthly charges between €5 and €200 are where subscriptions hide.
2. **Any personal cards used for business.** This is where the forgotten ones live. Somebody signed up with their own card intending to expense it and then did not.
3. **App store and platform billing.** Apple, Google, Microsoft and any marketplace you buy plugins through bill on the developer's behalf, and some [group several purchases into one charge](https://support.apple.com/en-us/118244), so a single line item can conceal several subscriptions.

Twelve months matters because annual plans are invisible in a three-month review, and annual plans are where the largest single charges are.

Put every recurring charge in one spreadsheet with four columns: **what it is**, **what it costs per month** (divide annual by twelve), **who uses it**, and **what breaks if it stops**.

It is common to find more subscriptions than you expected the first time you do this. The surprise is not usually one expensive tool — it is the count.

## Step Two: Sort Into Four Buckets, Not Two

The instinct is to sort into "keep" and "cancel." That produces a short cancel list, because almost everything has one person who would be mildly inconvenienced. Use four buckets instead:

| Bucket | Definition | Action |
|---|---|---|
| **Load-bearing** | Business stops or a customer notices if it stops | Keep. Negotiate the price |
| **Duplicate** | Does something another tool you pay for also does | Consolidate to one |
| **Zombie** | Nobody has logged in for 60+ days | Cancel now |
| **Nice** | Real but marginal value, one or two users | Cancel, revisit in 90 days |

Zombies are the easiest win and often the most common. Check actual login data rather than asking — people often say they use tools they have not opened since spring. Many admin consoles show the last sign-in per user ([Google Workspace's](https://knowledge.workspace.google.com/admin/reports/view-your-users-last-sign-in) is on its Users page), and that single screen usually justifies the whole exercise.

Duplicates are the biggest win and the hardest conversation. It is common to find a small business paying separately for an email sender, a CRM with email sending built in, a form builder whose paid tier includes email, and a chat widget with email follow-up sequences. Four bills, one capability, four places a customer's email address now lives.

## Step Three: Count the Costs That Are Not on the Invoice

The subscription total understates the real figure, often substantially. Three costs that never appear on a statement:

**Per-seat drag.** Per-user pricing means every hire multiplies the whole stack. Eight tools at an average of €22 per seat is €176 per person per month — €2,112 a year, per head, before anybody has done any work. At twelve people that is over €25,000 annually, and it scales linearly with headcount in a way that a flat-rate platform does not.

**The integration tax.** When tools do not talk to each other, somebody moves the data. Fifteen minutes a day copying leads from the form tool into the CRM is 65 hours a year. At any realistic hourly cost, the manual bridge between two €30/month tools costs more than either tool.

**Attention cost.** Context switching is not free and it is not small. An operator who must check six dashboards to answer "how did last week go?" will either take an hour over it or not do it.

Add a fifth column to your spreadsheet: **hours per month spent moving data into or out of this tool.** This is the number that usually changes the decision, because it converts a cheap tool into an expensive one.

## Step Four: Cancel in the Right Order

Cancelling badly is how a cost-cutting exercise turns into a Monday morning emergency. A sequence that does not:

1. **Export your data first, before cancelling anything.** Not after. Many services cut access to exports when the subscription ends, and some delete the data soon after. Take a full export even from tools you are certain you will never need.
2. **Check what authenticates through it.** Single sign-on, embedded forms, webhooks, a domain's DNS, email sending authentication. A tool can be unused by humans and still load-bearing for machines.
3. **Cancel zombies immediately.** No transition needed by definition.
4. **Consolidate duplicates one at a time**, with a fortnight between each, so that when something breaks you know which change broke it.
5. **Downgrade before you cancel** where the vendor offers a free tier. Keeps the data accessible while you confirm nothing depended on it.
6. **Diarise the renewal dates** of everything you keep, two weeks ahead. Annual renewals are where "we'll review it next year" becomes another year.

## Step Five: Decide What Replaces the Gap

Having cancelled a stack, you have a choice between two shapes, and the honest answer depends on your size. (There is a fuller [scoring test for choosing between one platform and a stack of specialists](/articles/all-in-one-platform-vs-best-of-breed-stack) if you want one.)

**Best-of-breed**, where you pick the strongest tool for each job and accept the integration work, is right when you have a genuinely unusual requirement in one area, or when you have somebody whose job includes maintaining the connections between systems.

**Consolidated**, where one platform covers most jobs adequately and the data lives in one place, is right when no single function is unusual and nobody's job is "keeping the stack running." For most SMEs under about thirty people, that is the situation, and the adequate-everywhere platform beats the excellent-everywhere stack because the stack's connective tissue is a person who has other work.

What makes this decision easier than it used to be is API access. A consolidated platform you can read and write programmatically is not a cage — if one function genuinely is not good enough, you can extend or replace that one piece without unpicking the rest. A consolidated platform with no API is a cage. Check for that before you commit to anything, and check whether the API is on the plan you can afford or only on the one you cannot.

Kyro OS exists for exactly this shape of problem: CRM, ERP, HR, mail, chatbots, marketing automation, SEO, analytics, integrations and workflow automation in one place, starting at £50 a month, with full API access on every plan including that one. That last clause is the part we would push back on a vendor about, which is why it is not reserved for the expensive tier.

## The Review That Stops It Recurring

The audit is worth doing. The audit becoming a habit is worth more, because sprawl is not an event, it is a rate.

Two mechanisms, both boring, both effective:

- **One person approves new subscriptions.** Not to create bureaucracy — to create a record. The problem was never any individual signup; it was that nobody had the list.
- **A thirty-minute review every quarter.** Open the spreadsheet, check the login data, check the renewal dates. Thirty minutes, four times a year, against a line item that, once you have more than a handful of staff, easily runs into five figures.

---

Further reading: [The SME's Guide to Escaping 'Tool-mageddon'](/articles/the-smes-guide-to-escaping-tool-mageddon) covers the operational side of the same problem — the broken handoffs rather than the bills. [The 'SME Productivity Stack'](/articles/the-sme-productivity-stack-why-less-is-more) is about deciding what to keep.

If you would rather hand the consolidation to somebody, that is one of the things we do. [Send us your list](/get-quote?line=TR-04) and we will tell you what can be merged, what has to stay, and what it would take.
