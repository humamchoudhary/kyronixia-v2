# Image brief — Kyro

Everything on the site currently renders from **authored code**, so nothing is broken and nothing
is missing. This brief is for the places where a real photograph would beat a drawing. Generate
these, drop them at the paths below, and the code picks them up with no further changes.

Shared art direction for every image on this list — the site's world is a **European PTT
telephone exchange**, so photographs have to sit inside that panel rather than next to it:

| Role | Hex | Notes |
|---|---|---|
| Ground / shadows | `#1A1512` | bakelite near-black with a brown cast — never neutral grey-black |
| Deepest shadow | `#100D0B` | |
| Mid tone | `#2A2420` | oxidised steel |
| Highlight / paper | `#EFE7D6` | engraved ivory label |
| Metal | `#C08A2E` → `#E0B567` | brass, warm, slightly tarnished |
| Live accent | `#F0B429` | lamp amber — the ONLY bright warm light in frame |
| Cord colours | `#C0392B` `#2E7D52` `#D9A441` `#2C5F8A` | the only saturated colour allowed |

Universal rules for all of them:
- **Dark, low-key, warm.** Single warm key light from one side, deep falloff, no fill flooding.
- **No blue/cyan tech lighting.** No neon, no LED strips, no glowing screens as the light source.
- **No people's faces.** Hands are fine. No stock-photo smiling.
- **Matte, not glossy.** No lens flare, no bokeh sparkle, no glass reflections.
- **Shot flat-on or slightly above.** Documentary, not heroic three-quarter product angles.
- **Leave the top-left third quieter** — text and a `TR 0x` label sit there.
- Deliver **2400 × 1800 px** (4:3), JPEG quality ~82, sRGB.

---

## 1–4. Bespoke service plates (optional upgrade)

These four currently use authored engraved line drawings in `components/TrunkPlate.tsx`, which
are on-world and ship fine. Replace them only if you want photography. To switch one over, put
the file at the path below and swap that row's `plate:` field for `image:`/`alt:` in
`components/sections/Solutions.tsx`.

### 1. Tailored web solutions
**Path:** `public/images/solutions/web.jpg`
A dark walnut desk shot from directly above, lit by one warm amber desk lamp out of frame
upper-right. On it: a matte-black laptop, screen off and reflecting nothing; beside it a stack of
printed wireframes on cream paper (`#EFE7D6`) with pencil annotations and one red grease-pencil
circle (`#C0392B`); a brass ruler; a cold cup of coffee. Deep shadow filling the lower-left
quarter. No visible UI, no code, no screens on.

### 2. Bespoke mobile apps
**Path:** `public/images/solutions/mobile.jpg`
One hand holding a matte-black phone, shot from above against a bakelite-dark surface. The screen
is **off** — the phone is a dark rectangle catching one warm amber highlight along its top edge.
Around it on the surface: a small ivory index card with a hand-drawn app flow in pencil, and a
single green cloth cord (`#2E7D52`) running out of frame. Skin tone warm and unlit by screen glow.

### 3. Cloud solutions
**Path:** `public/images/solutions/cloud.jpg`
A rack of equipment photographed **flat-on, straight down the face**, close enough that one bay
fills the frame. Matte black and oxidised steel. Rows of small indicator lamps in amber
(`#F0B429`) and a few in green (`#2E7D52`) — warm, never blue. Braided cables in red, green and
ochre routed horizontally across the frame in neat parallel runs. No wide data-hall perspective,
no vanishing-point corridor, no blue haze.

### 4. Custom software
**Path:** `public/images/solutions/custom.jpg`
A workbench from above: an open hardback notebook with a hand-drawn system diagram — boxes and
connecting lines in ink, one node circled in blue (`#2C5F8A`). Beside it a brass-bodied pen, a
steel rule, and a small ivory label plate with blank engraving. One warm lamp from the left,
deep shadow right. Paper is cream `#EFE7D6`, never bright white.

---

## 5. Open Graph / social card — **the one genuinely worth generating**

**Path:** `public/opengraph-image.png` (replaces the existing file)
**Size:** exactly **1200 × 630 px**, PNG.

Not a photograph — a flat graphic in the site's own language:

- Ground: solid `#1A1512` with a very fine 4px dot grain, barely visible.
- Lower half: six brass jack rings (ring `#C08A2E` fading to `#8A5F17` at the bottom, dark
  `#100D0B` centres, ~90px across) evenly spaced across the width.
- From each jack, a thick cloth cord arcs down and inward into a single point: cords in
  `#C0392B`, `#2E7D52`, `#D9A441`, `#2C5F8A`, `#C0392B`, `#2E7D52`, each ~18px wide with a
  darker casing behind it.
- Where they converge, a cream ivory plate (`#EFE7D6`) about 420 × 150 px, with `kyro.` in heavy
  black lowercase, and beneath it in small wide-tracked dark caps: `OS — OPERATING SYSTEM`.
- A soft amber glow (`#F0B429` at ~25% opacity, large radius) behind the plate only.
- Top-left: `kyro.` in cream, and under it in heavy cream type,
  **"Every line in your business, patched to one panel."** — with "to one panel." in `#F0B429`.
- Nothing else. No logos, no badges, no URL.

---

## 6. Article covers — **not needed**

All 20 posts in `articles/` reference cover images that were never added to `public/images/`.
Rather than ask you to generate twenty photographs, each article now renders an authored **patch
card** (`components/PatchCard.tsx`): a bakelite plate with a 4×2 brass jack grid and two cords
routed by a hash of the article slug, so every post gets a distinct, stable, on-world cover and
none of them can 404.

If you ever do want a real image on a specific post, just add the file and point that post's
`coverImage:` frontmatter at it — `lib/articles.ts` checks the file exists on disk and only uses
it if it does, otherwise it falls back to the patch card. Mixing the two is safe.
