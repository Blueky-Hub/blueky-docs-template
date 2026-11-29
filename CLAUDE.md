# Docs repo

Read [AGENTS.md](AGENTS.md): format, syntax and rules for every page in this repo. Scope, readers and terms are in [brief.md](brief.md).

Skills (same content for every agent, in `.agent/skills/`; Claude Code loads them from `.claude/skills/`):
- `blueky`: build `brief.md` step by step (product, features, sections, scope, terms, product sources).
- `blueky-write-docs`: write, update, translate, restructure pages with the right blocks and SEO / thin-content checks.
- `blueky-audit-docs`: compare the product with the docs and report what is out of date (read-only).

Workflows: `.agent/workflows/` (`brief`, `add-page`, `rename-page`, `validate`, `audit-docs`). Always-on rules: `.agent/rules/docs-repo.md`.
