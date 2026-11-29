# brief.md template

Copy this into `brief.md` at the repo root and fill it in. Keep the headings: the other skills look for them. Delete this line and the comments.

```markdown
# Docs brief

Last updated: YYYY-MM-DD
Matches product version: x.y.z
Last audit: never

## Product
**Name:** Exact Product Name
**What it is:** One paragraph: what it does, for whom, which problem it solves.
**Docs owner:** name or team

## Readers
| Reader | Knows | Wants |
|---|---|---|
| Site owner | WordPress basics, no code | Set it up and get a result today |
| Developer | PHP and hooks | Extend or integrate |

**Languages:** vi (default), en
**Tone:** Direct, second person, short sentences, no hype.

## Product sources
Where the facts live. The audit compares docs with these.

| Source | Where | How to see what changed |
|---|---|---|
| Code | `../product` or https://github.com/org/product | `git log --since=<date> -- <paths>` |
| Changelog | `CHANGELOG.md` | entries after the audited version |
| Settings screens | menu path or file | read the labels in the code |
| Limits and pricing | URL | compare numbers |

## Features
| Feature | One line | Status | Where in product | Section |
|---|---|---|---|---|
| Feature name as in the UI | What it does | stable | Menu → Page | getting-started |

## Sections
Each section becomes a set in `docs.config.json`.

| Slug | Title | Purpose | Main reader | Pages (key: type) |
|---|---|---|---|---|
| getting-started | Getting started | First hour with the product | Site owner | gioi-thieu: concept, cai-dat: how-to |

## Scope
**In:** what the docs cover.
- …

**Out:** what they never cover (unreleased, internal, deprecated, other products).
- …

**Claims we never make:** speed numbers, uptime, security guarantees, prices not on the pricing page.
- …

## Terms
| Term | vi | en | Note |
|---|---|---|---|
| Product Name | Product Name | Product Name | Never translated |
| Feature | Tính năng | Feature | Use the UI string |

Avoid: words that are not in the product UI.

## Search intent
| Section | What readers type |
|---|---|
| getting-started | how to install X, X requirements, first setup of X |

Title suffix (optional): none

## Inventory
| Key | Title | Set | Type | Languages | Status |
|---|---|---|---|---|---|
| gioi-thieu | Giới thiệu | getting-started | concept | vi, en | written |
```

Rules for a good brief:
- One row per real thing. No row without a source in the product.
- `Status` of a feature: `stable` (in a release), `beta`, `planned` (do not document yet), `deprecated` (document only the migration).
- The inventory and `docs.config.json` must list the same keys. `node scripts/validate.mjs` warns when they differ.
