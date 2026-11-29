# Page types and outlines

Pick one type per page. Headings start at `##`. Minimum words count the body text without code blocks (the validator uses the same rule).

## Concept (what it is, how it works)
Minimum **200 words**.
1. Opening: what it is and why it matters, 2 sentences.
2. `## How it works`: the model in plain words, one small diagram or table if it helps.
3. `## When to use it` and when not to.
4. `## Related`: cards linking to the how-to and the reference.

## How-to (one task, one result)
Minimum **150 words**.
1. Opening: the result the reader gets and how long it takes.
2. `## Before you start`: requirements as a short list or a `::: tip`.
3. `## Steps`: a `::: steps` block, one action per `@step`, the expected result after the key steps. Use `::: tabs` when OS or plan changes the steps.
4. `## Check it worked`: how the reader confirms.
5. `## Troubleshooting`: the 2 or 3 real problems, each with the fix (or a link).
6. `## Next steps`: cards or links.

## Tutorial (learn by building)
Minimum **300 words**.
1. Opening: what will be built, what the reader needs, time.
2. Numbered sections in the order the reader works (`## Step 1: …` is acceptable), each ending with a visible result.
3. `## What you built` and a link to deeper pages.

## Reference (look something up)
Minimum **120 words** plus the table or list itself.
1. One sentence about what is listed and where it applies.
2. Tables for options, fields, limits and defaults (name, type or value, default, what it does). Keep the same columns for every item.
3. Examples in fenced code blocks with a language.
4. Link to the how-to that uses it.

## Troubleshooting (symptom to fix)
Minimum **150 words**.
1. One `##` per symptom, named as the reader sees it (the error text or the behaviour).
2. Under each: cause in one line, then numbered fix steps, then how to confirm.
3. Last section: how to get help (link), with what to include in the report.

## Group (a parent that only groups)
No body, no word minimum. A page that has children in `docs.config.json` is a **group**: it only groups its children in the sidebar.
1. The file keeps frontmatter only (`title`, `description`, `icon`) and an empty body. The site treats it as a label: no link in the sidebar (click opens or closes the branch), no page in the sitemap, and its URL redirects to the first child.
2. Never put content in a group and never link to it from other pages: link to the child you mean.
3. Need a real landing or overview page for a section? Make it a normal page that is the **first child** (for example `overview`), with the intro and a `::: cards` block linking the other children (minimum 80 words).

## FAQ
Minimum **150 words**. One `::: details Question` per question, answer in 2 to 4 sentences, link to the full page. Only questions readers actually ask: no invented ones.
