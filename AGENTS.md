# AGENTS.md

Operating rules for `UI-UX-Design-Skills`.

- Follow the `agentskills.io` frontmatter spec in every `SKILL.md`: allowed top-level keys only (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`). Put `version` and `author` under `metadata:`.
- Keep each skill concise and actionable; move deep value tables to `references/`.
- Only add code comments for non-obvious intent, constraints, or behavior changes.
- Run checks before finishing:

```bash
node --test scripts/*.test.mjs
node scripts/check-refs.mjs
```
