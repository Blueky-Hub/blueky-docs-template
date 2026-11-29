# Audit report template

Save as `audit/YYYY-MM-DD.md` (git-ignored).

```markdown
# Docs audit YYYY-MM-DD

**Product:** Name, version audited (x.y.z, commit abc1234)
**Baseline:** previous audit date or version
**Sources read:** changelog, code paths, settings screens (list; mark any not reachable)
**Docs state:** N pages x L languages, commit abc1234

## Summary
| Type | High | Medium | Low |
|---|---|---|---|
| Wrong | 0 | 0 | 0 |
| Missing | 0 | 0 | 0 |
| Stale | 0 | 0 | 0 |
| Orphan | 0 | 0 | 0 |
| Screenshot | 0 | 0 | 0 |
| Translation drift | 0 | 0 | 0 |
| Quality | 0 | 0 | 0 |

One sentence: how far behind the docs are and the single most important fix.

## Findings
| # | Sev | Type | Product (evidence) | Docs (where) | What to do |
|---|---|---|---|---|---|
| 1 | High | Wrong | `CHANGELOG.md:12` "Option X renamed to Y in 0.3.0" | `src/en/cai-dat.md:41` still says X | Rename X to Y in vi and en |
| 2 | High | Missing | `plugins/foo/foo.php:20` new block "Bar", stable in 0.3.0 | no page | New page `bar` in set `blocks` (how-to) |

## Questions
- Could not tell whether … is still supported: product `path:line` is ambiguous. Which is right?

## Checked and clean
- Pages compared with no difference: `gioi-thieu`, `cai-dat-windows`, …
- Languages in sync: vi and en for N pages.

## Not covered
- Sources that were unreachable, features not compared, and why.
```
