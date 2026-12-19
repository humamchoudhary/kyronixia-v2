# Colour

Two colours carry the brand: **Ink**, the structure, and **Ember**, the signal.
Everything else is neutral scaffolding and status.

Values live in `tokens.json` and are the only source. The hexes below are for reading.

## The story

**Ink `#1B263B`** comes straight out of the logo file. Deep, cool, architectural —
permanence, structure, the thing that holds. It is not a corporate blue; it is close to
black with just enough blue to stay cold rather than muddy. It is the brand's default
voice and should dominate.

**Ember `#A8491A`** is the one warm colour: the thing that is switched on, running, alive.
Copper and kiln rather than tech-orange. It gives a near-black identity a pulse without
turning the brand into a gaming logo — and it is deliberately nowhere near the purple that
Odoo and most SaaS live in, or the generic blue every local IT shop uses.

Ink is what we build with. Ember is what we point at.

## Roles

| Role | Tokens | Rule |
| --- | --- | --- |
| Ground | `surface-base`, `surface-raised`, `surface-sunken` | Most of every screen. Light theme is near-white, dark theme near-black-blue. |
| Structure | `surface-ink`, `brand-graphite` | Dark bands, footers, product chrome, chart bodies. |
| Signal | `brand-ember`, `brand-ember-strong`, `brand-ember-soft` | The one action that matters. |
| Text | `ink-primary`, `ink-secondary`, `ink-muted`, `ink-inverse` | Three weights of importance, no more. |
| Lines | `border-subtle`, `border-strong` | Separation. Before shadow, always. |
| State | `status-success`, `status-warning`, `status-danger`, `status-neutral` | Meaning only. Never decoration. |

## The ratio

Roughly **70 / 20 / 10**: neutral ground, ink structure, and **no more than 10% ember**.

- One primary (ember) button per view. Everything else is a secondary (ink outline) or a
  text button.
- Ember on text is for links and the active item only — never for body copy.
- If a layout feels flat, the fix is spacing, hierarchy or a dark band. Not more ember.

## Accessibility — checked, not assumed

Every text token meets **4.5:1** against the surfaces named in its `usage`, in **both**
themes. Measured:

| Pair | Light | Dark |
| --- | --- | --- |
| `ink-primary` on `surface-base` | 17.6:1 | 17.2:1 |
| `ink-secondary` on `surface-base` | 7.7:1 | 9.8:1 |
| `ink-muted` on `surface-raised` | 4.9:1 | 6.3:1 |
| `brand-ember` on `surface-base` | 5.8:1 | 7.5:1 |
| `ink-inverse` on `brand-ember` fill | 5.8:1 | 7.5:1 |
| `ink-inverse` on `surface-ink` | 15.1:1 | 11.8:1 |
| `border-strong` on `surface-base` (3:1 target) | 3.6:1 | 3.9:1 |

**One known exception:** `border-strong` on `surface-ink` reaches only 2.7:1 in dark.
For controls sitting on a dark ink band, use `ink-inverse` at 40% opacity as the border
instead.

Further rules:

- Never colour alone for meaning. Paid / Overdue / Draft carry a word, and an icon where
  space allows.
- Status colours are told apart by **lightness as well as hue** — print any status table in
  greyscale and the rows must still be distinguishable.
- `focus-ring` is 2px with a 2px offset and is never removed. Hover is not a focus state.
- Charts: order series `brand-ember` → `brand-graphite` → `ink-secondary` →
  `brand-ember-soft` on a dark fill. Four series maximum before a different chart is needed.

## Tints and shades

Do not invent them. The palette has no 50–900 ramp on purpose — ramps are where a small
brand loses its edges. Need a lighter ember? Use `brand-ember-soft`. Need a darker surface?
Use `surface-ink`. If a build genuinely needs a step that does not exist, add it to
`tokens.json` with a usage note so it exists for everyone.

## Gradients, photography, texture

- **No gradients.** None. Especially no blue-to-purple. Flat fields only.
- Photography: real premises, real staff, real screens. Daylight, uncluttered, no stock
  handshakes and no glowing circuit boards.
- Texture is allowed as structure only: a dot grid at a spacing step, hairline rules,
  blueprint-style measure lines. Never noise, glow or mesh.
