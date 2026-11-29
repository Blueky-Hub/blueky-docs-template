---
name: blueky-audit-docs
description: Compare the product with the docs and find what changed in the product that the docs do not yet reflect - missing features, outdated steps, renamed or removed things, changed defaults, translation drift, SEO and thin-content problems. Read-only: it writes a report, then hands fixes to blueky-write-docs. Use after a product release, on a schedule, or when docs feel stale. Triggers - "audit docs", "check docs against the product", "docs out of date", "what changed in the product", "rà soát docs", "đối chiếu docs và sản phẩm", "docs đã cập nhật chưa".
---

# Audit docs against the product

Goal: find every place where the product moved and the docs did not. This skill **reads and reports**. It does not edit pages; fixes go through `blueky-write-docs` after the user chooses.

Report format: `references/report-template.md`.

## Rules
- **No evidence, no finding.** Each finding cites the product side (file:line, changelog line, commit, UI string, version) and the docs side (`src/<lang>/<key>.md:line`). Doubts go under **Questions**, not Findings.
- Respect `brief.md`: features that are `planned` or out of scope are not "missing docs".
- Read-only on the product repo and on `src/`. The only files you write are the report and, at the end, the `Last audit` line of the brief.

## 1. Preconditions
1. `git pull` (the site may have pushed edits).
2. Read `brief.md`: **Product sources**, **Features**, **Scope**, **Inventory**, `Matches product version`, `Last audit`. If Product sources is empty, stop and run the `blueky` skill or ask the user for the product path or URL.
3. Open the product source(s). If one is not reachable (path missing, private repo), say so and audit what you can.

## 2. Find what changed in the product
Start from the baseline (`Last audit`, else `Matches product version`):
1. **Changelog**: read the entries after the baseline version. Each line is a candidate: new feature, changed behaviour, fix, removal.
2. **Code diff** (when the product is a git repo): `git log --since=<date> --oneline -- <paths from the brief>` and `git diff <baseline-ref>..HEAD --stat -- <paths>`, then read the changes in user-facing areas: settings pages and labels, menu paths, defaults, limits, REST routes or abilities, blocks, commands, requirements (PHP, WordPress versions…).
3. **No baseline?** Do a full inventory instead: list every user-facing feature from the code (menus, settings, blocks, abilities, commands) and compare all of it.
4. Write down the product facts you will check: names, paths, defaults, numbers, requirements, steps.

## 3. Map and compare
1. For each changed or new feature find its pages: the brief Inventory first, then search the docs for its name, old name and menu path in **every language** (`Grep` in `src/`).
2. Compare fact by fact: name, menu path, button labels, defaults, limits, requirements, order of steps, example output, screenshots mentioned in the text.
3. For each page check the opposite direction too: every feature, setting or command the page names still exists in the product.
4. For each page with translations, compare the languages: same structure, same facts, same numbers. List differences and which side looks newer (`git log -1 --format=%cs -- <file>`).
5. Run `node scripts/validate.mjs` and include its warnings (SEO, thin content, orphan pages, inventory mismatch).

## 4. Classify
| Type | Meaning | Default severity |
|---|---|---|
| **Wrong** | Docs say something the product no longer does (renamed menu, removed option, changed default or limit, steps that now fail) | High |
| **Missing** | A `stable` feature with no page or no mention | High if core, otherwise Medium |
| **Stale** | Still true but incomplete (new option, new requirement, new variant) | Medium |
| **Orphan** | A page documents something removed or deprecated | Medium |
| **Screenshot** | Text or UI in an image no longer matches (only when the evidence is a UI change you can name) | Medium |
| **Translation drift** | One language differs in facts, structure or freshness | Medium |
| **Quality** | Validator warnings: title or description length, thin page, orphan, no links, missing alt | Low |
| **Scope** | Docs cover something the brief puts out of scope, or the brief itself is outdated | Low, ask |

High = a reader who follows the page fails or is misled. Say why in one line.

## 5. Report
1. Write `audit/YYYY-MM-DD.md` using `references/report-template.md` (the `audit/` folder is git-ignored; create it if missing). Keep it scannable: a summary count by type and severity, then one table of findings ordered High to Low, then Questions, then what was checked and found clean.
2. In chat, show the summary and the top findings only, with the report path.
3. Ask which findings to fix (all High, a list, or none).

## 6. After the user chooses
- Hand each chosen finding to `blueky-write-docs` (update the page, then its translations, then the inventory row). Group findings by page so each page is edited once.
- When the fixes are done and `node scripts/validate.mjs` passes, update `brief.md`: `Matches product version`, `Last audit: YYYY-MM-DD (product <ref or version>)`, and any new features in the Features and Inventory tables. Commit `docs: audit <date>` with the page fixes.
- Findings the user declines stay in the report; do not delete them.

## Do not
- Do not fix pages while auditing, and do not rewrite the brief's scope on your own.
- Do not report guesses as facts. "I could not find X in the product" is a Question.
- Do not mark the audit done (`Last audit`) if a source was unreachable; say what was not covered.
- Do not commit the `audit/` report.
