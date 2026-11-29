---
name: blueky-write-docs
description: Full procedure to write docs in this repo - read the brief and structure, create a new page, update, translate to another language, restructure, rename or remove pages, use the right Markdown blocks, and pass the SEO (title, description) and thin-content checks. Use when asked to write documentation, add or update a page, translate a page, or fix docs content. Triggers - "write docs", "add a page", "update the docs", "translate", "SEO docs", "viết tài liệu", "thêm bài", "sửa bài docs", "dịch bài".
---

# Write docs

Files you work with:
- `brief.md`: scope, readers, terms, product sources. **Binding.**
- `docs.config.json`: languages, sets and the page tree. Where a page lives.
- `references/markdown-syntax.md` (next to this file): the complete block syntax, every example verified. Read it before writing.
- `references/page-types.md`: outline for each kind of page.
- `references/seo-and-quality.md`: title, description, headings, links, thin-content limits.
- `AGENTS.md`: repo rules.

## 1. Before you write
1. `git pull` (the site may have pushed marketing edits: "docs: sync from WordPress").
2. Read `brief.md`. If it is missing or still says `Status: empty`, stop and run the `blueky` skill first (or ask the user to confirm there is no brief).
3. Decide what the job is: **new page**, **update**, **translate**, **restructure**, **rename**, **remove**.
4. Check the page is **in scope** (brief: Scope, Features). Out of scope or `planned` features: do not write, tell the user why.
5. Read `docs.config.json` and 2 or 3 neighbouring pages in the same set: copy their tone, heading depth and length.

## 2. Plan the page
- **One page, one intent.** If you can state the page in one sentence ("how to install X on Windows"), go on. If it needs "and", it is two pages.
- Pick the **page type** (concept, how-to, tutorial, reference, troubleshooting) and use its outline from `references/page-types.md`.
- A parent with children is a **group** (empty body, only groups, never linked). Content for a section goes in a normal page, listed as the first child.
- Pick the **set** and the **parent** from the brief's Sections. A new page must fit one; if none fits, ask before creating a set.
- Pick the **key** (file name): short, lowercase, `a-z0-9-`, the main keyword, **identical in every language**.
- Look for an existing page that already covers it. Extend that page instead of creating a near-duplicate.

## 3. Get the facts
- Read the **product sources** listed in the brief (code, changelog, UI labels). Use the exact UI strings, menu paths, defaults and limits you find.
- Never invent a number, a menu name, a default, a price or a command. If you cannot verify it, ask the user or leave it out. Do not guess to fill space.
- Use the brief's **Terms**; same product and feature names in every language.

## 4. Write the page
1. Create `src/<lang>/<key>.md` with frontmatter first:
   ```markdown
   ---
   title: Install on Windows
   description: Download the installer, run it and open the app for the first time.
   icon: download
   ---
   ```
   `title` is required and is the page H1: start the body at `##`. Keep unknown frontmatter keys (`seo_title`, `related`, …) as they are.
2. Open with 1 or 2 sentences that answer the title (what the reader gets, when to use it). No "In this page we will…".
3. Use the block that fits, no more: steps for a sequence, tabs for alternatives (OS, plan), callouts for a real warning or tip (not decoration), cards to link to related pages, details for FAQ, a tree for file layouts, tables for options and limits. Syntax: `references/markdown-syntax.md`.
4. Images go in `assets/`, referenced as `![What the picture shows](/assets/name.png)`. Alt text is required and descriptive. Under 10 MB. A new picture gets a new file name.
5. Link other pages as `[text](page-key)` (optionally `#heading`), never with a site URL. Link at least 2 related pages (see the SEO file).
6. End with where to go next (a link or a cards block), not with a summary.

## 5. SEO and thin content
Run through `references/seo-and-quality.md` for every page and every language. The short version:
- **Title** 20 to 60 characters, unique, says the task or topic in the reader's words (brief: Search intent). No site name unless the brief says so.
- **Description** 70 to 160 characters, one sentence, says what the reader gets, unique, no quotes or line breaks.
- **Body** at least the minimum words for the page type, headings in order (`##` then `###`, no skipping), at least 2 internal links, all images with alt text.
- A page that cannot reach the minimum with real content is **thin**: merge it into its parent or sibling, or set `status: draft`. Never pad with filler.

## 6. Translate
1. Source = the default language file. Create the **same file name** in the other language folder.
2. Translate: `title`, `description`, headings, body, alt text, step names, tab labels, card titles, callout titles, link text.
3. Keep unchanged: page key, link targets (`](page-key)`), code, commands, file names, product names marked "never translated" in the brief, `icon` and other frontmatter keys.
4. Use the brief's Terms table and the product's own UI strings in that language, not a literal translation.
5. Keep the **same structure**: same number and order of headings and blocks, so the audit can compare the two.
6. Rewrite the description for the language, do not translate it word for word; check the length limits again.
7. A screenshot that shows words in the UI needs its own file in that language (`name-en.png`); otherwise reuse the same asset.
8. When the source changes later, update every translation in the same commit, or tell the user which are behind.

## 7. Restructure, rename, remove
- **Move** in the tree: edit `docs.config.json` only.
- **Rename**: `git mv` the file in every language folder, change the key in `docs.config.json`, update `[text](old-key)` links, update the inventory row in `brief.md`. One commit. The site recognises a rename and keeps the page.
- **Remove**: only when the user names the page. Delete the file in every language folder and its key. Add a link from related pages if readers will look for it.
- New set or changed set title: only when asked or when the brief says so; keep set `slug` stable.

## 8. Finish
1. Update `brief.md`: the Inventory row (key, title, languages, status `written`) and `Last updated`.
2. `node scripts/validate.mjs` must print `✓`. Fix every error and read every warning (SEO and thin-content checks are warnings: fix them, do not ignore them).
3. Commit `docs: <what changed>`. Do not push unless asked.
4. Tell the user: pages added or changed, languages still missing, product facts you could not verify, warnings left.

## Do not
- Do not write a `# H1` in the body, or put secrets, private URLs or customer names in any file.
- Do not write about features outside the brief's scope or marked `planned`.
- Do not touch `languages`, `default`, `conflict` or a set's `slug`/`title` unless asked.
- Do not delete the draft pages the site creates in WordPress ("site version …"): they are not in this repo.
- Do not copy text from other sites or from the product's marketing page word for word.
