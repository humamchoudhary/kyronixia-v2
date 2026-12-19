# Blog art — house style

How every cover image for `/articles` is made. One style, twenty-nine covers, each
distinct but unmistakably from the same shop.

**The principle:** a cover is a *diagram of the article's idea*, drawn in flat blocks on
the panel. It is never an illustration of the subject, never a photograph, never a
metaphor you have to decode. If a reader can't tell what it means, that's fine — it must
still look engineered, not decorative.

This supersedes `IMAGE-BRIEF.md`, which describes the bakelite-and-brass world the site no
longer uses. Treat that file as retired.

---

## 1. Palette

These are the only colours. No others, no tints of them, no gradients between them.

| Role | Hex | Notes |
| --- | --- | --- |
| Ground | `#0D121B` | The canvas. Every cover starts here. |
| Deep | `#080C13` | A block darker than the ground. |
| Raised | `#161E2C` | The common block fill. |
| Structure | `#243150` | A heavier block. |
| Graphite | `#3A4760` | Block fill and the dot grid's field. |
| Steel | `#64738F` | Hairlines, outlines, the visible edge. |
| Pale | `#B3BCCC` | A light block or a bright rule. Use sparingly. |
| White | `#F2F5F9` | At most one small element. |
| **Ember** | **`#F08A4B`** | **The one accent. One element per cover. Never two.** |

**The ember rule is the whole style.** Each cover gets exactly one ember element — a disc,
a bar, or a single filled block — and it is always *the thing the article is about*. Two
ember elements means one of them is wrong. Ember should be well under 10% of the frame.

The ember disc is the full stop from `kyro.` The logo's dot means *finished*; one dot per
layout. Reuse it and the covers read as a set.

---

## 2. The grammar

Build every cover from these parts, and nothing else:

1. **Ground** — flat `#0D121B`, edge to edge.
2. **Blocks** — hard-edged rectangles, square corners, no radius. Two to five of them.
   Some must **bleed off the frame edge**; a composition where everything floats inside
   the border looks like a slide, not a plate.
3. **One ember figure** — a disc, a bar, or a filled rectangle. See the vocabulary below.
4. **Dot grid** — optional. Ground-coloured dots at 48px pitch, radius 6, laid over a
   graphite or raised block. Never over the bare ground, never across the whole frame.
5. **Hairlines** — 2px `#64738F` rules. Use them to divide, align or measure, never to
   outline a shape for decoration's sake.

Everything sits on a **4px grid**. Every width, height, gap and offset is a multiple of 4.
Nothing is eyeballed. Prefer multiples of 16 for block sizes and 48 for the dot pitch.

---

## 3. Never

- No gradients. None, anywhere, between any two colours.
- No glow, bloom, halo, drop shadow, bevel or inner shadow.
- No noise, grain, mesh, blur or texture overlay.
- No photographs, no 3D renders, no isometric scenes.
- No circuit boards, no glowing screens, no neon, no "cyber", no blue-purple tech wash.
- No rounded corners on blocks. The dot device is the only circle.
- No type in the image. The title already sits beside it in HTML, in Chivo. Setting it
  twice looks like a mistake and it will not match.
- No icons, no arrows, no emoji, no clip art, no stock metaphors (lightbulbs, rockets,
  puzzle pieces, handshakes, chess pieces).
- No logo. The `kyro.` wordmark never appears on a cover.

---

## 4. The figure vocabulary

Eight figures carry all twenty posts. Reuse is the point — a recurring figure is how a set
reads as a system rather than twenty unrelated pictures.

