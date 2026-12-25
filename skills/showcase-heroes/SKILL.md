---
name: showcase-heroes
description: Designs and implements 19 signature high-impact hero concepts — exploded view, before/after hero, liquid distortion, particle portrait, magnetic type, spotlight reveal, gravity headline, split-flap headline, dither explosion, orbit ring, pixel melt, blow away, pulse zoom, day dial, predict keys, word punch, neon trace, time slice, and ghost trail — with strict DPR, fallback, and accessibility budgets. Use when crafting a memorable flagship hero centerpiece.
license: MIT
metadata:
  author: Flynn-1
  version: "1.1.0"
---

# Showcase Heroes

Load `../../references/showcase-heroes.md` (relative to the real `UI-UX-Design-Skills` dir) for exact specs, stacks, and budgets across all 19 hero concepts.

- Run **at most 1** signature effect per page; keep real HTML `<h1>` text legible (`≥ 4.5:1`).
- Cap canvas/WebGL DPR at `2`, pause off-screen (`IntersectionObserver`), lazy-load heavy bundles.
- Always ship a crisp static fallback for reduced motion, mobile, or WebGL failure.
