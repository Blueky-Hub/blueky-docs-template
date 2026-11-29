---
name: write-docs
description: Write, edit, translate, rename or remove pages in this docs repo so they sync cleanly with the WordPress site. Use when asked to write documentation, add or update a page, translate a page, restructure the docs tree, or fix docs content. Triggers - "write docs", "add a page", "update the docs", "translate", "viết tài liệu", "thêm bài", "sửa bài docs", "dịch bài".
---

# Write docs

Read `AGENTS.md` for the rules and **`references/markdown-syntax.md` (next to this file) for the complete syntax**: frontmatter, callouts, banner, steps, tabs, cards, accordion, status card, video, playlist, album, tree, prompt, tables, footnotes, inline badges and the icon names. Every example in it has been checked to convert into the right blocks. This skill is the working procedure.

## Before you write
1. `git pull`. The site may have pushed edits from marketing ("docs: sync from WordPress").
2. Read `docs.config.json` to see the sets and where the new page belongs. Look at 2 or 3 neighbouring pages in the same set and copy their tone, heading depth and length.
3. Decide the page key (file name): short, lowercase, `a-z0-9-`, the same in every language.

## Add a page
1. Create `src/<lang>/<key>.md`:
   ```markdown
   ---
   title: Page title
   description: One sentence that says what the reader gets (also used for SEO).
   icon: book
   ---

   ## First section
   ```
2. Add the key to the right place in `docs.config.json` (inside the set's `pages`; to make it a child, use `{ "page": "parent", "pages": ["child"] }`).
3. Put images in `assets/` and reference them as `![Alt text](/assets/name.png)`.
4. Link other pages as `[text](other-key)` (optionally `#section`).
5. Write the other language too, or tell the user which language is still missing.

## Edit a page
Change only what was asked. Keep the frontmatter keys you do not understand (`seo_title`, `related`, …): the site stores them and writes them back.

## Translate
Create the file with the same name in the other language folder. Keep `title`, `description` and headings translated, keep code, commands, file names and product names unchanged, keep the same page key and links.

## Rename or move
- Rename: `git mv` the file in every language folder, change the key in `docs.config.json`, update `[text](old-key)` links. One commit. The site recognises a rename and keeps the page (ID, translations).
- Move in the tree: edit `docs.config.json` only.

## Remove
Only when the user names the page. Delete the file in every language folder and its key in `docs.config.json`. The site moves the page to its trash or asks, depending on its settings.

## Finish
1. `node scripts/validate.mjs` must print `✓`. Fix every error; read the warnings.
2. `git add -A` and commit `docs: <what changed>`. Do not push unless the user asks.
3. Tell the user: pages added or changed, anything missing in the other language, and any warning left.

## Do not
- Do not write a `# H1` in the body, edit another site's brand or URLs into a page, or put secrets in any file.
- Do not touch `docs.config.json` keys `languages`, `default`, `conflict` or a set's `slug`/`title` unless asked.
- Do not delete the draft pages the site creates in WordPress ("site version …"): they are not in this repo.
