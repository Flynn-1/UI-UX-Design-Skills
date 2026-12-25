# UI/UX Design Skills

Modular, `agentskills.io`-compliant skills for designing, building, and reviewing **websites, hero sections, footers, frontend UI, and 60 fps web animations** — without generic AI templates.

Works with Claude Code, Codex, Antigravity, Cursor, GitHub Copilot, Cline, Roo Code, Kilo Code, OpenCode, Gemini CLI, and any `SKILL.md`-compatible agent.

## Included skills

| Skill | Focus |
| --- | --- |
| [`ui-ux-design-skills`](SKILL.md) | Umbrella router + shared UI/UX, accessibility, and QA rules |
| [`hero-section`](skills/hero-section/SKILL.md) | Above-the-fold layout, headline hierarchy, CTAs, LCP media, mobile stack |
| [`footer-design`](skills/footer-design/SKILL.md) | Semantic footer landmark, link columns, newsletter/CTA, legal bar, contrast |
| [`web-animation`](skills/web-animation/SKILL.md) | Composite-only 60 fps motion, curves, durations, reduced-motion fallbacks |
| [`frontend-ui`](skills/frontend-ui/SKILL.md) | Layout grids, fluid type, tokens, states, dark mode, anti-slop checks |

## Shared references

- [`references/design-tokens.md`](references/design-tokens.md) — contrast floors, hit targets, 4 px spacing scale, fluid type scale, breakpoints.
- [`references/motion-principles.md`](references/motion-principles.md) — GPU-safe properties, easing/duration table, `prefers-reduced-motion` baseline.

## Install

```bash
git clone https://github.com/Flynn-1/UI-UX-Design-Skills.git

# Umbrella skill (loads references/subskills on demand)
mkdir -p ~/.agents/skills
cp -R UI-UX-Design-Skills ~/.agents/skills/ui-ux-design-skills

# Optional: expose individual subskills directly via symlink (keeps ../../ paths valid)
ln -s "$PWD"/UI-UX-Design-Skills/skills/* ~/.agents/skills/
```

For Claude Code, Antigravity, or Copilot, use `~/.claude/skills/`, `~/.gemini/config/skills/`, or `~/.copilot/skills/`.

## Verify locally

```bash
node --test scripts/*.test.mjs
node scripts/check-refs.mjs
```

## Developer

Built by [Flynn-1](https://github.com/Flynn-1).

## License

MIT — see [LICENSE](LICENSE).
