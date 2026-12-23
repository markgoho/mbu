---
name: persona-review
description: Review an mbu counselor guide (or one page of it) as one of four counselor personas — Dana (subject expert, new counselor), Hank (veteran counselor), Ines (progressive educator) or Theo (information designer: structure, layout and presentation, from screenshots). Read-only. Args: persona name or slug, then a badge slug or page path (e.g. "hank personal-management/req2"). Use when asked for persona feedback on a counselor guide.
---

Follow [`docs/agents/persona-review.md`](../../../docs/agents/persona-review.md) exactly, with the persona and target from the arguments. Read only; never edit a file.

- No persona named: ask which, or run all four one after another.
- Theo: run `scripts/capture-pages.sh <badge>` first (`bun run guides:dev`, on :1315); he needs a model that reads images.
- No target named: use the most recently changed counselor guide, `git log -1 --format=%H -- 'hugo/content/merit-badges/*/counselor/'`.

To run reviews headlessly across harnesses and models, use `scripts/persona-review.sh` (see its header). Its output goes to `docs/research/persona-reviews/raw/`, or for a paid guide to `reviews/raw/` in the private repo. Both are gitignored; commit a review by moving it up one folder.
