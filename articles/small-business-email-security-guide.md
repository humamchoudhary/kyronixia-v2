---
title: "Small Business Email Security: A Practical Guide"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Security
  - Business software
excerpt: "Protect business email by securing the account, controlling forwarding and recovery, checking domains and teaching the team what suspicious messages look like."
metaTitle: "Small Business Email Security Guide"
metaDescription: "Improve small business email security with MFA, account ownership, forwarding checks, domain protection and a clear phishing response."
coverImage: /images/email-security.svg
---

Small business email security starts with the account that controls password resets, customer conversations, invoices and supplier instructions. Protect that account with MFA, unique access, recovery controls and a process for checking suspicious requests.

Email is not just communication. It is often the key that opens the rest of the business.

## Secure the Account First

For every mailbox or administrator account:

- Use a unique password.
- Turn on multi-factor authentication.
- Give each person an individual account.
- Remove people who leave.
- Review administrators regularly.
- Store recovery codes securely.
- Turn on sign-in alerts where available.

The [multi-factor authentication guide](/articles/multi-factor-authentication-for-small-business) covers rollout and recovery. Do not share one person’s mailbox password across the team.

## Check Forwarding and Delegation

An attacker who gains access may create a forwarding rule, delegate access or add an application that continues receiving messages after the password changes.

Review:

- Forwarding rules.
- Delegated mailbox access.
- Connected applications.
- Active sessions.
- Recovery email addresses and phone numbers.
- Shared inbox membership.

Repeat the review after a suspected compromise. Password changes alone do not prove that access has been removed.

## Protect the Domain

The domain controls which systems customers trust as business email. Keep the registrar and DNS account separate from ordinary staff access, protected by MFA and owned by the business.

Ask the person or supplier managing email whether SPF, DKIM and DMARC are configured and monitored. These controls help receiving systems evaluate whether messages claiming to come from your domain are authorised. They do not make a user immune to a convincing email or protect a compromised mailbox by themselves.

Do not copy a DNS record from a random guide without understanding the services that send mail for the business. An incorrect change can block legitimate messages.

## Slow Down Payment and Access Requests

Treat unexpected requests to:

- Change bank details.
- Buy gift cards.
- Share recovery codes.
- Add a new administrator.
- Send customer data.
- Download an urgent file.

as a reason to verify through a second trusted channel. Replying to the same email is not independent verification if the mailbox is compromised.

Make the rule normal:

> A payment or account change is confirmed by phone using a number already on file.

It is a process control, not an accusation.

## Teach the Team What to Do

People do not need to identify every technical sign of phishing. They need a safe response:

1. Do not click or reply.
2. Report the message through the agreed route.
3. Verify the request separately.
4. If they clicked or entered credentials, report it immediately.
5. Do not hide the mistake.

The first few minutes after a compromised password matter more than whether the person feels embarrassed.

## Keep Email From Becoming a Data Archive

Decide where customer records, contracts and decisions belong. Email can be a communication channel, but it is a poor system of record when nobody can find the final decision or apply a retention rule.

Move important work into the agreed customer, project or document system. [What is a CRM for a small business](/articles/what-is-a-crm-for-small-business) explains the minimum shared record.

## Test Recovery

Write down:

- Who can recover the account.
- Where recovery codes are stored.
- What happens if the main administrator is unavailable.
- How active sessions are revoked.
- How customers are contacted if the mailbox is unusable.
- How suspicious forwarding rules are checked.

Test the plan with a low-risk account. A recovery route that exists only in the compromised mailbox is not a recovery route.

## The Short Version

Protect email with MFA, individual accounts, recovery controls, domain ownership and verified payment processes. Check forwarding after incidents and make reporting a mistake safer than hiding it.

Email security is not one setting. It is the set of small controls that stop one stolen password becoming the business’s master key.
