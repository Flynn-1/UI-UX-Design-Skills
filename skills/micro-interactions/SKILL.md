---
name: micro-interactions
description: Implements and reviews 41 signature UI micro-interactions — dark mode wipe, odometer, text decode, drag lift, avatar fan-out, toast stack, swipe actions, checkmark draw, carousel depth, delete collapse, toggle squash, hold to confirm, magnetic button, pill glide, button-to-progress, origin-aware menu/popover, search expand, velocity tilt, liquid heart, filter reflow, spotlight border, bottom sheet spring, floating label, sticky header shrink, accordion glide, badge pop, scroll stagger, OTP auto-advance, underline sweep, pulse to confirm, expand same element, icon crossfade blur, rubberband edge, mask reveal, stage focus, row stagger, masked scroll edges, tactile buttons, live cursor, and freeze peer. Use when adding or polishing interactive UI details.
license: MIT
metadata:
  author: Flynn-1
  version: "1.1.0"
---

# Micro-Interactions

Load `../../references/micro-interactions.md` (relative to the real `UI-UX-Design-Skills` dir) for exact implementation specs and guardrails for all 41 patterns.

- Animate compositor properties (`transform`, `opacity`, `clip-path`) whenever possible.
- Wrap hover-only effects (magnetic button, spotlight border, avatar fan-out) in `@media (hover: hover) and (pointer: fine)`.
- Always honor `prefers-reduced-motion: reduce` and keep keyboard/screen-reader fallbacks intact.
