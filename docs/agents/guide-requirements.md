# Guides that cover an earlier edition of the requirements

When Scouting America changes a badge's requirements, the site switches to the
new text at once, but the badge's guides still teach the old one. Until a guide
is updated, its badge has a file `hugo/data/guide-requirements/<slug>.json`
that names the edition the guide covers:

```json
{
  "edition": {
    "covers": "2026",
    "current": "2027",
    "changed": ["2", "9"],
    "added": ["10"]
  }
}
```

The text itself is in `hugo/data/requirement-editions/<covers>/<slug>.json`,
which the site also shows to Scouts (`docs/agents/requirement-editions.md`).

`changed` lists the top-level requirements that read differently or are gone.
`added` lists the ones the earlier edition did not have.

While the file exists:

- The Scout guide, the counselor guide, their print and Markdown versions, and
  `check:drg-quotes` and the `verify-drg-*` scripts read that text in place of
  `hugo/data/merit-badges/<slug>.json`. In templates, `drg/badge-data.html`
  makes that choice; in scripts, `scripts/lib/guide-data-path.ts` does.
- The guide's start page and the pages of changed requirements carry a notice
  with a link to the edition it covers.
- The badge page and the requirements page don't link a changed or added
  requirement to the guide.
- The worksheets and the requirements page use the current data.

## Updating a guide

1. Update the badge's Scout guide for the numbers in `changed` and `added`, and
   its counselor guide too: one here for a free badge, in `mbu-guides` for a
   paid one. Both guides read the same file, so finish both before step 2.
2. Delete `hugo/data/guide-requirements/<slug>.json`.
3. Run `bun run check:drg-quotes` and build the site.

Keep the file in `requirement-editions/`: Scouts who started under that edition
still use it.

## After the next edition of the requirements

Follow `docs/agents/requirement-editions.md`. Then add a file here for each badge
with a guide whose requirements changed in more than wording. If the badge
already has one, leave `covers` alone and only bring `current`, `changed` and
`added` up to date.
