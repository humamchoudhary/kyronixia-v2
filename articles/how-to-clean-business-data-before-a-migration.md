---
title: "How to Clean Business Data Before a Migration"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Business software
  - Compliance
excerpt: "Clean data before a migration by defining records, normalising values, resolving duplicates and keeping an audit trail of every decision."
metaTitle: "How to Clean Business Data Before Migration"
metaDescription: "Clean business data before migration with field rules, duplicate matching, ownership decisions, validation checks and a safe archive."
coverImage: /images/data-cleanup.svg
---

Clean business data before a migration by deciding what a record means, normalising values, resolving duplicates, preserving important history and testing the result outside the old system. Do not begin by deleting rows that look untidy.

The purpose of cleaning is not to make a spreadsheet look neat. It is to make the data safe to use in the next system.

## Define the Record

Before cleaning, decide:

- What is a person?
- What is an organisation?
- Can one person belong to more than one organisation?
- What makes two records the same?
- Which fields are required?
- Which source wins when two values disagree?

These are business rules. A migration tool cannot decide them for you.

## Create a Working Copy

Keep the original export unchanged. Create a working copy and record:

- The export date.
- The source system.
- The person who exported it.
- The transformations made.
- The decisions that require approval.

Never clean the only copy. If a matching rule is too aggressive, you need a way to return to the original.

## Normalise Before Matching

Normalise values so that harmless differences do not become separate records:

- Trim spaces.
- Standardise phone numbers where the country is known.
- Use a consistent case for comparison, not for rewriting people’s names.
- Separate company names from contact names.
- Preserve the original value where a transformation could lose meaning.
- Treat email aliases and subaddresses carefully.

Normalisation makes values comparable. It does not prove that two records belong to the same person.

## Match With More Than One Field

Use a matching hierarchy:

1. A stable source ID, if it is reliable.
2. A verified email address.
3. A combination of name, organisation and phone.
4. Manual review for ambiguous records.

Do not merge on name alone. Do not merge two shared inboxes because they look like one person. Do not assume a company record and a person record can be combined.

Your [duplicate contacts guide](/articles/how-to-stop-duplicate-contacts-when-connecting-systems) covers matching, aliases and the difference between comparison and storage.

## Decide Which Record Survives

When two records match, choose:

- The surviving ID.
- The source of the name.
- The source of the contact details.
- How activities and notes are combined.
- What happens to conflicting consent or suppression status.
- How the merge is recorded.

If one record has a recent unsubscribe and another does not, do not choose the most complete record and move on. Protect the restriction until you have established the correct status.

## Check Relationships

Data is more than rows:

- People belong to organisations.
- Opportunities have owners.
- Tickets belong to customers.
- Files belong to projects.
- Transactions belong to accounts.

After cleaning, check that the relationships still point to the surviving records. A contact count can look correct while the sales history has become detached.

## Validate With Business Questions

Do not validate only with row counts. Ask:

- Can we find the last ten active customers?
- Does every open opportunity have an owner?
- Can we identify people who opted out?
- Are files attached to the right project?
- Do reports show the same totals before and after?
- Can a user update a record without creating a duplicate?

Use a sample of real scenarios and have the people who do the work test them.

## Keep an Archive

Some data should not be imported but should not disappear without a decision. Keep a controlled archive when:

- The information is needed for historical reference.
- The new system has no appropriate field.
- The records are outside the active retention period but not yet eligible for deletion.
- A legal or contractual reason requires preservation.

Document who can access the archive, why it is kept and when it will be reviewed. An archive is not a second live system.

## The Short Version

Define records. Preserve the original export. Normalise values. Match conservatively. Decide which record survives. Check relationships and validate with real business questions.

The cleanest migration is not the one with zero blank fields. It is the one where the business understands what each record means and trusts the result.
