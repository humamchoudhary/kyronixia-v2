---
title: Does NIS2 Apply to My SME? The Short Answer and the Long One
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Compliance
  - Security
excerpt: Most small businesses are outside NIS2 directly and inside it through a contract. How to work out which applies to you, what your customers will start asking for, and what to do before they ask.
metaTitle: Does NIS2 Apply to My SME? Short and Long Answer
metaDescription: Most SMEs are outside NIS2 directly and inside it by contract. How to tell which applies, what customers will start demanding, and what to prepare now.
coverImage: /images/nis-sme.svg
---

NIS2 — Directive (EU) 2022/2555 — raised the EU's cybersecurity requirements and widened who they apply to. Most coverage of it is written for the large organisations in direct scope, which leaves small businesses with the wrong question.

The right question for an SME is not usually "am I regulated?" It is "which of my customers are, and what will they require of me?" Because the most common way a small business encounters NIS2 is as a clause in a contract.

**Not legal advice.** NIS2 is a directive, so what binds you is your own country's transposition, and those differ meaningfully in scope and enforcement.

## The Direct Scope Test

Two conditions, both of which generally have to be met.

### 1. Are you in a listed sector?

NIS2 covers two annexes of sectors.

**Annex I — "sectors of high criticality":** energy, transport, banking, financial market infrastructure, health, drinking water, waste water, **digital infrastructure** (including DNS, TLDs, cloud computing, data centres, content delivery, trust services, electronic communications), **ICT service management** (managed service providers and managed security service providers), public administration, space.

**Annex II — "other critical sectors":** postal and courier services, waste management, manufacture and distribution of chemicals, food production and distribution, manufacturing of certain products (medical devices, computers and electronics, machinery, motor vehicles), **digital providers** (online marketplaces, online search engines, social networking platforms), and research organisations.

Two entries in that list are the ones that catch technology SMEs: **managed service providers** under ICT service management, and **cloud computing service providers** under digital infrastructure. If you manage other companies' IT, or provide a cloud service, read your national law properly rather than relying on being small.

### 2. Are you above the size threshold?

The general rule uses the EU's standard definitions. Broadly:

| Category | Size |
|---|---|
| **Essential** entities | Generally large: 250+ staff, or turnover over €50m and balance sheet over €43m, in an Annex I sector |
| **Important** entities | Generally medium: 50+ staff, or turnover and balance sheet over €10m, in an Annex I or II sector |
| Below those | Generally out of direct scope |

So a business under 50 employees with turnover under €10 million is, as a general rule, below the threshold.

### The exceptions that ignore size

Article 2 brings certain entities into scope **regardless of size**. These include, among others, providers of public electronic communications networks or publicly available electronic communications services, trust service providers, TLD name registries and DNS service providers, and entities that are the sole provider in a member state of a service essential to critical societal or economic activities.

A ten-person DNS or trust services provider is in scope. A ten-person marketing agency is not. If you are in one of those named categories, size is not your defence.

## The Indirect Route, Which Is the One That Will Reach You

This is the practical part, and it is why a small business that is comfortably out of direct scope should still read on.

In-scope entities are required to manage cybersecurity risk **in their supply chains**, including the security of their direct suppliers and service providers, and to reflect that in their contracting. They discharge that obligation by pushing requirements down to you.

What that looks like in practice, and is already appearing:

- **Security questionnaires** as part of procurement, often long and generic.
- **Contractual security clauses**: patching timescales, access controls, encryption, personnel vetting.
- **Incident notification obligations to your customer**, frequently on tight timescales so they can meet their own reporting deadlines.
- **Audit or evidence rights.**
- **Requests for a certification** — ISO 27001 most commonly — or for equivalent documented practices.
- **Subcontractor disclosure**: who you use, and what they can reach.

None of this is law applying to you. All of it is enforceable against you, because it is in a contract you signed, and the commercial consequence of failing it is losing the customer rather than being fined.

