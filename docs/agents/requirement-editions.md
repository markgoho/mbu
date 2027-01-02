# Editions of the requirements

A Scout who started a badge before its requirements changed may finish with the
earlier ones (Guide to Advancement 7.0.4.3). The site always shows the current
edition first and keeps the earlier ones:

| Page                                              | Data                                              |
| ------------------------------------------------- | ------------------------------------------------- |
| `/merit-badges/<slug>/requirements/`              | `hugo/data/merit-badges/<slug>.json`              |
| `/merit-badges/<slug>/requirements/2026/`         | `hugo/data/requirement-editions/2026/<slug>.json` |
| `/merit-badges/<slug>/requirements/2026/changes/` | `hugo/data/requirement-changes/2026/<slug>.json`  |

- `requirement-editions/<year>/` holds a badge's data as it was, only for badges
  whose requirements changed. A new title or a link is not a change.
- `requirement-changes/` is built by `bun run build:changes`, which `bun run
build` and `bun run hugo:dev` do first. It is not committed.
- `content/merit-badges/_content.gotmpl` makes the pages.
  `partials/merit-badges/version-switch.html` is the small line at the top of them and
  the switch at their end; that markup, and the comparison's, is uni-theme's.
- An earlier edition's canonical URL is the current requirements page. It is not
  in the sitemap or the site search.

## When a new edition comes out

1. Run `bun run sync:edition 2028` on a clean checkout. It syncs every badge,
   then keeps the text it replaced as the 2027 edition. If you already synced
   and committed, run `bun scripts/keep-edition.ts 2028 --ref <commit before the
sync>`.
2. For each badge with a guide that no longer fits, add a file as
   `docs/agents/guide-requirements.md` describes.

A sync that only corrects the current edition during the year is a plain
`bun run sync:badges`.

## New badges

`bun run check:new-badges` lists official badges that `scripts/merit-badges.ts`
lacks; every sync reports them too. To add one: add it to that file, run
`BADGE_NAME=<slug> bun run sync:badges` and `bun run generate:badge-catalog`,
then add its `content/merit-badges/<slug>/` pages, its icon in
`hugo/data/badge-icons.json` and its worksheet plan.
