# Instructions for AI authors (Claude, Codex, …)

You write documentation in this repo. A WordPress site (Blueky Docs) syncs with it in both directions, so follow the format exactly.

Ready-made agent setup in `.agent/`: always-on rules (`rules/docs-repo.md`), the skills `blueky` (brief), `blueky-write-docs` (write, translate, SEO) and `blueky-audit-docs` (product vs docs) and workflows `/brief`, `/add-page`, `/rename-page`, `/validate`, `/audit-docs`. `CLAUDE.md` points here for Claude Code.

## Rules

- One page = one file `src/<lang>/<page>.md`. File name `a-z0-9-` only, no folders. The same name in `src/vi/` and `src/en/` makes the two files translations of one page.
- Every file starts with frontmatter with at least `title`. Add `description` (one sentence, also used for SEO) and `icon` when useful. The page title is the H1: start the body at `##`.
- New page → also add it to `docs.config.json` (inside the right set; nest children with `{ "page": "key", "pages": [...] }`). A page missing from the tree lands at the top level without a set. **A page that has children is a group**: it only groups them. Keep its body empty (frontmatter only), never link to it, never put content in it. Real overview content goes in a normal first child page.
- Images go in `assets/`, referenced as `![Alt text](/assets/file-name.png)`. Always write alt text. Keep files under 10 MB. An image already imported by the site is not re-imported when only the bytes change under the same name unless the repo file differs: prefer a new file name for a new picture.
- Write in the language of the folder. Keep terms and product names identical across languages. If you add a page in one language, say whether the other language is still missing.
- Do not change `docs.config.json` keys you were not asked to change (`languages`, `default`, `conflict`, set `slug` and `title`).
- Run `node scripts/validate.mjs` before you commit. Commit messages: `docs: <what changed>`.
- The site may push commits too (`docs: sync from WordPress`): pull before you start.

## Syntax

The **complete reference with an example for every block** is `.agent/skills/blueky-write-docs/references/markdown-syntax.md`: read it before writing. Summary (the site turns these into blocks and back):

| You write | You get |
|---|---|
| `**bold**`, `_italic_`, `` `code` ``, `[text](url)` | inline formatting |
| `## Heading` (to `######`), lists (nested by 2 spaces), `> quote`, `---` | core blocks |
| a fenced code block with a language (` ```js `) | code block with language label |
| a pipe table with a `\| --- \| :---: \|` separator row | table (`:---` left, `:---:` center, `---:` right) |
| `text.[^1]` + a line `[^1]: note` | footnote |
| `::: note` / `tip` / `caution` / `danger` + optional title … `:::` | callout |
| `::: steps` with `@step Name` sections … `:::` | numbered steps |
| `::: tabs` with `@tab Label` sections … `:::` | tabs |
| `::: cards 2` with `- [Title](page-key) {icon} — text` … `:::` | card grid; `[](page-key)` takes the page's own title |
| `::: details Question` … answer … `:::` | accordion |
| `::: video <link> [Title]` … `:::` | YouTube, Vimeo, mp4 … player |
| `::: banner tip` one line `:::` | one-line banner |
| a fenced block tagged `tree` | file tree |

Links between pages: `[text](page-key)` (the file name without `.md`).

Example:

```markdown
---
title: Install on Windows
description: Download and run the installer.
icon: download
---

## Before you start

::: tip Requirements
Windows 10 or later, 4 GB RAM.
:::

::: steps
@step Download
Get the installer from the [downloads page](downloads).

@step Run it
Double-click the file and follow the prompts.
:::
```
