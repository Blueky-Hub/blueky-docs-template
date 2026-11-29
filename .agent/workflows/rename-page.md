---
description: Rename a docs page (file name = key) in every language without losing the page on the site
---

1. Run `git pull`. Confirm the old and new key with the user (`a-z0-9-`).
2. For every language folder: `git mv src/<lang>/<old>.md src/<lang>/<new>.md`.
3. In `docs.config.json` change the key `<old>` to `<new>` (same place in the tree).
4. Replace `](<old>)` and `](<old>#` links in all pages with the new key.
5. Run `node scripts/validate.mjs`.
6. One commit: `docs: rename <old> to <new>`. Do not push unless asked.
7. Tell the user the URL slug will follow the new file name (the site keeps a redirect from the old one).
