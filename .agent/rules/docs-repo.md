---
trigger: always_on
description: Rules for writing and editing pages in this docs repo (synced with a WordPress site).
---

# Docs repo rules

This repo is synced two ways with a WordPress site (Blueky Docs). Full syntax and an example for every block: `.agent/skills/blueky-write-docs/references/markdown-syntax.md` (rules and summary: `AGENTS.md`). The short version:

- `brief.md` limits scope and terms: do not document what it puts out of scope. No brief yet: use the `blueky` skill. For pages use `blueky-write-docs`; to compare with the product use `blueky-audit-docs`.
- One page = one file: `src/<lang>/<page>.md`. File name `a-z0-9-` only, no folders. The same file name in `src/vi/` and `src/en/` = the two translations of one page.
- Frontmatter first, with `title` (required) and a one-sentence `description`. The title is the H1: start the body at `##`.
- Every page must be listed in `docs.config.json` (`sets[].pages`, nested for children). Keys there are file names without `.md`. A page with children is a **group**: frontmatter only, empty body, never linked (link its children). Overview content goes in a normal first child.
- Images go in `assets/`, referenced as `![Alt text](/assets/name.png)`. Always write alt text. Under 10 MB.
- Link to another page with `[text](page-key)`, never with a site URL.
- Write each file in its folder's language. Say which translation is missing when you add a page in only one language.
- Do not change `languages`, `default`, `conflict` or set `slug`/`title` in `docs.config.json` unless asked.
- Never delete a page or image unless the user names it. Renaming = `git mv` in every language folder plus the key in `docs.config.json`, in one commit.
- `git pull` before you start (the site also commits, "docs: sync from WordPress"). Run `node scripts/validate.mjs` before every commit. Commit message: `docs: <what changed>`.
- Commit when the work is done; push only when the user asks.
