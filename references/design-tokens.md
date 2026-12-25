# Design Tokens

Practical baseline tokens for web UI when the project has no design system yet. Adapt colors and fonts to the product rather than shipping defaults verbatim.

## Contrast & hit targets

| Rule | Minimum | Notes |
| --- | --- | --- |
| Body text contrast | 4.5:1 | WCAG AA; apply to buttons, links, inputs, and muted text |
| Large text (≥ 24 px or ≥ 18.5 px bold) | 3:1 | Prefer 4.5:1 where practical |
| UI boundaries & focus rings | 3:1 | Visible `:focus-visible` ring, never bare `outline: none` |
| Touch hit targets | 44 × 44 px | Pad the click area, not necessarily the visual icon |

## Spacing scale (4 px base)

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px`

- Tight coupling (icon + label): `4–8 px`
- Inside cards/panels: `16–24 px`
- Between sections: `64–96 px` (desktop), `48–64 px` (mobile)

## Fluid type scale

| Role | Size | Line-height | Tracking |
| --- | --- | --- | --- |
| Hero display (`h1`) | `clamp(2.25rem, 5vw, 4rem)` | `1.05–1.12` | `-0.025em` |
| Section heading (`h2`) | `clamp(1.6rem, 3vw, 2.5rem)` | `1.15–1.2` | `-0.02em` |
| Body copy | `1rem` (`16 px`) min | `1.5–1.65` | `0` |
| Small / caption | `0.875rem` (`14 px`) | `1.4` | `0` |

Keep prose line width at `55–70 ch` (`max-width: 65ch`). Use `font-variant-numeric: tabular-nums` for prices, metrics, and counters.

## Breakpoints

- Mobile: `< 640 px` (single column, stacked CTAs/footer)
- Tablet: `640–1023 px` (2-column grids)
- Desktop: `≥ 1024 px` (`max-width: 1200–1280 px` container, side-padding `24–32 px`)
