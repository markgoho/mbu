# ADR 0008 — Paid counselor guides are built privately and served by the API from a bucket

- **Status:** Accepted
- **Date:** 2026-12-24
- **Applies to:** `api/internal/guides`, `scripts/build-paid-guides.ts`, `terraform/guides.tf`, the `main-site` rewrites in `firebase.json`
- **Related:** #365, [ADR 0006](0006-terraform-owns-the-shape.md), [ADR 0007](0007-api-owned-sessions.md)

## Context

Some counselor guides on merit-badge.university are paid (#365). Their source is in the private repository `markgoho/mbu-guides`, because this one is public. Firebase Hosting serves files to anyone, so it cannot hold a page that only some readers may open.

## Decision

1. **The private repository builds and publishes.** Its workflow checks out this repository for the templates, runs `bun run guides:build`, and uploads the result to the private bucket `merit-badge-university-guides`.
2. **Only a released badge is built.** The build copies the badges in `released.txt` and nothing else, so an unreleased guide cannot reach the bucket. It fails when a released guide links to an unreleased one.
3. **A publish is a complete new version.** `current.json` names the version in use and its pages, and it is written last. A page is never half old and half new.
4. **The API serves the pages at the site's own addresses**, `/merit-badges/<badge>/counselor/**`, through a Hosting rewrite. Hosting serves a file that exists before it tries a rewrite, so the free guides stay static.
5. **The overview is free, and a requirement page needs a pass.** Without one, the reader gets the page's locked twin. The twins come from a second Hugo run whose content holds titles only, so no template can put guide text in one.
6. **Only a page that `current.json` names is read.** No path from a request becomes a file name.
7. **The CDN keeps overviews and stylesheets, never a requirement page.** A 404 is not kept either: Hosting keeps one for ten minutes by default, which would hide a release.
8. **The pages have their own copy of the stylesheet**, at `/api/guides/assets/`. The main site's copy has a hash in its name and goes away when the design changes.
9. **No session recording on these pages.** Microsoft Clarity records what is on a page, so it would send paid text to another company.
10. **The private repository has its own Workload Identity pool.** `mbu-deploy@` trusts any trunk run in the `github-actions` pool, so a second repository there could deploy the API.

11. **`hugo/data/released-guides.json` names the guides the site links to.** `/counselors/` and a badge's "Counselor guide" tab are static, and this repository can't see `released.txt`. A release is two steps: the slug goes in `released.txt`, and once the guide is published, in this file. The private repository's nightly run fails while the two differ.

## Consequences

- [ADR 0009](0009-guide-pass-sold-through-stripe.md) decides who has a pass.
- A template change here reaches the paid guides at their next publish, at most a day later.
- A release or a withdrawal shows within about ten minutes: one minute for the manifest, ten for an overview in the CDN.
- With no `GUIDES_BUCKET`, the API starts and serves no guide.