| Figure | What it looks like | Means |
| --- | --- | --- |
| **Converge** | Three to six blocks of different sizes, all meeting one taller block at the right. The ember disc sits where they meet. | Consolidation, one place instead of six |
| **Breach** | One large solid block with a rectangular notch cut clean out of an edge. Ember fills the notch. | Loss, waste, a gap that costs money |
| **Stack** | Four or five blocks stepping up left to right, each taller. The tallest is ember. | Growth, scale, compounding |
| **Interlock** | Two L-shaped forms fitted together with a 4px gap between them. Ember is the gap, or one short bar across the seam. | Security, fit, integrity |
| **Repeat** | A strict row or grid of identical small blocks. Exactly one is ember. | Automation, templates, scale with one exception |
| **Rise** | A row of blocks below one hairline, with a single block crossing above it. The crossing one is ember. | Visibility, ranking, standing out |
| **Field** | A graphite block filling most of the frame, carrying the dot grid, with one ember disc set into it. | Infrastructure, platform, the cloud |
| **Split** | One block divided by a single offset hairline, the two halves in different fills. One narrow ember bar on the seam. | A choice, a comparison, a misunderstanding |

### Assignment

| Post | Figure |
| --- | --- |
| `one-hub-to-rule-them-all` | Converge |
| `the-smes-guide-to-escaping-tool-mageddon` | Converge |
| `api-a-ok-how-to-connect-all-your-apps` | Converge |
| `the-sme-productivity-stack-why-less-is-more` | Converge |
| `your-sme-is-leaking-money-on-saas-subscriptions` | Breach |
| `5-signs-your-website-is-actively-losing-you-customers` | Breach |
| `tech-debt-the-silent-killer-of-sme-growth` | Breach |
| `when-good-enough-software-is-costing-you-money` | Breach |
| `how-to-scale-your-sme-without-everything-breaking` | Stack |
| `tech-trends-that-matter-for-smes` | Stack |
| `the-5-minute-security-checklist` | Interlock |
| `marketing-automation-that-doesnt-feel-like-a-robot` | Repeat |
| `5-ways-to-make-your-chatbot-genuinely-helpful` | Repeat |
| `how-to-make-a-website-template-look-custom` | Repeat |
| `seo-for-people-who-actually-hate-seo` | Rise |
| `what-is-the-cloud-and-why-should-i-care` | Field |
| `beyond-the-hype-whats-actually-in-kyro-hub` | Field |
| `why-your-creative-website-design-is-confusing-everyone` | Split |
| `does-my-business-really-need-a-mobile-app` | Split |
| `ai-wont-steal-your-job-but-someone-using-it-will` | Split |
| `connecting-slack-to-your-business-systems` | Converge |
| `does-nis2-apply-to-my-sme` | Interlock |
| `eu-ai-act-for-smes-using-chatbots` | Interlock |
| `european-accessibility-act-for-sme-websites` | Interlock |
| `gdpr-compliant-marketing-automation-for-smes` | Interlock |
| `how-to-stop-duplicate-contacts-when-connecting-systems` | Breach |
| `what-a-custom-business-website-actually-costs` | Stack |
| `what-to-ask-a-software-agency-before-you-sign` | Split |

Four Converge and four Breach is deliberate — those are the two things this business sells
against. Vary block counts, sizes, which edges bleed and where the ember sits so no two
covers in the same family look alike.

---

## 5. Canvas and safe area

Deliver **1920 × 960** (2:1).

The same file is cropped to two different ratios by `object-cover`:

| Context | Ratio | Crop from a 1920×960 file |
| --- | --- | --- |
| Article banner | `13/6` | loses 37px top and bottom |
| Featured + list cards | `13/8` | loses 180px left and right |

So **keep the figure inside the central 1560 × 886 box** — inset 180px left and right,
37px top and bottom. Blocks may bleed through that boundary and off the frame; what must
not cross it is the ember element and any part of the figure that makes it readable.

The list card renders about 290px wide. Check every cover at that size: if the figure
turns to mush, it has too many parts. Four or five blocks is the ceiling.

---

## 6. How to produce it

### Path A — authored SVG (recommended)

This style is flat geometry in exact hex values on a 4px grid. That is precisely what
diffusion models are worst at: they soften edges, drift off-palette, and smuggle in
gradients. Draw these as SVG instead — by hand or by script. You get crisp edges at any
size, exact tokens, files of 1–3 KB, and a deterministic result you can re-run.

`components/PatchCard.tsx` is already a working example of the technique: it hashes the
slug and routes a composition from it. The same approach rebuilt around this vocabulary
would generate all twenty covers from a slug and a figure name, with no files to manage.

