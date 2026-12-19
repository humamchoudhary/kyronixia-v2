---
title: "How to Write a Software RFP for an SME"
date: 2026-12-19
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Business software
  - Growth
excerpt: "A good software request for proposal describes the problem, users, workflows, constraints, ownership and acceptance tests without prescribing a solution."
metaTitle: "How to Write a Software RFP for an SME"
metaDescription: "Write a software RFP that gets comparable proposals by defining outcomes, workflows, constraints, ownership, testing and handover."
coverImage: /images/software-rfp.svg
---

A software RFP for an SME should explain the business problem, the people and workflows involved, the systems it must connect to, the constraints, and how the finished work will be accepted. It should leave room for a supplier to propose the right solution without leaving the scope vague.

The best RFPs are not the longest. They make the important decisions visible and the unknowns honest.

## Write the Problem Before the Product

Start with:

- What is happening now?
- Who is affected?
- How often does it happen?
- What does it cost in time, errors, missed work or customer experience?
- What has already been tried?

“Build an app” is a solution request. “Customers cannot see appointment status and staff answer the same question by phone thirty times a week” is a problem a supplier can investigate.

## Describe the Users and Jobs

List the people who will use the system and what each must do:

| User | Job | Frequency | Permission |
|---|---|---|---|
| Operations | Assign work and check status | Daily | Edit |
| Customer | Submit a request and see updates | Occasional | Own record |
| Manager | Review exceptions and reports | Weekly | Read and approve |

Include external users. Their experience may be the reason the project exists.

## Define Outcomes and Acceptance

Write measurable outcomes:

- A new request is assigned within one working hour.
- A customer can see the current status without calling.
- A manager can produce the weekly report without joining three exports.
- The system records who changed a sensitive field.

Then state how you will test each outcome. “Easy to use” is not an acceptance test. “A first-time user can submit a request on a phone without help” is closer, but you still need to define the scenario and what counts as success.

For web work, include keyboard use, responsive behaviour, form errors and performance conditions. Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as a reference where accessibility is required.

## Describe the Current Systems

List:

- Existing software.
- Data sources.
- Account owners.
- APIs and exports.
- Authentication requirements.
- Hosting and domain ownership.
- Legal or contractual constraints.

Say what is confirmed and what is unknown. A supplier cannot responsibly price an integration whose API access nobody has checked.

The [API guide](/articles/api-a-ok-how-to-connect-all-your-apps) explains what to check before assuming that two tools can talk. The [software agency questions guide](/articles/what-to-ask-a-software-agency-before-you-sign) gives you questions for the proposal stage.

## State What Is Out of Scope

Out-of-scope decisions are not an admission that the project is incomplete. They are how you prevent two people from pricing different projects.

Examples:

- No native mobile app in phase one.
- No migration of archived records.
- No integration with systems that have no supported API.
- No copywriting beyond the supplied content.
- No data cleansing outside the agreed fields.

If an item may matter later, put it in a future phase rather than leaving it implied.

## Ask for a Proposal in a Fixed Shape

Ask suppliers to return:

1. Their understanding of the problem.
2. The proposed approach.
3. The included features and workflows.
4. The assumptions and exclusions.
5. The people doing the work.
6. The timeline and client responsibilities.
7. The price and payment stages.
8. The testing and acceptance process.
9. Ownership, licence and handover terms.
10. Support and maintenance after launch.

This makes proposals easier to compare. A supplier should be able to say what they would cut if the budget were smaller and what risk they see in the project.

## Protect Ownership and Exit

State that the business needs control of:

- Source code.
- Domains and DNS.
- Hosting and cloud accounts.
- Repositories.
- Design files.
- Documentation.
- Data exports.
- Third-party subscriptions.

Ask whether any part depends on a proprietary platform and what happens if you stop using the supplier. [How to switch SaaS without losing data](/articles/how-to-switch-saas-without-losing-data) covers the practical exit questions that apply to hosted systems too.

## Keep the RFP Short Enough to Read

A practical SME RFP can contain:

- One-page background and problem.
- Users and workflows.
- Current systems and data.
- Outcomes and acceptance tests.
- Scope and exclusions.
- Budget range and timing.
- Response format.

Attach diagrams or examples when they clarify the work. Do not write a fake technical specification to appear more prepared. It is better to state an unknown than to force a supplier to price a guess.

## The Short Version

Describe the problem, the users, the work, the constraints and the test for success. Ask for assumptions, exclusions, ownership and support in writing. The RFP should help both sides decide whether the project is worth doing before anyone starts building.