If you sell to any of: healthcare, energy, transport, banking, manufacturing of the listed products, waste, water, public administration, or other technology companies — expect this. Much of it has already started.

## What the Obligations Actually Are

Worth knowing even indirectly, because the questionnaires are derived from them. Article 21 requires in-scope entities to take appropriate and proportionate measures covering at least:

- Risk analysis and information system security policies
- Incident handling
- Business continuity, including backup management and crisis management
- Supply chain security
- Security in acquisition, development and maintenance of systems, including vulnerability handling and disclosure
- Policies to assess the effectiveness of the measures
- Basic cyber hygiene practices and security training
- Cryptography and encryption policies
- Human resources security, access control and asset management
- Multi-factor authentication, secured communications and secured emergency communications

Reporting is staged: an **early warning within 24 hours** of becoming aware of a significant incident, an **incident notification within 72 hours**, and a **final report within one month**.

Management bodies must approve the measures and can be held personally accountable, and senior staff are required to undertake training. Reported maximum penalties are up to €10 million or 2% of global annual turnover for essential entities, and €7 million or 1% for important entities, with national variation.

## What to Do If You Are Out of Scope but Sell to In-Scope Customers

Prepare for the questionnaire before it arrives. Not because you are obliged to, but because the business that can answer it in two days wins work from the one that takes three weeks and then says no to half of it.

**1. Write down what you have.** An asset list and a data map: what systems you run, what data they hold, who has access, which third parties are involved. This is the foundation of every answer, and it is the same document GDPR and your own security work need.

**2. Get the basics genuinely in place.** Multi-factor authentication everywhere, particularly email and anything administrative. A patching routine. Removed access for people who have left. Backups you have actually restored from. [The 5-Minute Security Checklist](/articles/the-5-minute-security-checklist) is the short version, and it maps onto most of the "basic cyber hygiene" row above.

**3. Write a short incident response plan.** Two pages: who decides it is an incident, who is contacted, in what order, within what timescale, and who notifies customers. The 24-hour clock in your customers' obligations will become a clause in your contract, and you cannot meet it by improvising.

**4. Know your own suppliers.** Your customers will ask who you subcontract to and what they can access. Have the list.

**5. Decide about certification deliberately.** ISO 27001 is expensive and slow for a small business, and it is sometimes the thing that unlocks a segment of customers. Do not start it speculatively. Wait until a specific, valuable customer requires it, and then price it against that contract.

**6. Read the clauses before signing them.** Security clauses drafted for large suppliers get handed to small ones unmodified. A 24-hour notification obligation with uncapped liability is a real risk for a ten-person firm, and it is usually negotiable, because the customer wants a supplier who can comply rather than one who has promised to.

## If You Think You Might Be in Direct Scope

Three things, in order:

1. **Check your national transposition**, not the directive. Scope definitions and enforcement differ, and some member states have extended coverage beyond the directive's minimum.
2. **Check your registration obligation.** In-scope entities generally have to register with the national authority, and this is a discrete, datable requirement that is easy to miss.
3. **Get advice.** If you are a managed service provider, a cloud provider, or in any of the size-independent categories, this is not a blog-post-sized question.

## Where to Check

- **[Directive (EU) 2022/2555](https://eur-lex.europa.eu/eli/dir/2022/2555/oj)** on EUR-Lex for the text and both annexes.
- **Your national transposition law** and national cybersecurity authority — the only source that tells you what actually applies.
- **[ENISA](https://www.enisa.europa.eu/topics/nis2-directive)** for technical implementation guidance.

---

Related: [The 5-Minute Security Checklist](/articles/the-5-minute-security-checklist) for the practical controls, and [What Is 'The Cloud' and Why Should I Care?](/articles/what-is-the-cloud-and-why-should-i-care) for the shared-responsibility question that most supplier questionnaires probe.

If a customer has sent you a security questionnaire and you do not know how to answer half of it, that is a reasonable thing to ask us about. [Get in touch](/#contact).
