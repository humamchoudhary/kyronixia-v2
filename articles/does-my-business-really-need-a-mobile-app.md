---
title: Does My Business Really Need a Mobile App? (A Brutally Honest Guide)
date: 2025-11-07
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Mobile
excerpt: For most small businesses the honest answer is no. A decision test, the three things only a native app can do, and what an app actually costs once you include the part after launch.
metaTitle: Does My Business Really Need a Mobile App?
metaDescription: For most small businesses the honest answer is no. A scoring test, the three things only a native app can do, and what one really costs after launch.
coverImage: /images/mobile-app.svg
---

We build mobile apps. We also talk a reasonable number of people out of commissioning one, because the honest answer for most small businesses is that a mobile-responsive website does the job and an app does not.

This is the test we use, the three capabilities that genuinely require a native app, and the cost structure that people underestimate — which is not the build.

## The Question Behind the Question

"Do we need an app?" is usually standing in for one of four different things, and they have different answers:

- *"Our website is bad on phones."* → You need to fix the website. An app will not help, and it will not be used.
- *"We want customers to engage with us more often."* → An app is not a cause of engagement, it is a consequence of it. Apps get used by people who already use you a lot.
- *"Competitors have one."* → Check whether theirs is used. Plenty of SME apps have a few hundred installs and almost no regular users.
- *"We need something a browser genuinely cannot do."* → Now we are talking. This is the only version with a yes in it.

## The Three Things Only a Native App Can Do

Modern browsers can do far more than most people assume: location, camera, offline caching, push notifications on Android, installing to the home screen, payments. The genuine remaining gaps for a small business are:

**1. Reliable push notifications, especially on iOS.** Web push has [worked on iPhones since iOS 16.4](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), but only once the user has added your site to their Home Screen, a step relatively few people take. If notifications are central to the product — a delivery driver being dispatched, a time-critical alert — a native app is the practical option.

**2. Deep hardware and background work.** Bluetooth peripherals, continuous background location, NFC, serious offline operation with local data and sync. Field service, logistics, and anything with a physical device attached.

**3. Store presence as a trust signal.** Niche, but real in some markets. Being in the App Store is evidence to certain customers that a business is substantial. A weak reason on its own; sometimes a tipping factor.

If your requirement is not on that list, a well-built responsive website will serve your customers better, because it needs no installation and no updates.

## The Decision Test

Score each honestly. Not aspirationally.

| Question | Points if yes |
|---|---|
| Will the same person use it more than once a week? | 3 |
| Does it need push notifications to function, not just for marketing? | 3 |
| Does it need hardware or genuine offline capability? | 3 |
| Do you already have an engaged audience asking for it? | 2 |
| Is it for staff or contractors rather than the public? | 2 |
| Does it replace a paper or phone process that costs real hours? | 2 |
| Will it need to work without a connection? | 2 |
| Is your mobile website already good? | 1 |

**8 or more:** an app is probably justified. **4 to 7:** build a progressive web app first and see whether usage appears. **Under 4:** fix the website and spend the difference on something that reaches more people; [what a custom business website actually costs](/articles/what-a-custom-business-website-actually-costs) has the price bands.

The weighting is deliberate. Frequency of use is, in our judgement, the strongest single predictor of whether an app survives, because an app that is opened monthly gets deleted when the phone runs low on storage.

## What It Actually Costs

The build quote is the part people plan for and the smaller part of the total.

**Building it.** A genuinely simple app — a handful of screens, a login, data from an existing system — starts in the low five figures. Anything with offline sync, payments, real-time features or an admin backend is a multiple of that. Beware anyone quoting much less: the gap is usually made up in the running costs below.

**Keeping it alive.** This is the part that surprises people, and it is not optional:

- **Two platforms to maintain** unless you use a cross-platform framework, which trades some performance and some platform-specific polish for roughly one codebase.
- **OS updates break things, annually.** iOS and Android both ship yearly releases that deprecate APIs. An app left alone for two years can easily stop working properly.
- **Store compliance is ongoing.** Both stores change their requirements — privacy declarations, permission justifications, SDK versions — and falling behind gets your app hidden or removed, usually with notice but always on the store's timetable rather than yours. Google Play, for instance, [stops offering apps that target an outdated Android version](https://support.google.com/googleplay/android-developer/answer/11926878) to new users on newer phones.
- **Store fees and developer accounts.** Apple charges [$99 a year](https://developer.apple.com/programs/whats-included/) for a developer account and Google a [one-off $25](https://support.google.com/googleplay/android-developer/answer/6112435). If you sell digital content or subscriptions in the app, the stores also take a commission, typically 15% for a small developer and up to 30% for larger ones, with different terms in some regions, including the EU. Selling physical goods or services through an app carries no store commission.
- **Each update is a submission and a review**, which means you cannot ship a one-line fix the way you can on the web.

A reasonable planning assumption is 15–25% of the build cost per year, indefinitely, to keep an app functional and compliant. An app is not a project with an end; it is a commitment with a running cost.

**Getting it installed.** The cost nobody budgets. Every install is a user deciding to spend storage and attention on you. A website visit costs them nothing; an app install costs them a decision. For a small business this is usually the binding constraint, not the build.

## The Middle Option People Skip

A progressive web app — a website that can be installed to the home screen, works offline, and behaves like an app — covers a great deal of the territory at a fraction of the cost.

**Good because:** one codebase, no store review, instant updates, no install friction, and it is still a website so search engines can find it.

**Limited because:** iOS push requires the add-to-home-screen step, hardware access is narrower, and there is no store listing unless you package it as an app for each store.

For a scoring in the 4–7 band, this is almost always the right first move. It answers the real question — will anybody use this — for far less than finding out the expensive way.

## Internal Apps Are a Different Calculation

Everything above is about customer-facing apps. Apps for your own staff flip the economics:

- Install friction is zero. You can require it.
- Frequency is high by definition — it is their job.
- The value is measurable in hours saved rather than in engagement.
- Hardware and offline needs are common: scanning, signatures, photographs, site work with no signal.

A field-service app for eight engineers is frequently a much better investment than a customer app for eight thousand customers. It is also the kind of project where the return can be calculated in advance rather than hoped for.

## Before You Commission Anything

Four questions worth answering in writing first:

1. **What does the user do in the app that they cannot do now?** One sentence. If it takes a paragraph, the concept is not ready.
2. **How will it get installed?** A specific plan, not "we'll promote it."
3. **What does it read and write, and from where?** If it needs data from your existing systems, those systems need APIs, and that may be the actual project.
4. **Who maintains it in year two?** Name the arrangement before you start, not after the first OS release breaks something.

## The Honest Summary

Most small businesses asking this question should fix their mobile website, and some should build a progressive web app to test demand. A minority — those with high-frequency use, genuine notification or hardware requirements, or an internal workforce — should build a native app, and for them it is often transformative.

The failure mode is not building an app. It is building one for a reason that would also have been satisfied by a better website, discovering that nobody installed it, and then paying maintenance on it for three years because switching it off feels like an admission.

---

If you want somebody to score this with you and say plainly which of the three it is, [tell us what you're trying to do](/get-quote?line=TR-02). We would rather talk you into a progressive web app than sell you an app you do not need — a cancelled project is cheaper for us than an unused one is for you.
