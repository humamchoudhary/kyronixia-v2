---
title: "GDPR-Compliant Marketing Automation for SMEs: A Practical Guide"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Compliance
  - Automation
excerpt: Consent, legitimate interests, what a consent record must actually contain, and why deleting somebody from six systems is the problem nobody plans for. The operational version, not the legal-theory version.
metaTitle: GDPR-Compliant Marketing Automation for SMEs
metaDescription: Which lawful basis to use, what a consent record must contain, and why deleting one person from six systems is the problem nobody plans for.
coverImage: /images/gdpr-comp.svg
---

Most GDPR guidance written for small businesses is either a summary of the regulation's principles — accurate and unusable — or a list of fears. Neither helps you configure a marketing system.

This is the operational version: which lawful basis to use for what, what your consent records have to contain, what the systems must be able to do, and where small businesses actually get caught. It assumes you want to do marketing, legally, without hiring a data protection officer.

**Not legal advice.** The regulation is interpreted by your national supervisory authority, and some of what follows varies by member state — particularly the rules on electronic marketing, which come from the ePrivacy Directive as implemented locally rather than from GDPR itself.

## The Two Rulebooks

The most common source of confusion. Email marketing is governed by **two** regimes at once:

**GDPR** governs processing personal data at all — you need a lawful basis for holding and using it.

**ePrivacy** (as implemented in your national law) governs sending unsolicited electronic marketing specifically. This is where the consent requirement for marketing email actually comes from, and it is stricter and more variable than GDPR.

This matters because people reason about marketing email purely in GDPR terms, conclude that legitimate interests permits it, and send. In several member states that is wrong, because the national ePrivacy implementation requires consent regardless of what GDPR would have allowed.

## Which Lawful Basis for What

Six bases exist. For SME marketing, three are relevant.

### Consent

What it requires to be valid:

- **Freely given.** Not a condition of getting something unrelated. A tick-box required to download a guide is questionable; access must be genuinely available without it.
- **Specific and unbundled.** Separate from your terms acceptance, and separate per purpose. One box covering "marketing, profiling, and sharing with partners" is not valid.
- **Informed.** They know who you are and what they are agreeing to receive.
- **Unambiguous, by affirmative action.** Pre-ticked boxes are invalid. Silence is invalid. Continuing to browse is invalid.
- **As easy to withdraw as to give.** An unsubscribe link, working, in every message.

### Legitimate interests

Available for some marketing, and it requires you to carry out and **document** a balancing test: your interest, the necessity, and the impact on the individual. Not a label — an actual assessment you can produce.

Where it is commonly defensible: marketing to existing customers about similar products, B2B marketing to a corporate role address in some jurisdictions, and internal analytics. Where it is not: building profiles people would not expect, or sending to people who have never heard of you.

### Soft opt-in

The provision most SMEs can legitimately use and most do not know about. Broadly: you may market your own similar products to someone whose contact details you obtained **in the course of a sale or negotiations for a sale**, provided they were given a clear chance to refuse at collection and in every message.

It is narrower than it sounds — your own similar products, obtained in a sales context, with an opt-out every time — and the exact conditions vary by member state. But for a business emailing its own customers, it is frequently the right basis, and it is more robust than a consent record nobody can produce.

## What a Consent Record Must Contain

If you cannot demonstrate consent, you do not have it. A record needs:

| Field | Why |
|---|---|
| Who consented | Identifier linking to the person |
| When | Timestamp |
| What they were shown | The exact wording at the time, or a version reference |
| How | Which form, which page, which channel |
| What they consented to | The specific purposes |
| Whether it has been withdrawn | And when |

The third row is the one that is almost always missing, and it is the one that makes a record evidential rather than decorative. "Consented: yes" in a CRM field proves nothing. You need to be able to say what the wording was on the day. Version your consent text and store the version reference.

If you are importing a list and cannot produce these fields for it, you do not have a usable list. The honest options are a re-permission campaign to people who might remember you, or deleting it. Sending to it and hoping is the decision that generates complaints, which is how small businesses come to a supervisory authority's attention — almost always by complaint rather than by audit.

## The Rights Your Systems Have to Honour

Six obligations with operational consequences. Generally one month to respond.

**Access** — provide a copy of everything you hold about them. Across all systems. This is a search problem, and in a fragmented stack it is a manual one.

**Erasure** — delete them. Everywhere. Including backups, where the accepted practice is to put the data beyond use and delete on the next backup cycle rather than surgically editing archives. Document whatever approach you take.

**Rectification** — correct inaccurate data. In a stack with five copies, correcting one is not correcting it.

