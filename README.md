# Docs repo

Public documentation, kept in sync with a WordPress site running the **Blueky Docs** add-on. Write here (or in WordPress): both sides stay in step.

```
docs.config.json          languages, doc sets, navigation tree (parents, order), conflict policy
src/<lang>/<page>.md      one file per page, flat (no folders); the same file name in two languages = translations
assets/<name>.png         images and videos, referenced as /assets/<name>.png
brief.md                  scope, readers, features, terms, product sources (fill it with the blueky skill)
scripts/validate.mjs      checks the repo before you commit (structure, SEO, thin content)
.agent/                   rules, the blueky skills and workflows for AI agents (Antigravity, Claude Code via CLAUDE.md)
```

## Skills for AI agents

| Skill | Use it to |
|---|---|
| `blueky` | Create `brief.md` step by step: product, main features, big sections, scope, terms, product sources |
| `blueky-write-docs` | Write, update, translate or restructure pages with the right blocks, SEO titles and descriptions, no thin content |
| `blueky-audit-docs` | Compare the product with the docs and list what is out of date (missing, wrong, translation drift) |

They live in `.agent/skills/` (Antigravity and others) and `.claude/skills/` (Claude Code). Start with `blueky`.

## Write a page

1. Create `src/<lang>/<page>.md` (file name: `a-z`, `0-9`, `-`):

   ```markdown
   ---
   title: Install on Windows
   description: One line shown under the title and used for SEO.
   ---

   ## Download

   Body in Markdown. Do not repeat the title as `# H1`; start at `##`.
   ```

2. Add the page to the tree in `docs.config.json` (`pages` is nested: an object with `page` and `pages` makes children).
3. Put images in `assets/` and refer to them as `![Alt text](/assets/name.png)`.
4. Run `node scripts/validate.mjs`, commit, push. The site picks the change up within minutes (webhook) or on its next scheduled run.

Frontmatter keys: `title` (required), `slug` (URL slug, default = file name), `status` (`publish` default, `draft`, `private`, `pending`), `description`, `icon`, `hide_toc`. Other keys are kept and written back untouched.

## Markdown that renders as rich blocks

Notes (`::: note`), steps, tabs, cards, accordions, video, tables, code with a language, footnotes: see [AGENTS.md](AGENTS.md#syntax).

## How the sync works

- **Pull**: the site asks GitHub for the newest commit (one cheap request; nothing changed = nothing happens), downloads the repo once when there is a new commit, and writes only the pages whose file changed. Images are added to the Media Library once.
- **Push**: pages edited in WordPress (and new ones), the navigation tree and the images they use go back as **one commit**. Only published pages are pushed.
- **Conflict** (same page, or the same place in the tree, changed on both sides since the last sync): `"conflict"` in `docs.config.json` decides: `repo` (recommended with AI agents) GitHub wins and the overwritten site version is kept as a draft in WordPress for comparison, `wp` the site wins and your version stays in git history, `skip` keep both and report. Marketing editing in WordPress is therefore safe: nothing is lost either way.
- Renaming a file (`git mv`) keeps the page: same content or same `title` is recognised as a rename. Rename it in every language folder and update its key in `docs.config.json` in the same commit.
- Deleting a file: depending on the site setting the page is moved to the WordPress trash by itself (restorable, with safety limits) or waits for a button.
- Nothing is permanently deleted automatically. Delete a page in one place, then use the button in *GitHub sync…* to finish on the other side: a file you removed here lets you move the page to the WordPress trash; a page you trashed on the site lets you delete its file here.

Set it up in WordPress: **Blueky → Settings → Docs settings** (repo, optional token for pushing, schedule, webhook).
