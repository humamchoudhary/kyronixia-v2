---
title: "What to Do After a Small Business Data Breach"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Security
  - Compliance
excerpt: "A calm first response limits damage. Contain the account or system, preserve evidence, assess the data, notify the right people and fix the entry point."
metaTitle: "What to Do After a Small Business Data Breach"
metaDescription: "A practical small business data breach response plan: contain access, preserve evidence, assess impact, notify people and recover safely."
coverImage: /images/data-breach-response.svg
---

After a small business data breach, do five things in order: contain access, preserve evidence, work out what happened, decide who must be notified, and recover from a clean point. Do not start by deleting the suspicious account or rebuilding the server. You may remove the evidence needed to understand the incident.

A breach is not only a dramatic theft of a database. It can be a compromised mailbox, a lost laptop, an exposed document link, a mistaken email or a supplier account that still has access. Treat the first report as a signal to investigate, not as a reason to guess.

## The First Hour

The first response should be small, named and controlled:

1. Name one incident owner.
2. Record the time the incident was reported.
3. Write down what is known and what is only suspected.
4. Stop the active access or exposure.
5. Preserve relevant logs, messages, files and screenshots.
6. Decide who needs to be involved.

If an email account is compromised, use a trusted device to change the password, revoke active sessions, check forwarding rules and review mailbox access. If a cloud storage link is exposed, restrict the link and record who could access it. If malware is suspected, isolate the device rather than continuing to work on it.

The [NCSC’s response and recovery guidance for small organisations](https://www.ncsc.gov.uk/section/respond-recover/sole-small) is a useful starting point. If the incident is active, criminal or beyond the team’s ability to contain, get specialist help. A small business does not need to prove it can investigate everything alone.

## Preserve Evidence Before Cleaning Up

Record:

- The affected account, device, system or supplier.
- The first known time and the time it was discovered.
- Suspicious messages, login alerts, file changes or payment instructions.
- People who had access.
- Actions taken to contain the incident.
- Copies of relevant logs and exports.

Keep the original evidence unchanged. Work from copies. Do not send sensitive evidence through a personal account or paste it into an unrelated AI tool. The investigation may contain personal data, customer information or credentials.

## Decide What Kind of Incident It Is

Ask four questions:

1. Was personal data involved?
2. What types of data were involved?
3. Who could have accessed it?
4. What harm could follow?

The answer is not always available immediately. Mark the uncertainty and set a time to review it. “We do not know yet” is more useful than recording a confident guess that later proves wrong.

Classify the data in plain language:

- Names and contact details.
- Account credentials or recovery information.
- Financial or payment information.
- Employment records.
- Health or other sensitive information.
- Business-confidential information.

The sensitivity, scale, access and likely consequences affect what you do next. A public brochure accidentally sent to the wrong person is not the same incident as an exported customer list with passwords.

## Know the Notification Clock

If personal data is involved, get advice from your data protection lead, adviser or supervisory authority. Under GDPR Article 33, a controller generally has to notify the relevant supervisory authority without undue delay and, where feasible, within 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to people. Article 34 covers communication to affected people where a breach is likely to result in a high risk.

Read the [GDPR text on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj) and follow the authority that applies to your organisation. This is not a substitute for legal advice, and local procedures matter.

Prepare the facts you may need:

- What happened.
- When it happened and when you discovered it.
- The categories and approximate number of people or records affected.
- The likely consequences.
- What you have done or plan to do.
- Who is handling questions.

Do not delay the assessment because the investigation is incomplete. You can update a notification as you learn more.

## Communicate Without Making It Worse

People affected by an incident need clear instructions. A useful message says:

- What happened, without unnecessary technical detail.
- What information may be involved.
- What you have done.
- What the person should do now.
- How to contact a real person.

Do not hide behind vague language such as “a security matter may have occurred.” Do not claim that no data was taken when you only know that no evidence of access has been found. Be precise about what is known, what is being checked and when you will update people.

Warn staff about follow-up phishing. After a public incident, attackers may impersonate the business, a bank, a supplier or the incident response team.

## Recover From a Known-Good Point

Before restoring, identify:

- The last known-good backup.
- The clean devices and accounts.
- The credentials that must be rotated.
- The integrations that may reintroduce the compromise.
- The checks that prove the system is safe enough to use.

Your [small business backup strategy](/articles/small-business-backup-strategy) should include recovery tests, separate credentials and a recovery order. A backup that contains the same compromised account or malicious automation is not a clean recovery.

Bring services back in stages. Check administrator access, forwarding rules, API keys, scheduled jobs and external sharing before reconnecting everything.

## Fix the Entry Point

The incident is not closed when the screen looks normal. Find the first weakness that allowed it:

- A reused password.
- Missing MFA.
- A former user with access.
- An exposed API key.
- A supplier account nobody reviewed.
- An unpatched device.
- A process that sent sensitive data to the wrong recipient.

Fix the cause, then test the fix. Your [multi-factor authentication guide](/articles/multi-factor-authentication-for-small-business) covers the most important account control. For data spread across several systems, [GDPR-compliant marketing automation](/articles/gdpr-compliant-marketing-automation-for-smes) explains why access and deletion processes need to work end to end.

## Keep an Incident Record

Write a short post-incident report:

1. What happened.
2. What was affected.
3. What decisions were made and why.
4. What was communicated.
5. What was changed.
6. What remains unresolved.
7. What will be tested next.

Do not turn it into a blame document. The useful question is which system or process allowed one mistake to become a business incident.

## The Small Business Response Plan

Print this sequence and adapt it to the business:

1. Report the incident to the named owner.
2. Contain the access or exposure.
3. Preserve evidence.
4. Assess personal data and business impact.
5. Get legal or specialist advice where required.
6. Notify the authority and affected people when the assessment says you must.
7. Recover from a verified clean point.
8. Fix and test the entry point.
9. Record the incident and the next review.

You do not need a large security department to respond well. You need a plan that starts before everyone is trying to remember what the business owns.
