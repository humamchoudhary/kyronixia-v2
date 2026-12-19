# Layout, elevation and motion

## The 4px grid

`space-1` (4px) is the base unit; every size, gap, inset and offset in the system is a
multiple of it, taken from a token. Nothing is eyeballed, and no value is typed directly
into a build.

Common rhythm:

| Situation | Token |
| --- | --- |
| Icon to label | `space-1` / `space-2` |
| Inside an input or chip | `space-3` |
| Card padding, related items | `space-4` |
| Between cards | `space-6` |
| Between content groups | `space-8` |
| Above a heading that opens a block | `space-12` |
| Section padding (desktop) | `space-16` |
| Marketing section rhythm | `space-24` |

## Grid and page

- **Desktop:** 12 columns, 24px gutters, max content width **1200px**, text columns capped
  at **640px**.
- **Tablet:** 8 columns, 24px gutters.
- **Mobile:** 4 columns, 16px gutters, 16px page margin.
- Breakpoints: 640 / 1024 / 1280.
- Content is **left-aligned**. Centred text only for a single hero line or a short empty
  state — never a centred paragraph.

Alignment is the main visual tool in this brand. If two things could share an edge, they
share it.

## Corners

Small radii read as engineered; large radii read as friendly consumer app. The system
stays small: `radius-sm` (4px) for buttons and inputs, `radius-md` (8px) for cards,
`radius-none` for bands and table cells. `radius-lg` (14px) is the ceiling and is for
hero imagery only. `radius-full` is for avatars and the dot device — never a pill button.

## Separation: lines before shadows

1. First try a **1px `border-subtle` hairline**.
2. Then try **a change of surface** (`surface-raised` on `surface-base`).
3. Only then `shadow-raised`, and only for something that genuinely overlaps content.
4. `shadow-overlay` is reserved for menus, popovers and modals.

Three elevation levels exist and that is all. Cards do not float by default.

## Controls

- **Primary button:** `brand-ember` fill, `ink-inverse` text, `radius-sm`, `space-3`
  vertical / `space-4` horizontal padding, `ui-button` type. One per view.
- **Secondary:** transparent fill, 1px `border-strong`, `ink-primary` text.
- **Tertiary / text:** `brand-ember` text, no border.
- **Destructive:** `status-danger` text with a border; a filled danger button only in a
  confirmation dialog.
- Minimum touch target **44 × 44px** — this matters on a POS screen used with wet hands.
- Inputs: 1px `border-strong`, `radius-sm`, 44px minimum height, label above (never
  placeholder-as-label), error text below in `status-danger` with the reason and the fix.

## Iconography

Line icons, **1.5px stroke**, 24px grid, square-cut ends, no rounded caps, no filled
duotone. Geometric, matching the mark's flat terminals. Use one library consistently —
Lucide is the working default until this is settled in `decisions.md`.

Icons are `ink-secondary` by default, `brand-ember` only when marking the active item.
An icon never carries meaning alone: it is always labelled or has an accessible name.

## Motion

Motion in this brand is **mechanical, not playful**. Things move because something
happened, and they move the shortest sensible distance.

| Purpose | Duration | Easing |
| --- | --- | --- |
| Hover, focus, colour change | 120ms | `ease-out` |
| Panel, dropdown, tooltip | 180ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Page or route transition | 240ms | `cubic-bezier(0.2, 0, 0, 1)` |

- Nothing over 300ms. Nothing bounces, springs or overshoots.
- Movement is 8px or less; prefer opacity and a short translate.
- Nothing loops forever except a genuine progress indicator.
- No parallax, no scroll-jacking, no animated gradients.

**Reduced motion is mandatory.** Under
`@media (prefers-reduced-motion: reduce)` all transitions and animations end immediately
and elements render in their final position. Script-driven motion must check
`matchMedia('(prefers-reduced-motion: reduce)')`, start nothing when it matches, and
listen for its `change` event.

## Dark theme

Dark is not an inverted light theme:

- Surfaces lift with lightness (`surface-base` → `surface-raised`), not with shadow.
- `brand-ember` lightens to `#F08A4B` so it stays legible on a dark ground.
- Borders become lighter, not darker.
- Never pure black and never pure white text — `#0D121B` and `#F2F5F9`.

Build and review every screen in both themes before it ships.
