---
name: micro-interactions
description: Implements and reviews 29 signature UI micro-interactions — dark mode wipe, number odometer, text decode, drag lift, avatar fan-out, toast stack, swipe actions, checkmark draw, carousel depth, delete collapse, toggle squash, hold to confirm, magnetic button, pill glide, button-to-progress, origin-aware menu, search expand, velocity tilt, liquid heart, filter reflow, spotlight border, bottom sheet spring, floating label, sticky header shrink, accordion glide, badge pop, scroll stagger, OTP auto-advance, and underline sweep. Use when adding or polishing interactive UI details.
license: MIT
metadata:
  author: Flynn-1
  version: "1.0.0"
---

# Micro-Interactions

Load `../../references/micro-interactions.md` (relative to the real `UI-UX-Design-Skills` dir) for exact implementation specs and guardrails for all 29 patterns.

- Animate compositor properties (`transform`, `opacity`, `clip-path`) whenever possible.
- Wrap hover-only effects (magnetic button, spotlight border, avatar fan-out) in `@media (hover: hover) and (pointer: fine)`.
- Always honor `prefers-reduced-motion: reduce` and keep keyboard/screen-reader fallbacks intact.
