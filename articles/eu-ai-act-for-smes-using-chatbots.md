---
title: "The EU AI Act for SMEs: What You Actually Have to Do If You Use a Chatbot"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Compliance
  - AI
excerpt: "For most small businesses the obligations are light and already live: tell people they are talking to a machine. Here is what applies now, what arrives in 2027, and the one category of use that changes the answer completely."
metaTitle: "EU AI Act: What SMEs Using Chatbots Must Do"
metaDescription: The chatbot transparency duty is already live. What applies now, what arrives in 2027, and the one use — hiring — that changes the answer completely.
coverImage: /images/eu-ai-act.svg
---

If you use a chatbot, the main thing the EU AI Act needs from it is one sentence telling people they are talking to an AI, a rule that has applied since 2 August 2026. The Act itself is long, staged across several years, and mostly about somebody else. If you are a small business using AI the way most small businesses use it — a customer-service chatbot, drafting help, summarising documents — your obligations are genuinely light.

But there is one category of use that moves you into a much heavier regime, and it is a category SMEs enter without noticing. This covers both.

**Not legal advice**, and the timeline has already been amended once, by the [Digital Omnibus on AI](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng) in July 2026. Check the [Commission's own implementation timeline](https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementation-timeline) and the regulation text before relying on a date.

## Are You a Provider or a Deployer?

The first thing to establish, because the obligations differ sharply.

A **provider** develops an AI system and puts it on the market under its own name. A **deployer** uses an AI system under its own authority in the course of its business.

If you buy a chatbot product and configure it, you are a deployer, and the heavier compliance burden sits with your vendor. This is the position almost every SME is in, and it is good news.

Two things can move you toward provider obligations: putting your own name or trademark on an AI system you did not build and presenting it as yours, or making substantial changes to a system, including changing its intended purpose so that it becomes high-risk. Pointing a general-purpose AI tool at job applications could do exactly that. Ordinary configuration — training a chatbot on your own FAQs, setting its tone, defining its escalation rules — does not make you a provider.

## What Applies Right Now

### Prohibited practices — since 2 February 2025

A short list of banned uses: manipulative techniques that materially distort behaviour and cause harm, exploiting vulnerabilities of specific groups, social scoring, and certain biometric categorisation and emotion-inference uses, such as emotion recognition at work. Since 2 December 2026 the list also covers AI systems that generate non-consensual intimate images or child sexual abuse material ("nudification" apps), a ban added by the Digital Omnibus on AI.

Also from 2 February 2025, an **AI literacy** duty: organisations must take measures to support the AI literacy of staff who deal with AI systems. The Omnibus softened the wording in July 2026. As [the Commission's AI literacy Q&A](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) puts it, this is still an obligation, but no specific or "sufficient" level is mandated.

For a typical SME the prohibitions are not a practical concern — you are unlikely to be doing any of it. The AI literacy duty is worth taking at face value, and for a business using everyday tools a proportionate response can be modest: a written note of what your tools are, what they are used for, what they are not to be used for, and the fact that output can be confidently wrong and must be checked, walked through with the people who use them. No certificate is required, though it is worth keeping a record that you did it. An afternoon.

### Transparency obligations — since 2 August 2026

[Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50). This is the one that touches ordinary businesses, and it is live now.

**Chatbots.** Where people interact with an AI system, they must be informed that they are interacting with AI, unless it is obvious to a reasonably well-informed person in the circumstances. Formally the duty sits with the provider, who must build it in, but the greeting is usually yours to configure, so check what it says. Do not rely on obviousness. The information has to be clear and given at the first interaction at the latest, so one sentence at the start of the conversation satisfies it.

**Synthetic content.** Providers of systems generating synthetic audio, image, video or text must mark outputs as artificially generated in a machine-readable form. This is mostly a vendor obligation. The part that reaches deployers: if you publish deepfakes, or AI-generated text published to inform the public on matters of public interest, disclosure duties apply. The text duty falls away if a person has reviewed the text and someone holds editorial responsibility for it.

**Emotion recognition and biometric categorisation.** If you deploy either — and most SMEs do not — you must inform the people exposed to it.

One transitional detail: providers of generative AI systems already on the market before 2 August 2026 had until **2 December 2026** to comply with the Article 50(2) marking duty. That grace period, added by the Digital Omnibus, has now ended.

### GPAI model rules — since 2 August 2025

Obligations on providers of general-purpose AI models. Not you, unless you are training foundation models. The Commission's enforcement powers over GPAI providers became exercisable from 2 August 2026.

## What Arrives Later

The high-risk obligations were pushed back by the Digital Omnibus on AI, Regulation (EU) 2026/1744, which has been in force since 27 July 2026:

| Date | What |
|---|---|
| 2 August 2027 | GPAI models already on the market before 2 August 2025 must be compliant |
| 2 December 2027 | High-risk obligations for the Annex III use cases |
| 2 August 2028 | High-risk obligations for Annex I product-embedded systems |

That 2 December 2027 date is the one to diarise if any of the next section applies to you.

## The Category That Changes Everything

High-risk uses. Most of the Act's weight — risk management systems, data governance, technical documentation, logging, human oversight, accuracy and robustness requirements, conformity assessment, registration — attaches here.

The [Annex III](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3) list includes AI used in:

- **Employment**: recruitment, candidate screening and filtering, evaluation, promotion and termination decisions, task allocation.
- **Access to essential services**: creditworthiness and credit scoring, eligibility for public benefits, risk assessment and pricing in life and health insurance.
- **Education**: admissions, evaluation of learning outcomes, proctoring.
- **Biometrics**, critical infrastructure, law enforcement, migration and border control, and the administration of justice and democratic processes.

The one that catches SMEs is the first. **AI-assisted CV screening is a high-risk use.** A twelve-person company that adopts a recruitment tool which ranks or filters applicants has entered this category, and almost certainly does not know it.

If you are using, or considering, AI anywhere near a decision about somebody's **employment, credit, insurance, education or access to a service**, that is the point to get proper advice rather than reading further. Everything else in this article is about the light-touch path, and it does not apply to you.

## What to Actually Do, If You Are a Normal Deployer

Six things, none of them onerous.

**1. Disclose the chatbot.** One sentence at the start: "I'm an automated assistant — I can help with X, Y and Z, or put you through to someone." Which, conveniently, is also what makes chatbots less annoying. [5 Ways to Make Your Chatbot Genuinely Helpful](/articles/5-ways-to-make-your-chatbot-genuinely-helpful) covers the rest of that.

**2. Write down your AI inventory.** One page: which tools, what each is used for, who uses them, what they must not be used for. Shared with your staff, it is the backbone of your AI literacy measures, and it is the document any future question will start from.

**3. Keep a human in the loop on consequential decisions.** Not just a compliance posture — it is the right operating practice regardless. It does not, on its own, take a use out of the high-risk category, though: a tool that ranks job applicants is generally high-risk even if a person signs off the shortlist. What keeps you out is not using AI to make or shape those decisions.

**4. Check your vendors' position.** Ask whether they are a provider under the Act and whether their system is classified as high-risk for your intended use. A vendor who cannot answer is telling you something.

**5. Mind the data protection overlap.** The AI Act does not replace GDPR. If your AI tools process personal data you still need a lawful basis, a processing agreement with the vendor, and a defensible answer on where the data goes. This is where consumer-tier AI tools cause real problems. [GDPR-Compliant Marketing Automation](/articles/gdpr-compliant-marketing-automation-for-smes) covers the mechanics.

**6. Do not use AI for hiring decisions** without taking advice first. Repeated because it is the single most likely way an SME walks into the heavy regime.

## What Not to Worry About

A short list, to save you the anxiety. Beyond the AI literacy duty, which covers all of them:

- **Using AI to draft marketing copy.** No specific obligation, beyond being accurate about your own products as you always had to be.
- **Summarising your own documents.** Nothing.
- **Classifying or triaging your own inbox.** Nothing, unless the classification decides something consequential about a person.
- **A chatbot answering product questions.** Disclose it is AI. That is the obligation.
- **Internal productivity tools.** Generally outside the high-risk categories, provided they are not making decisions about staff.

## The Honest Summary

For the overwhelming majority of small businesses, the EU AI Act means: say when something is a bot, keep a page describing your AI tools, keep humans on decisions that matter, and do not let AI screen job applicants without advice.

That is a short list, and it is largely a restatement of practices worth following anyway. The Act is heavy where the stakes are high and light where they are not, which is the correct shape for regulation even when the text is unreadable.

The thing to actually diarise is 2 December 2027, and only if the high-risk list touches what you do.

## Where to Check

- **[Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)** on EUR-Lex, plus the amending **[Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)**, the Digital Omnibus on AI.
- The **[European Commission's AI Act pages](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)** and its [AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementation-timeline), which carries the authoritative implementation timeline.
- The **[AI Office](https://digital-strategy.ec.europa.eu/en/policies/ai-office)** guidance, which is where practical interpretation is appearing.

Third-party timelines of this regulation disagree with each other in detail — we found several with the transparency obligations dated a year early — so verify any specific date against the Commission's own page.

---

Related: [AI Won't Steal Your Job, But Someone Using It Will](/articles/ai-wont-steal-your-job-but-someone-using-it-will) is the practical version of what to use AI for.

If you want a chatbot that discloses itself properly and hands over to a human when it should, that is how Kyro OS's is built — and if your use is more specific than a product can cover, [it is the kind of thing we build](/get-quote?line=TR-04).
