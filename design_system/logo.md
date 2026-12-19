# Logo

The master file is in this system: `assets/logo/` → `Copy of kyro..png`.
Always use that file or a vector redraw of it. Never re-typeset the mark by hand.

## What the mark is

A wordmark: **`kyro.`** set in **NULL**, lowercase, with a separate full stop. Ink colour
is `brand-ink` **#1B263B**, taken from the file itself.

The letterforms are very heavy, geometric and flat-terminalled — mass, not decoration.
That weight is the whole point of the mark, and the reason NULL appears nowhere else:
see `typography.md`.

## The full stop is the idea

The dot is not punctuation left over from a styling trend. Read it as **finished** — a
system that is complete and stays complete. It is the one piece of brand equity we build
on, and it earns the name a meaning a shop owner can hold onto.

So the dot may be lifted out of the mark and used on its own as a device:

- A solid circle (`radius-full`) in `brand-ember` or `brand-ink`.
- As the bullet in lists, the period ending a hero headline, the avatar on social, the
  cursor-dot on the site, the end of a loading sequence.
- Diameter equals the dot's own proportion in the mark — about **0.22×** the cap height of
  the surrounding text. Never stretched to an ellipse.

One dot per layout. The device loses everything if it is scattered.

## Clear space

Minimum clear space on every side = **the height of the `o`** in the mark (≈ 0.55× the
mark's full height). Nothing enters it: no text, no edge, no image, no other logo.

For a comfortable lockup, use `space-6` (24px) or more at normal sizes.

## Minimum size

| Use | Minimum |
| --- | --- |
| Screen | 88px wide |
| Print | 24mm wide |
| Favicon / avatar / app icon | Use the dot device or a single `k`, never the full wordmark |

Below 88px the dot closes up and the mark reads as a blob.

## Colour versions

| Version | When |
| --- | --- |
| **Ink** `#1B263B` on light | Default. Website, documents, invoices, proposals. |
| **White** on `surface-ink` or a dark photo | Dark sections, dark theme, signage at night. |
| **One-colour black** | Fax-grade print, stamps, embroidery where ink is unavailable. |
| **Ember dot, ink wordmark** | Allowed once per layout, for emphasis — not the default. |

The wordmark is **never** fully ember, never on a gradient, never two-tone across letters.

## Lockups

**Stacked** (default for narrow spaces):
```
kyro.
BUSINESS SYSTEMS FOR SMALL TEAMS
```
Descriptor in `ui-overline` (11px, 0.08em tracking, uppercase), `ink-secondary`,
one `space-2` below the mark, left edges aligned.

**Horizontal** (headers, email signatures): mark, then a 1px `border-subtle` vertical rule
with `space-4` either side, then the descriptor in `ui-label`.

**With the legal name** (contracts, invoices, footers): the mark, and `Kyronixia Ltd` /
registered details set separately in `caption`, never inside the lockup.

## Misuse — never do these

1. Re-set the mark in another typeface, or in NULL with different tracking.
2. Remove the full stop, or add a capital `K`.
3. Stretch, squash, rotate, skew or arc it.
4. Add a shadow, glow, bevel, outline or gradient.
5. Place it on a busy photo without a solid plate or a dark scrim.
6. Recolour it to anything outside the four versions above.
7. Put it inside a box, badge or circle as a lock-up crutch.
8. Pair it with a second logo inside the clear space.
9. Use the ink version on a dark background, or white on light — contrast below 4.5:1.
10. Rebuild it from a screenshot. Always the master file.

## Co-branding

Partner logos sit to the right of ours, separated by a 1px `border-subtle` rule with clear
space either side, scaled to equal **optical** height — match the x-height, not the
bounding box. Our mark always comes first on our own materials.
