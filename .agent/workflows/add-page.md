---
description: Add a new docs page in every language and register it in docs.config.json
---

1. Run `git pull`.
2. Ask (or infer from the request) the page title, the set it belongs to, whether it is a child of another page, and the languages to write.
3. Choose the page key: lowercase `a-z0-9-`, short, identical in every language.
4. Create `src/<lang>/<key>.md` for each language with frontmatter (`title`, `description`, optional `icon`) and a body that starts at `##`. Follow `AGENTS.md` for syntax.
5. Add the key to `docs.config.json` in the right set (nested object for children).
6. Add images to `assets/` and reference them as `![Alt](/assets/name.png)`.
7. Run `node scripts/validate.mjs` and fix every error.
8. Commit `docs: add <key>`. Do not push unless asked.
9. Report which languages were written and which are still missing.
