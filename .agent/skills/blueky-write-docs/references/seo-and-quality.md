# SEO and quality checklist

Every page, every language. `node scripts/validate.mjs` checks the measurable items and prints warnings; the rest is judgement.

## Title (frontmatter `title`)
- 20 to 60 characters. Longer is cut in search results.
- Starts with the task or topic in the reader's words: "Install on Windows", not "Windows installation guide for our product".
- Unique within the language. Two pages with the same title compete with each other.
- No trailing site or product name, no ALL CAPS, no emoji, no colon-stuffed keyword lists.
- Matches the page's one intent. If the title needs "and", split the page.

## Description (frontmatter `description`)
- 70 to 160 characters, one sentence, plain text (no Markdown, no quotes inside, no line break).
- Says what the reader gets or can do, with a verb: "Download the installer, run it and open the app for the first time."
- Contains the main keyword once, naturally. Does not repeat the title word for word.
- Unique within the language. Never "TBD", never copied from the first paragraph.

## Slug and key
- The file name is the key and the URL slug: short, lowercase, `a-z0-9-`, the main keyword, no stop words, no dates or versions. Identical in every language.
- Renaming later changes the URL (the site keeps a redirect): get it right the first time.

## Headings
- The title is the H1. Body starts at `##`; `###` only under a `##`; never skip a level.
- 2 or more `##` for any page of 300 words or more.
- Headings describe the content (a question or a task), not "Introduction", "Overview", "More info". Each heading is unique in the page.
- Put the answer under the heading first, details after.

## Links
- At least **2 internal links** (`[text](page-key)`) in the body, to related pages, with descriptive text (never "click here", never a bare key).
- Every non-index page should be linked from at least one other page or from a cards block. A page nobody links to is an orphan.
- External links only to sources the reader needs (official downloads, standards). Say where it goes.

## Images
- Alt text on every image, describing what the picture shows: `![Installer window with the Install button highlighted](/assets/installer.png)`.
- Under 10 MB; file name `a-z0-9-`, descriptive (`installer-windows.png`, not `image1.png`).
- Do not put the only copy of a piece of information inside a picture.

## Thin content (what search engines and readers punish)
Minimum body words (without code blocks), by page type: concept 200, how-to 150, tutorial 300, reference 120 plus its table, troubleshooting 150, overview 80 plus cards, FAQ 150. The validator warns under 120 words for any published page.
A page is thin when it has any of these:
- Fewer words than its type minimum and nothing else of value (a table, steps, code).
- It repeats another page with other words (duplicate intent).
- It is a list of links with no explanation (except an overview page).
- Filler: "This page explains…", restating the title, generic advice not tied to the product.
- Placeholders: `TBD`, `TODO`, `lorem`, "coming soon".

Fix thin pages in this order: add the missing real content from the product sources; **merge** into the parent or sibling and delete the page; set `status: draft` until it can be real. Do not pad.

## Translations
- Same structure as the source (headings and blocks in the same order).
- Title and description rewritten for the language and measured again (Vietnamese is often longer than English).
- If a language is missing, say so; do not publish a machine-translated stub.

## Self-check before you finish
- [ ] One intent; the title says it.
- [ ] Title 20 to 60, description 70 to 160, both unique.
- [ ] Opening answers the title in 1 or 2 sentences.
- [ ] Body meets the minimum for its type, every claim traced to the product sources.
- [ ] Headings in order, at least 2 internal links, alt text on every image.
- [ ] Listed in `docs.config.json` and in the brief's Inventory.
- [ ] Every language written or reported missing.
- [ ] `node scripts/validate.mjs` prints `✓` with no warning you cannot justify.
