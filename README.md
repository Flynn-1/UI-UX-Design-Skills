# UI/UX Design Skills

Modular, `agentskills.io`-compliant skills (`v1.6.0`) for designing, building, and reviewing **websites, hero sections, footers, frontend UI, components, depth/3D effects, and 60 fps web animations** — without generic AI templates.

Works with Claude Code, Codex, Antigravity, Cursor, GitHub Copilot, Cline, Roo Code, Kilo Code, OpenCode, Gemini CLI, and any `SKILL.md`-compatible agent.

## Included skills

| Skill | Focus |
| --- | --- |
| [`ui-ux-design-skills`](SKILL.md) | Umbrella router + shared UI/UX, accessibility, and QA rules |
| [`design-direction`](skills/design-direction/SKILL.md) | Senior designer workflow: web research, 2–3 distinct options, anti-slop concepts |
| [`hero-section`](skills/hero-section/SKILL.md) | Above-the-fold layout, headline hierarchy, CTAs, LCP media, mobile stack |
| [`footer-design`](skills/footer-design/SKILL.md) | Semantic footer landmark, link columns, newsletter/CTA, legal bar, contrast |
| [`ui-components`](skills/ui-components/SKILL.md) | Buttons, cards, forms, autofocus, modals/dialogs, popovers, drawers, toasts |
| [`navigation-layout`](skills/navigation-layout/SKILL.md) | Navbar, sidebar, bottom bar, placement grids, z-index, screen optimizer |
| [`visual-effects-3d`](skills/visual-effects-3d/SKILL.md) | Depth, shadows, blur, glow, texture, blend modes, graphics & 3D/WebGL budgets |
| [`web-animation`](skills/web-animation/SKILL.md) | Composite-only 60 fps motion, scroll reveals, popups, View Transitions, cursor effects |
| [`micro-interactions`](skills/micro-interactions/SKILL.md) | 41 signature micro-interactions (dark mode wipe, odometer, drag, pulse confirm, tactile, live cursor, etc.) |
| [`perceived-perf`](skills/perceived-perf/SKILL.md) | 11 instant-feel patterns (skeleton handoff, prefetch, optimistic UI, no white flash, retry) |
| [`ux-clarity`](skills/ux-clarity/SKILL.md) | 11 usability/conversion rules (1 CTA, upfront price, validation, forgiving search, urgency in words) |
| [`showcase-heroes`](skills/showcase-heroes/SKILL.md) | 19 flagship hero concepts (exploded view, before/after, orbit ring, pixel melt, day dial, ghost trail, etc.) |
| [`frontend-ui`](skills/frontend-ui/SKILL.md) | Layout grids, fluid type, tokens, states, dark mode, anti-slop checks |

## Shared references

- [`references/design-concepts.md`](references/design-concepts.md) — visual archetypes, low-token open-web research guide, anti-AI-slop gate, option format.
- [`references/design-tokens.md`](references/design-tokens.md) — contrast floors, hit targets, 4 px spacing, fluid type, breakpoints, UX laws (Fitts, Hick, Doherty), and optical craft (tabular nums, slashed zeros, concentric radius, same-hue ramps, eased gradients, fewer alignment lines, tinted shadows, no thin small text, hanging quotes, reuse existing design system).
- [`references/components-spec.md`](references/components-spec.md) — buttons (one line, keep focus ring), cards, forms, autofocus, modals/dialogs, popovers, toasts, tooltips.
- [`references/navigation-spec.md`](references/navigation-spec.md) — navbar, sidebar, bottom bar, z-index layers, safe areas, container queries, zero sideways scroll, `100svh` full-screen heroes.
- [`references/visual-depth-3d.md`](references/visual-depth-3d.md) — light/dark elevation, blur/glow caps, grain/blend isolation, CSS 3D & WebGL/Three.js budgets.
- [`references/motion-principles.md`](references/motion-principles.md) — GPU-safe properties, easing/duration table (`≤ 250 ms` dropdowns, shorter exits, popovers from `0.95`, no everyday bounce), 24+ fps floor, group-fade overlaps, `prefers-reduced-motion`.
- [`references/scroll-page-motion.md`](references/scroll-page-motion.md) — scroll-driven animations, View Transitions, popup motion, mouse/cursor interactions, CWV (LCP/INP/CLS), meta tags + preview image (`og:image`, `twitter:card`).
- [`references/micro-interactions.md`](references/micro-interactions.md) — 41 micro-interaction specs and reduced-motion guardrails.
- [`references/perceived-perf.md`](references/perceived-perf.md) — 11 perceived-performance and reliability patterns.
- [`references/ux-clarity.md`](references/ux-clarity.md) — 11 clarity and conversion rules (including urgency in words).
- [`references/showcase-heroes.md`](references/showcase-heroes.md) — 19 showcase hero concepts with DPR and fallback budgets.

## Structure

```text
UI-UX-Design-Skills/
├── SKILL.md                  # Umbrella router (ui-ux-design-skills v1.6.0)
├── skills/                   # 12 standalone agentskills.io subskills
├── references/               # 11 on-demand spec & pattern catalogs
├── scripts/                  # check-refs.mjs & contrast.mjs (+ unit tests)
└── evals/                    # 12 evaluation prompts (one per subskill)
```

## Install

```bash
git clone https://github.com/Flynn-1/UI-UX-Design-Skills.git

# Umbrella skill (loads references/subskills on demand)
mkdir -p ~/.agents/skills
cp -R UI-UX-Design-Skills ~/.agents/skills/ui-ux-design-skills

# Optional: expose individual subskills directly via symlink (keeps ../../ paths valid)
# Tip: link only the subskills you use if you want minimal per-turn description overhead.
ln -s "$PWD"/UI-UX-Design-Skills/skills/* ~/.agents/skills/
```

For Claude Code, Antigravity, or Copilot, use `~/.claude/skills/`, `~/.gemini/config/skills/`, or `~/.copilot/skills/`.

## Verify locally

```bash
node --test scripts/*.test.mjs
node scripts/check-refs.mjs
node scripts/contrast.mjs --fg "#111827" --bg "#ffffff"
```

## Tools & evals

- `scripts/contrast.mjs` — zero-dependency WCAG contrast checker for any hex color pair.
- `scripts/check-refs.mjs` — validates paths, `agentskills.io` frontmatter, and `evals/cases.json`.
- `evals/cases.json` — 12 evaluation prompts (one per subskill).

## Developer

Built by [Flynn-1](https://github.com/Flynn-1).

## License

MIT — see [LICENSE](LICENSE).
