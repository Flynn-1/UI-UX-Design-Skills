# Motion Principles

Rules for smooth, intentional web animations that stay inside a 60 fps frame budget.

## Composite-only properties

Animate **only** properties the browser compositor handles without layout/paint thrash:
- `transform` (`translate`, `scale`, `rotate`)
- `opacity`
- `clip-path` (sparingly, small areas)

**Avoid animating:** `width`, `height`, `top`, `left`, `margin`, `padding`, `filter`, `backdrop-filter`, `box-shadow`.

## Durations & easing

| Interaction | Duration | Curve |
| --- | --- | --- |
| Hover / press feedback | `120–180 ms` | `cubic-bezier(0.2, 0, 0, 1)` |
| Popover / dropdown / tooltip | `160–220 ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Modal / drawer / sheet | `240–320 ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Hero entrance / reveal | `400–600 ms` | `cubic-bezier(0.16, 1, 0.3, 1)` (stagger `40–80 ms`, ≤ 4 elements) |
| Exit transition | ~75% of enter | slightly faster, no bounce |

## Reduced motion (mandatory)

Always gate non-essential motion:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Restraint & anti-patterns

- No permanent `will-change` on dozens of elements.
- No bouncing/pulsing CTA buttons or distracting idle loops.
- Keep animations interruptible; avoid locking scroll or delaying first paint behind intros.
