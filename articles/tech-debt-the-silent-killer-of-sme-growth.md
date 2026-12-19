---
title: "'Tech Debt': The Silent Killer of SME Growth"
date: "2025-11-07"
updated: "2026-12-19"
author: The Kyronixia Team
categories:
  - Business software
  - Growth
excerpt: "That 'temporary' fix from two years ago is now load-bearing. What tech debt actually is, how to tell the dangerous kind from the harmless kind, and how to pay it down without stopping everything."
metaDescription: "What tech debt looks like in a small business, how to tell the dangerous kind from the harmless kind, and how to pay it down without stopping everything."
coverImage: /images/tech-debt.svg
---

Tech debt is the gap between how your systems work and how they would need to work for what you are now trying to do.

The metaphor is a loan, [coined by the programmer Ward Cunningham in 1992](https://c2.com/doc/oopsla92.html), and it is apt in the important way: taking it on is frequently the right decision. A business that shipped the quick version and won a customer made a better choice than one that built it properly and arrived late. What makes debt dangerous is not its existence — it is interest accruing on a loan nobody recorded.

## What It Looks Like in a Small Business

Most SME tech debt is not code. Software firms talk about tech debt in terms of architecture; a twelve-person business accumulates it in forms that are harder to see:

- **A spreadsheet that became a system.** It was a list. Now it schedules, prices and reports, one person understands it, and four processes depend on it.
- **The manual step everybody has stopped noticing.** Somebody copies data between two systems twice a day. It has been happening so long it is invisible, and it is not in anybody's job description.
- **A platform chosen for a smaller version of the business.** It fitted at six people. At twenty-two it does not, and the workarounds now outnumber the features.
- **The integration nobody can explain.** Built by a contractor in 2023, undocumented, running, and nobody will touch it.
- **Permissions nobody has reviewed.** Everyone is an administrator because it was simpler during a busy period that ended.
- **A version you cannot update.** A plugin, a framework, an OS on a machine in the corner, held back because something else will break. Once it stops receiving security updates it is a security risk too, and the [NCSC's view](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products) is that the only fully effective fix is to stop using it.

Each of these was once a sensible decision under time pressure. That is the normal way it happens.

## How to Tell the Dangerous Kind From the Harmless Kind

Most tech debt is fine and should be left alone forever. A small fraction is actively threatening. The distinction is not how ugly it is — it is these four properties:

**Does it block something you are trying to do?** Debt only has a cost when it is in your way. An inelegant system nobody needs to change is not a problem; it is a solved problem that looks untidy.

**Does the cost grow with volume?** A manual step that takes an hour a week at your current size takes four at four times the size. Debt whose interest scales with growth is the kind that kills, because it is cheapest to fix now and will never be cheaper again.

**Does one person hold it?** If the knowledge lives in one head, you do not have a system, you have a dependency on an individual. In our view this is the most common severe form in a small business, and the least likely to be on a risk register.

**Does it fail silently?** Anything that can be broken for weeks without anybody noticing. Silent failures are how data gets lost rather than merely delayed.

Debt with two or more of these is worth scheduling. Debt with none is worth ignoring, cheerfully and permanently.

## Why It Is Hard to Act On

Two structural reasons, worth naming because they explain the inaction better than any lecture about discipline.

**The cost is diffuse and the fix is a line item.** The debt costs ten minutes here and an awkward workaround there, spread across people who do not raise it because it is minor. Fixing it costs a visible sum on a specific day. So the comparison is always between an invisible recurring loss and a visible one-off expense, and visible loses.

**There is never a convenient time.** Tech debt becomes urgent precisely when the business is growing, which is exactly when nobody wants to pause and rebuild. By the time there is slack, it is because growth stopped — often because of the debt.

The practical escape from both is to stop treating paydown as a project and start treating it as a rate.

## Paying It Down Without Stopping

**Write the register.** One page, listing each known piece of debt, what it blocks, and what happens if it fails. Many SMEs have never done this, and the exercise alone changes decisions — it converts an uneasy feeling into a list with a priority order. Review it quarterly.

**Allocate a fixed slice, not a project.** Roughly one day in ten, continuously. Small and constant beats large and occasional, because a large paydown project is the first thing cancelled when a customer deadline moves.

**Fix it when you are next in there.** The cheapest moment to improve something is while you already have it open for another reason. Pair paydown with work that was happening anyway.

**Document before you refactor.** For the undocumented-integration category, writing down what it does is most of the value and a fraction of the cost. It converts a single point of failure into a known system, which is the actual risk reduction.

**Delete more than you fix.** A startling proportion of tech debt is attached to things nobody uses. Check before you invest in improving something — the report that takes four hours a month to produce may have no readers.

## The Moment to Rebuild Rather Than Patch

Sometimes the answer is replacement. The honest signals:

- **The workarounds outnumber the features.** More time is spent getting around the system than using it.
- **It cannot do something you must do.** Not "awkwardly" — cannot. Multi-currency, a second location, a compliance requirement.
- **Nobody will touch it.** When the whole team avoids a system out of fear, it is already functionally unmaintainable.
- **The maintenance exceeds the replacement cost over two years.** Count hours, not just invoices.
- **It is the bottleneck in a growth plan.** The constraint, not a constraint.

Two or more of those and it is worth pricing a replacement — pricing, not committing. Frequently the exercise reveals a third option: keep the system, replace one function. If either route means hiring a developer, [the questions to ask a software agency before you sign](/articles/what-to-ask-a-software-agency-before-you-sign) are the ones that stop the replacement becoming the next undocumented system.

Related: [When 'Good Enough' Software Is Actually Costing You Money](/articles/when-good-enough-software-is-costing-you-money) is about the same decision from the off-the-shelf-versus-custom angle.

## How to Not Accumulate the Dangerous Kind

You cannot avoid tech debt and should not try. You can avoid the four dangerous properties:

- **Write down every shortcut as you take it.** One line, in the register. This is the single highest-return habit here, because recorded debt is manageable and unrecorded debt is a surprise.
- **Give every workaround an expiry date.** Not a promise to fix it — a date to re-decide. "Temporary" without a date is permanent.
- **Never let one person be the only one who knows.** Even a rough written explanation removes the worst property.
- **Put a failure alert on anything automated.** Converts silent failures into loud ones, which is most of the risk for very little effort.
- **Ask "what does this look like at three times the volume?"** before choosing anything. It is the question that distinguishes debt that stays cheap from debt that compounds.

## The Part Worth Remembering

Tech debt is not a sign of incompetence. It is the residue of having moved quickly, which is usually what a small business should do.

The businesses that get hurt are not the ones with debt — all of them have it. They are the ones where nobody wrote it down, so it was never visible as a choice, and the bill arrived at the worst possible moment, which is always the middle of growth.

Write the register. One page. It is the cheapest thing in this article and the one that actually changes outcomes.

---

If you have a system you have outgrown and want an honest opinion on whether it needs replacing or extending, that is a conversation we are happy to have before any quote. [Describe what you're working around](/get-quote?line=TR-04).