An SVG works directly in the existing `<img src>`, so nothing in the code has to change.
Bake the hex values in — an SVG loaded via `<img>` cannot read the page's CSS variables.

### Path B — image model

Use only if you want something richer than flat vector. Expect to fight it on gradients
and edge softness, and reject anything that arrives with a glow.

Prompt template:

```
Flat geometric vector composition, 2:1. Background solid #0D121B.
[FIGURE DESCRIPTION — e.g. "five rectangles of varying height meeting one tall
rectangle at the right edge, which bleeds off frame"].
Fills from this palette only: #161E2C, #243150, #3A4760, #64738F.
Exactly one element in #F08A4B: [THE EMBER ELEMENT].
2px #64738F hairline rules. Square corners, no rounded edges.
Hard flat colour, no gradients, no shadows, no glow, no texture, no noise.
No text, no letters, no numbers, no icons, no logos.
Technical diagram, architectural plan, Swiss graphic design.
```

Negative prompt:

```
gradient, glow, bloom, shadow, bevel, 3d, render, isometric, photograph, texture,
noise, grain, blur, neon, circuit board, glowing screen, rounded corners, text,
letters, watermark, logo, icon, lightbulb, rocket, puzzle piece, handshake
```

---

## 7. Delivery

PNG (or SVG), sRGB, no transparency — the ground is painted. Name each file exactly as the
post's existing `coverImage` already expects, and the code picks it up with no changes:

| Post | File |
| --- | --- |
| `5-signs-your-website-is-actively-losing-you-customers` | `public/images/losing-customers.png` |
| `5-ways-to-make-your-chatbot-genuinely-helpful` | `public/images/helpful-chatbot.png` |
| `ai-wont-steal-your-job-but-someone-using-it-will` | `public/images/ai-wont-steal-your-job.png` |
| `api-a-ok-how-to-connect-all-your-apps` | `public/images/api-a-ok.png` |
| `beyond-the-hype-whats-actually-in-kyro-hub` | `public/images/whats-in-kyro-hub.png` |
| `does-my-business-really-need-a-mobile-app` | `public/images/mobile-app.png` |
| `how-to-make-a-website-template-look-custom` | `public/images/website-template.png` |
| `how-to-scale-your-sme-without-everything-breaking` | `public/images/how-to-scale.png` |
| `marketing-automation-that-doesnt-feel-like-a-robot` | `public/images/marketing-automation.png` |
| `one-hub-to-rule-them-all` | `public/images/one-hub.png` |
| `seo-for-people-who-actually-hate-seo` | `public/images/seo-for-people-who-hate-seo.png` |
| `tech-debt-the-silent-killer-of-sme-growth` | `public/images/tech-debt.png` |
| `tech-trends-that-matter-for-smes` | `public/images/tech-trends.png` |
| `the-5-minute-security-checklist` | `public/images/security-checklist.png` |
| `the-sme-productivity-stack-why-less-is-more` | `public/images/sme-productivity-stack.png` |
| `the-smes-guide-to-escaping-tool-mageddon` | `public/images/tool-mageddon.png` |
| `what-is-the-cloud-and-why-should-i-care` | `public/images/the-cloud.png` |
| `when-good-enough-software-is-costing-you-money` | `public/images/good-enough-software.png` |
| `why-your-creative-website-design-is-confusing-everyone` | `public/images/creative-design.png` |
| `your-sme-is-leaking-money-on-saas-subscriptions` | `public/images/leaking_money.png` |

All twenty are currently **missing**, which is why every post falls back to the authored
patch card. `lib/articles.ts` checks the file exists on disk before using it, so you can
add them one at a time — a post with no file keeps its fallback, and mixing the two is
safe.

For a new post, point its `coverImage:` at any path under `public/` and drop the file
there.

---

## 8. Checks before a cover ships

- One ember element. Count it.
- No gradient, no glow, no shadow, no rounded corner.
- At least one block bleeds off the frame.
- Every dimension divides by 4.
- The figure survives the 13/8 crop and still reads at 290px wide.
- No type, no logo, no icon.
- It sits beside the other covers without standing out as a different style.
