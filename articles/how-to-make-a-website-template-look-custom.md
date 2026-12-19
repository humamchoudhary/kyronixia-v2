---
title: How to Make a Website Template Look Custom (and Expensive)
date: 2025-11-07
updated: 2026-12-19
author: The Kyronixia Team
categories:
  - Web & UX
excerpt: A template is a layout, not a brand. Five changes — type, colour, imagery, spacing and copy — that make a £60 theme stop looking like a £60 theme, in the order that gives the biggest return.
metaTitle: How to Make a Website Template Look Custom
metaDescription: Five changes — type, colour, imagery, spacing and copy — that stop a bought theme looking like one, in the order that returns the most for the effort.
coverImage: /images/webtemp.svg
---

Buying a template is a reasonable decision. Good templates can provide responsive behaviour, accessible markup, a working mobile menu and a tested navigation pattern for a small fraction of the cost of building the same foundation from scratch. Check the template yourself, though: “accessible” is not a guarantee of conformance.

What a template cannot do is make you look like yourself. And the gap between "obviously a template" and "obviously custom" is smaller than most people assume. It is not the layout. It is five specific things, and you can change all of them without touching the layout at all.

## Why Templates Look Like Templates

It is worth being precise about the tell, because the instinct is usually to blame the structure. It is almost never the structure.

A hero with a headline, a sub-headline and a button is not a template-ism — it is the correct arrangement of a first screen, which is why every template has it. What gives a template away is a specific cluster of defaults:

- The typeface is whatever shipped with it, which in practice means one of about six fonts.
- The colours are either the demo's colours or the first colours the buyer liked.
- The images are the stock photographs from the demo, or different stock photographs.
- The spacing is uniform in a way that no considered design ever is.
- The copy is the demo copy with the nouns swapped.

Change those five and the same layout reads as bespoke. Leave them and no amount of layout customisation will help.

## 1. Change the Typeface

Type does more work for perceived quality than anything else on the page, and it is the cheapest thing to change.

Replace the template's font stack with two faces: one for headings with some actual character, one for body text that is genuinely comfortable to read. Then set them properly, which is the part people skip:

- **Headings tighter than the default.** Most templates set headline line-height at 1.4, which is a body-text value. Large type wants 1.0–1.15. This single change is the most visible difference between amateur and professional typesetting.
- **Body text at 17–19px, line-height 1.6–1.7.** The 16px default is a browser convention, not a design decision.
- **A measure of 60–75 characters.** Full-width paragraphs on a 1440px screen are unreadable, and the template will happily let you have them.
- **Letter-spacing negative on large headings, slightly positive on small caps labels.** Tiny adjustment, disproportionate effect.

Pick faces that are not the obvious defaults. Anything from the better open-source families reads as a choice rather than an absence of one, and self-hosting them is also faster than pulling from a third-party font CDN.

## 2. Build a Real Palette Instead of Picking Colours

The second tell is a palette that is one brand colour applied to buttons and links, with everything else left at the template's greys.

A palette that looks designed has a structure:

| Role | How many | Notes |
|---|---|---|
| Surface | 2–3 | Page background plus one or two raised/recessed variants, close in value |
| Text | 3 | Full-strength, muted, and faint — not one grey at three opacities |
| Brand accent | 1 | Used sparingly. If it is on everything it signals nothing |
| Signal | 2 | Success and error, distinguishable without relying on colour alone |

Two rules that do most of the work. First, your surfaces should be near each other in value — the difference between a panel and the page should be felt, not seen. Second, the accent is for the thing you want pressed and nothing else. A page where the accent appears once converts better than a page where it appears eleven times, for the same reason a single raised voice carries further than a crowd.

Check every text-on-background pair against the 4.5:1 contrast ratio before you commit to it. Templates frequently ship failing combinations, and swapping in your own colours tends to make them worse, not better.

## 3. Replace the Stock Photography — or Remove It

Stock photography is the loudest template signal there is, because your visitor has seen those exact images on four other sites this month.

In rough order of preference:

1. **Photographs of your actual work, premises, product or team.** A slightly imperfect real photograph beats a flawless fake one, and it is the only image category that functions as evidence rather than decoration.
2. **A commissioned shoot.** A half-day with a local photographer costs less than most people expect and produces a year of material.
3. **Abstract, generated or illustrated imagery that is consistently yours.** Not literal, but at least not shared.
4. **No imagery.** A confidently typeset page with no photographs at all looks deliberate. A page with generic stock looks like a page waiting for real content.

What never works: mixing categories. Three real photographs and one stock image reads worse than four stock images, because the contrast makes the fake one obvious.

## 4. Break the Spacing Rhythm on Purpose

Templates space everything evenly because they have to — the designer did not know what you would put in them. A considered page does not space things evenly, because grouping carries meaning.

The principle is proximity: elements that belong together sit closer to each other than to anything else. In practice:

- Tighten the gap between a heading and the paragraph it introduces, and widen the gap above the heading. Most templates have these the same, or backwards.
- Give the primary action more room around it than anything else on the screen. Space signals importance more reliably than size does.
- Make section padding generous and *varied* — a section that matters gets more air than a section that is housekeeping.
- Align edges ruthlessly. The fastest way to look cheap is to have three blocks that are each 4px off a shared left edge.

## 5. Rewrite Every Word

The last one is the most work and the highest return, and it is not really a design task.

Template copy is written to be plausible for any business, which makes it specific to none. "We deliver innovative solutions tailored to your needs" survives the switch from a dentist to a logistics firm, and that is exactly the problem.

Replace it with claims only you could make. Name the industry you serve. Name the thing you do that competitors do not. Put a number on something — years, projects, response time, what it costs. Specificity is the cheapest credibility there is, and it is the one thing a template genuinely cannot give you.

If you are not sure what to write, write down what you say on the phone to a prospective customer in the first two minutes. That is the copy.

## What Not to Bother With

A short list of changes that feel productive and are not:

- **Rearranging the sections.** The template's order is usually fine, and reordering tends to break the responsive behaviour you paid for.
- **Adding animations.** Templates already have too many. Removing some is more likely to help.
- **Custom cursors, scroll effects, or a loading screen.** These read as *more* template, not less, because the only people who add them are people who bought a template.
- **Changing the CSS framework.** You will spend a week and arrive at the same page.

## The Honest Limit

A reskinned template will take you a long way, and for a great many businesses it is the right answer indefinitely. It stops being the right answer at a specific point: when what you need the site to *do* no longer matches what the template was built to do.

A booking flow with your own availability rules, a quote calculator, a customer portal, an integration with the system you actually run the business on — those are not styling problems, and trying to solve them with plugins stacked on a theme is how a cheap site becomes an expensive one. [When 'Good Enough' Software Is Actually Costing You Money](/articles/when-good-enough-software-is-costing-you-money) covers where that line sits.

Until you hit it, change the type, fix the palette, get real photographs, vary the spacing, and rewrite the words. Same layout, entirely different business.

---

We sell both halves of this honestly: fixed-price prebuilt sites when a template is genuinely enough, and custom builds when it is not. If you are not sure which you need, [describe the site you want](/get-quote?line=TR-01) and we will tell you plainly which one applies.
