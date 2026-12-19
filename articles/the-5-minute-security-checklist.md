---
title: "The 5-Minute Security Checklist for People Who Aren't 'IT Guys'"
date: "2025-11-07"
updated: "2026-12-19"
author: The Kyronixia Team
categories:
  - Security
excerpt: "You don't need a fortress, you need to lock the front door. Nine things a non-technical business owner can do this afternoon, ordered by how much risk each one removes per minute spent."
metaTitle: "The 5-Minute Security Checklist for Non-IT Owners"
metaDescription: "Nine things a non-technical business owner can do this afternoon, ordered by how much risk each removes per minute spent. No products required."
coverImage: /images/security-checklist.svg
---

Most small business breaches are not interesting. What usually matters is ordinary control failure: a reused password, an ex-employee's account that was never switched off, or a convincing phishing message.

That is good news, because unglamorous attacks have unglamorous defences, and almost all of them are configuration rather than purchase. Below is the list, ordered by risk removed per minute spent. Work down it. You can genuinely do the first four in five minutes.

## 1. Turn On Two-Factor Authentication for Email First

Not for everything. For email, first, before anything else.

Your email account is the master key: it is where every other service sends its password reset. An attacker with your email does not need any of your other passwords. They can request them.

Turn on two-factor authentication for your business email, then your domain registrar, then your payment processor, then your bank, then everything else. That order matters — people often secure the bank and leave the registrar wide open, which is how a business loses its domain.

**Prefer an authenticator app or passkey over SMS.** SMS two-factor can be defeated by a SIM swap. If a service only offers SMS, it is still far better than nothing.

## 2. Stop Reusing Passwords, Using a Password Manager

The reason password reuse is fatal is not that your password is weak. It is that some unrelated company you signed up to in 2019 got breached, and now your email address and that password are in a file that gets tried against every major service automatically.

You cannot remember forty unique passwords. Nobody can. That is what a password manager is for, and the honest version of this advice is: pick one, put it on every device, and migrate accounts as you log into them rather than trying to do all forty in one sitting. Migrating the important ten is 90% of the benefit.

## 3. Remove the Accounts of People Who Left

Go through every system — email, the CRM, the accounting software, the shared drive, the website admin, the social accounts — and list who has access. Then remove anybody who no longer works there.

This takes twenty minutes and it is the single most commonly skipped control in small businesses, because offboarding happens on a day when everyone is busy and nobody owns the checklist. Ex-employee accounts are attractive precisely because nobody is watching them: no one notices a login from an account that is not supposed to be used.

While you are in there, demote anybody who has administrator rights and does not need them. Not out of distrust — out of blast radius. An account that cannot delete things cannot be used to delete things.

## 4. Check Your Backups Can Actually Be Restored

A backup you have never restored is a hypothesis.

Pick one important file, restore it from the backup to a different location, and open it. That is the whole test, and it fails more often than people expect: backups silently stop after a subscription lapse, a permission change, a reinstall, or a folder being renamed.

Two things worth checking while you are there:

- **Is a copy offline or otherwise out of reach?** Ransomware encrypts the mapped network drive and the connected cloud sync folder along with everything else. A backup that is permanently connected to the machine is not a backup from ransomware's point of view.
- **How far back does it go?** If you only keep the last version of everything, a problem you notice on Thursday that started on Monday has already been backed up over.

## 5. Update the Things That Face the Internet

Specifically, in this order: your website's platform and plugins, your routers and anything with an admin page, then everyone's phones and laptops.

Website plugins are the big one for SMEs. An abandoned plugin with a known vulnerability is the most common route into a small business site, and the fix is to delete plugins you are not using rather than to keep updating them. Every plugin is a door; a door you do not use is still a door.

Turn on automatic updates where the platform offers it. The theoretical risk of an update breaking something is real but much smaller than the practical risk of never updating at all.

## 6. Learn the Two Phishing Tells That Still Work

Attackers have stopped making spelling mistakes. The advice about poor grammar is a decade out of date, and modern phishing is well-written, correctly branded, and frequently references a real invoice or a real colleague.

Two tells still hold:

**Urgency plus a link.** Any message that wants you to act immediately *and* provides the means to do so is suspect, regardless of how legitimate it looks. The defence is procedural, not perceptual: never act through the link. Go to the service the way you normally go to it and check from there.

**A payment-detail change.** Invoice fraud is the highest-value attack on small businesses by a wide margin, and it is simple: an email, apparently from a supplier you genuinely owe money to, saying their bank details have changed. The rule should be absolute and written down — bank detail changes are verified by phoning a number you already had, never a number in the email.

## 7. Separate Admin From Everyday

If the account you use to read email and browse the web is also the account that can change the server, reconfigure the CRM or approve payments, then anything that compromises your browsing compromises everything.

Two accounts. One for daily work, one for administration, used only when administering. This costs a small amount of friction and removes an entire class of problem.

## 8. Know What You Hold and Where

This one is half security, half GDPR. Write down, in one page: what personal data the business holds, which systems hold it, and who has access.

Many SMEs have not done this, and the exercise is informative on its own — it can surface forgotten spreadsheets of customer data in somebody's personal drive. You cannot protect data whose location you do not know, and under GDPR you also cannot honestly answer a subject access request or assess whether a breach must be reported within 72 hours.

If you are not sure what the obligations actually are, [GDPR-Compliant Marketing Automation](/articles/gdpr-compliant-marketing-automation-for-smes) covers the parts that touch the systems most SMEs actually run.

## 9. Decide In Advance Who You Call

Write down, on paper, who to contact when something goes wrong: whoever runs your IT, your web host, your bank's fraud line, your insurer if you have cyber cover, and your data protection authority. Include account numbers.

If you sell to larger organisations, note that your customers may contractually require an incident response plan and notification within tight timescales — [Does NIS2 Apply to My SME?](/articles/does-nis2-apply-to-my-sme) explains where that obligation comes from.

The reason for paper is that the scenario in which you need this list is frequently a scenario in which you cannot log in to anything.

## What This List Deliberately Leaves Out

No antivirus recommendation, no VPN, no firewall product, no security awareness training platform. Those are not bad things. They are just further down the list than nine configuration changes that cost nothing, and a small business that buys tools before doing the configuration has bought a lock for a door it left open.

The honest summary: attackers go where it is easy. The goal of this list is not to be unbreakable — it is to be enough work that the automated attempts move on, and to make the manual ones require effort that a twelve-person firm is not worth.

---

If you want somebody to work through this with you on a system you already run, that is the sort of thing our maintenance plans cover, and every project we deliver includes a month of support afterwards. [Tell us what you're running](/get-quote?line=TR-03) and we will tell you where the actual gaps are.
