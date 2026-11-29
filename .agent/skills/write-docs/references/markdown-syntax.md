# Markdown syntax reference (Blueky Docs)

Everything the site turns into blocks (and back). Source of truth: Blueky master `includes/markdown.php`. If something is not listed here, it stays plain Markdown / HTML; do not invent directives.

## Page file

```markdown
---
title: Page title
slug: custom-slug
status: publish
description: One sentence.
icon: book
hide_toc: true
---

## First section
```

Keys: `title` (required); `slug` (URL slug, default = file name); `status` (`publish` default, `draft`, `private`, `pending`); `description` (shown under the title and used for SEO); `icon` (name from the list at the end); `hide_toc` (`true` hides the table of contents). Other keys (`seo_title`, `seo_description`, `related`, …) are kept and written back untouched. Never put comments after a value: everything after the colon is the value.

Do not repeat the title as `# H1`; start at `##`. Frontmatter values: plain text, `true`/`false`, or `[a, b]`. Quote text that contains `:` or starts with a symbol (`"Fix: the thing"`).

## Plain Markdown

| Write | Result |
|---|---|
| `**bold**` `_italic_` or `*italic*` `` `code` `` `[text](url)` | inline formatting; two trailing spaces = line break |
| `## H2` … `###### H6` | headings (H2 for sections) |
| `- item` / `1. item`, nested by 2 spaces | lists |
| `> quote` | quote (blank `>` line = new paragraph) |
| `---` | separator |
| `![Alt text](/assets/file.png)` **alone on its own line** | image block (an image in the middle of a sentence stays inline text, avoid it) |
| ```` ```js ```` … ```` ``` ```` (or `~~~~` when the code contains ```` ``` ````) | code block with language label |
| `text.[^1]` and a line `[^1]: The note, with **bold** or [links](url).` | footnote (list shown at the end of the page) |
| pipe table (below) | table |
| `<span class="bkd-badge--ok">Stable</span>` | inline badge: `ok`, `info`, `warn`, `muted` |
| other inline HTML (`<kbd>Ctrl</kbd>`, `<sub>`) | kept as is |

Table (header row + separator row; `:---` left, `:---:` center, `---:` right; escape a pipe inside a cell as `\|`). One header row only, no merged cells, no line breaks inside cells (use the raw block form for complex tables):

```markdown
| Plan | Price | Notes |
|:---|---:|:---:|
| Basic | 10 | a \| b |
| Pro | 20 | |
```

Links between pages: `[text](page-key)` or `[text](page-key#section)`, where `page-key` is the file name without `.md`. Images and videos of the repo: `/assets/<name>`.

## Docs blocks (`::: name` … `:::`)

A block starts with `::: name args` on its own line and ends with a line containing only `:::`. Blocks can be nested (tabs and steps can contain callouts, code, lists…). Content of code fences inside a block is never parsed as a directive.

### Callouts: `note`, `tip`, `caution`, `danger`
`warning` = `caution`, `info` = `note`. Optional title after the name; the body is normal Markdown.

```markdown
::: tip Requirements
Windows 10 or later.
:::
```

### Banner
One line, type `note` (default), `tip`, `caution`, `danger`:

```markdown
::: banner caution
Version 2 changes the config format.
:::
```

### Steps
Each step starts with `@step Title`:

```markdown
::: steps
@step Download
Get the installer.

@step Run it
Double-click the file.
:::
```

### Tabs
Each tab starts with `@tab Label`. An optional key after `tabs` keeps tabs with the same key in sync across the page (for example an OS switcher):

```markdown
::: tabs os
@tab Windows
Run `setup.exe`.

@tab macOS
Drag the app to Applications.
:::
```

### Cards
Number after `cards` = columns (1-4, default 2). One card per `- ` line. Forms: `- [Title](page-key) {icon} — text`, `- **Title** {icon} — text`, or `- Title {icon} — text`. `{icon}` and `— text` are optional (`—`, `–`, `--` or `:` separate the text). `[](page-key)` takes the target page's own title.

```markdown
::: cards 3
- [Install](install) {download} — Windows and macOS
- [](configuration) {settings}
- **Support** {users} — Ask us
:::
```

### Accordion
```markdown
::: details Does it work offline?
Yes, after the first sync.
:::
```

### Status card
Lines `eyebrow:`, `badge:` (type in brackets: `ok`, `info`, `warn`, `danger`, `muted`), `title:`, `meta:` (join items with ` · `):

```markdown
::: status
eyebrow: Release
badge: Stable (ok)
title: Version 2.1
meta: 2026-11-28 · 12 fixes
:::
```

### Video
`::: video <link> [Title]`. Link: YouTube, Vimeo, TikTok, Facebook/Instagram Reel, `.mp4` / `.webm` / `.mov`, `.m3u8` (short links are expanded). Optional lines: `poster: <url>`, `aspect: 16/9|9/16|4/3|1/1|21/9`, `caption: …`, and chapters as `0:00 Chapter name` lines (YouTube chapters are read automatically when none are given).

```markdown
::: video https://www.youtube.com/watch?v=XXXXXXXXXXX Product tour
aspect: 16/9
caption: Five minutes from install to first sync.
0:00 Install
1:30 First sync
:::
```

### Playlist
Either `source: <YouTube playlist link>` or one video per `- link [Title]` line:

```markdown
::: playlist Getting started
- https://www.youtube.com/watch?v=AAAAAAAAAAA Install
- https://www.youtube.com/watch?v=BBBBBBBBBBB Configure
:::
```

### Album (image / video gallery)
Args (any order): ratio `16/9|3/2|4/3|1/1|4/5`, and `contain` (do not crop). Items: `- ![Alt](/assets/img.png)` or `- <video or embed link> [Name]`:

```markdown
::: album 3/2
- ![Dashboard](/assets/dashboard.png)
- ![Settings](/assets/settings.png)
- https://www.youtube.com/watch?v=XXXXXXXXXXX Walkthrough
:::
```

## Special code fences

````markdown
```tree
src/
  vi/
    intro.md
  en/
    intro.md
```

```prompt Copy the prompt
Summarise this page in three bullets.
```
````

`tree` = file tree block. `prompt [button label]` = AI prompt with a copy button.

## Not for public docs

`::: ecosystem` (products pulled from connected sites) needs site connections: do not use it unless the user asks. Any other core WordPress block can be pasted as raw block markup (`<!-- wp:name {...} -->…<!-- /wp:name -->`); only do that when copying it from an existing page.

## Icon names (frontmatter `icon:` and card `{icon}`)

book-open book notebook-text newspaper file-text file folder layers layout-dashboard list list-checks clipboard-list rocket compass map map-pin mountain tent footprints plane bus bed utensils ticket receipt credit-card wallet shopping-cart tag gift calendar clock sun cloud-rain leaf camera image video mail message-circle phone globe languages link download upload cloud server database code terminal cpu bot sparkles zap lightbulb circle-help info triangle-alert circle-check shield lock key-round user users settings wrench plug puzzle package git-branch chart-column trending-up palette pencil share-2 filter star heart bookmark flag bell trophy graduation-cap house search

Use only these names (Lucide icons); an unknown name shows no icon.
