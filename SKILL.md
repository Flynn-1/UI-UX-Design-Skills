---
name: ui-ux-design-skills
description: Designs, builds, and reviews modern web UI/UX — hero sections, footers, frontend layouts, typography, spacing, color contrast, and smooth GPU-safe animations. Use when designing or auditing websites, landing pages, hero sections, footers, frontend components, responsive layouts, or web motion.
license: MIT
compatibility: Works with any Agent Skills loader; Node.js 18+ optional for scripts/.
metadata:
  author: Flynn-1
  version: "1.0.0"
---

# UI/UX Design Skills

Umbrella router for building distinctive, accessible, fast websites and frontend interfaces — zero generic AI templates.

## Route by task (load only what you need)

| Task | Load |
| --- | --- |
| Hero section (headline, CTA, media, above-the-fold) | `skills/hero-section/SKILL.md` |
| Footer (columns, links, newsletter, legal, mobile stack) | `skills/footer-design/SKILL.md` |
| Animations, transitions, hover/scroll motion | `skills/web-animation/SKILL.md` + `references/motion-principles.md` |
| Full frontend layout, cards, nav, responsive UI | `skills/frontend-ui/SKILL.md` + `references/design-tokens.md` |

## Shared non-negotiables

1. **Product-specific direction first.** Pick palette, type, and layout from the subject — avoid default purple gradients, glowing blobs, and identical 3-card grids.
2. **Hierarchy & whitespace.** One clear focal point per section; generous vertical rhythm; predictable alignment.
3. **Accessible by default.** Text contrast ≥ 4.5:1 (≥ 3:1 large text), keyboard focus rings (`:focus-visible`), semantic HTML landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`), hit targets ≥ 44×44 px on touch.
4. **Responsive down to 320 px.** No horizontal overflow, fluid type (`clamp()`), clean mobile stacking.
5. **Motion with restraint.** Animate `transform` and `opacity` only; honor `prefers-reduced-motion: reduce`; zero jank or decorative bounce on high-frequency UI.
6. **Minimal code comments.** Comment non-obvious intent/constraints only — skip filler narration.

## Verification before finishing

- Contrast meets 4.5:1 in all color modes; focus rings visible via Tab.
- Layout checked at mobile (~375 px), tablet (~768 px), and desktop (~1280+ px).
- No console errors, broken links, or layout shift (CLS) from unsized media.
- Report anything not visually rendered in a browser as **Unverified**.
