---
name: blueky
description: Step-by-step interview that creates or updates `brief.md` in this docs repo - the product, audience, main features, big sections, scope (in and out), terms and product sources that limit what the docs may say. Use first on a new docs repo, before writing many pages, or when the product or scope changed. Triggers - "blueky", "brief", "create the brief", "scope the docs", "docs plan", "tạo brief", "phạm vi docs", "lập kế hoạch tài liệu".
---

# Brief: scope and context for the docs

`brief.md` (repo root) is the single source of truth for **what the docs cover and how**. `blueky-write-docs` reads it before every page; `blueky-audit-docs` uses it to know where the product facts live. Without it, an AI writes pages that wander, repeat each other or promise things the product does not do.

Template: `references/brief-template.md`. The finished file stays short (under about 200 lines): a brief nobody reads is useless.

## How to run it
- Work in **steps**, 2 or 3 questions at a time. Never dump the whole questionnaire.
- **Look before you ask.** Read the README, the product repo or folder if the user names one, the changelog, `docs.config.json` and the existing pages, then propose answers ("I found X, is that right?"). Ask only for what you cannot find.
- Do not invent features. Unknown stays `TBD`. Never copy marketing claims you cannot trace to the product.
- If `brief.md` already has content (no `Status: empty` line), this is an **update**: show what changes, edit only those parts, keep the rest.

## Steps

1. **Product.** Name (exact spelling), one paragraph: what it does, for whom, the problem it solves, current version. Who owns the docs.
2. **Readers.** 1 to 3 reader profiles (for example: site owner with no code, administrator, developer). For each: what they already know, what they want to achieve. Languages to write (they must match `languages` in `docs.config.json`) and which one is the default. Tone in one line (for example: direct, second person, no hype).
3. **Product sources.** Where the facts live, so nothing is invented and the audit can compare later: path or URL of the product code, the changelog, the settings screens, the API or abilities list, the pricing or limits page, release notes. For each: how to read it and how to see "what changed since X". Record the product version these docs currently match (`Matches product version`).
4. **Main features.** The list of features users can actually use (not internal code). For each: name as shown in the UI, one line, status (`stable`, `beta`, `planned`, `deprecated`), where it is in the product (menu path or file), which section documents it.
5. **Big sections.** Group the features into 3 to 8 sections. These become the **sets** in `docs.config.json`. For each: slug (`a-z0-9-`), title, its purpose in one line, main reader, the pages it will hold (keys, title, page type: concept, how-to, tutorial, reference, troubleshooting).
6. **Scope.** Two lists. **In**: what the docs must cover. **Out**: what they must not (internal tooling, unreleased features, deprecated features, other products, legal or pricing promises). And **Claims we never make** (for example: speed numbers, uptime, security guarantees).
7. **Terms.** Glossary: product and feature names, exactly as written in every language (which stay in English, which are translated and to what), and words to avoid. The UI strings of the product win over any translation guess.
8. **Search intent.** For each section, 3 to 6 things a reader would type in a search box (task wording, not marketing wording). They drive page titles and descriptions. Domain or brand name that appears in titles, if any.
9. **Inventory.** One table: `key | title | set | type | languages | status`. Status: `planned`, `written`, `needs update`. Every existing page in `src/` must be in it.
10. **Confirm and write.** Show a 10-line summary (sections, page count, scope) and ask for corrections. Write `brief.md`, delete the `Status: empty` line, set the date.

## After the brief
- Offer to create the sets in `docs.config.json` for the sections (only the sets and pages the user approved; never touch `languages`, `default` or `conflict` unless asked).
- Offer to start `blueky-write-docs` for the first `planned` page, or `blueky-audit-docs` if pages already exist and the product has moved on.
- Run `node scripts/validate.mjs` and commit `docs: update brief`. Do not push unless asked.

## Do not
- Do not write docs pages in this skill: it only produces the brief (and, on approval, the empty structure).
- Do not put secrets, private URLs, customer names or unreleased plans in `brief.md`: this repo is public.
- Do not let the brief grow into a manual. A section that needs paragraphs belongs in a docs page.