**Objection to direct marketing** — absolute. No balancing test, no exceptions, must be honoured immediately and permanently.

**Portability** — provide their data in a structured, machine-readable format, where processing is based on consent or contract.

**Restriction** — stop processing while a dispute is resolved, without deleting.

### The Suppression List Point

The one that catches everybody: when somebody unsubscribes or objects, you must keep *enough* information to make sure you never contact them again. Deleting them entirely means your next import re-adds them, and contacting somebody after they have objected is a clear breach.

So: a suppression list, holding the minimum needed to recognise them — usually a hashed email address — retained under the lawful basis of complying with a legal obligation. Make sure every tool that sends checks it. This is a genuine architectural requirement, not a nicety.

## Where a Fragmented Stack Fails

This is the practical heart of it, and it is the reason this is on a software company's blog rather than a lawyer's.

If a contact exists in your CRM, your email platform, your form tool, your chat widget, your support inbox and a spreadsheet on somebody's laptop, then every one of the rights above is a six-part manual job performed under a one-month deadline. In practice:

- **Erasure requests get partially fulfilled.** Five systems get cleaned, one is forgotten, and the person receives an email three months later. This single scenario is the most common GDPR failure we see in small businesses, and it is a systems problem rather than a diligence problem. Duplicate records make it worse again — see [How to Stop Duplicate Contacts When You Connect Two Systems](/articles/how-to-stop-duplicate-contacts-when-connecting-systems).
- **Unsubscribes do not propagate.** They opt out of the newsletter; the CRM's sequence keeps running.
- **Access requests become archaeology.** Nobody can confidently say the answer is complete.
- **Consent records fragment.** The consent was captured by the form tool and the sending happens in a different system that cannot see it.

A single contact record does not make you compliant by itself. But it reduces each of these from a coordination problem across six vendors to an operation on one record, and that is the difference between a policy you have written and a policy you can actually execute.

This is also, candidly, part of why Kyro OS keeps CRM, chat, marketing, analytics and workflows against shared records — and why API access is on every plan, because "export everything we hold about this person" is a request you need to be able to satisfy programmatically rather than by clicking through six interfaces.

## The Rest of the Practical List

**Data processing agreements.** Every vendor processing personal data on your behalf needs one. Most provide a standard DPA — find it, accept it, keep a copy. Check your AI tools here too; pasting customer data into a consumer tier usually lacks one.

**Know where the data is.** If a processor stores or accesses data outside the EU, you need a valid transfer mechanism. Check your providers' regions; many default to US hosting unless you choose otherwise.

**Retention periods.** Decide how long you keep marketing contacts and apply it. Indefinite retention of people who have never engaged is hard to justify, and there is a pleasing overlap here with deliverability: suppressing the long-unengaged is both the compliant choice and the one that improves your inbox placement.

**Privacy notice that matches reality.** It must describe what you actually do. A template notice mentioning processing you do not perform is itself inaccurate.

**Breach procedure.** 72 hours to notify the supervisory authority where required. Write down now who decides and who reports, because the people who need to make that call will be busy when it happens.

**A record of processing activities.** What you process, why, on what basis, who you share it with, how long you keep it. Some small organisations are exempt from the full version, but the exemptions are narrower than people assume, and the document is useful regardless — it is the same inventory the security work needs.

## A Sensible Order to Do This In

1. **Write down what you hold and where.** One page. Everything else depends on it.
2. **Decide the lawful basis for each marketing activity**, and document legitimate-interests assessments where you rely on them.
3. **Fix your capture forms** — unbundled, affirmative, clearly worded, versioned.
4. **Build the suppression list** and make every sending tool check it.
5. **Rehearse an erasure request.** Actually do one. You will find the system nobody remembered.
6. **Collect DPAs** from your processors and check data locations.
7. **Set retention periods** and apply them.

Steps one and five are the ones that reveal whether the rest is real.

## Where to Check

- **[Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj)** on EUR-Lex for the text.
- **Your national supervisory authority's** guidance — the most practical source, and the one whose interpretation applies to you.
- **Your national ePrivacy implementation** for the electronic marketing rules, which are the ones that most often differ.
- The **[EDPB](https://www.edpb.europa.eu/sme-data-protection-guide_en)** for guidance on consent and legitimate interests.

---

Related: [Human-Centered Marketing Automation](/articles/marketing-automation-that-doesnt-feel-like-a-robot) is the version of this about being effective rather than lawful, and [The 5-Minute Security Checklist](/articles/the-5-minute-security-checklist) covers the security side of the same obligations.

If your data is spread across more systems than you can honestly audit, consolidating it is work we do. [Tell us what you're running](/get-quote?line=TR-04).
