---
description: Check the docs repo (config, frontmatter, assets, translations) before committing
---

1. Run `node scripts/validate.mjs`.
2. If it prints errors, fix them (missing frontmatter or title, a key in `docs.config.json` without a file, a file name with invalid characters, an `/assets/...` image that does not exist) and run it again.
3. Read the warnings: a page missing from `docs.config.json` lands at the top level outside any set; a page missing in the default language breaks translation pairing.
4. Report the final result in one line.
