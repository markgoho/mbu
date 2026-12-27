# ADR 0010 — Site feedback opens a GitHub issue in a private repository

- **Status:** Accepted
- **Date:** 2026-12-27
- **Applies to:** `api/internal/feedback`, uni-theme's feedback form
- **Related:** [ADR 0004](0004-mail-outbox-with-scheduled-drain.md)

## Context

A reader of merit-badge.university has no way to report a mistake or send an idea. The site is static, so a form needs something to receive it. Its main readers are Scouts from age 11. The repository of the site is public.

## Decision

1. **A message becomes a GitHub issue.** `POST /api/feedback` opens it, labelled `feedback` and `problem`, `confusing` or `idea`. The work on the site is already tracked in issues.
2. **The issues go to a private repository**, `markgoho/mbu-feedback`, which `FEEDBACK_REPO` names. A message can hold a child's details or the text of a paid guide, so it must not go to a public one.
3. **The API stores no message.** It calls GitHub inside the request, not through an outbox. If GitHub fails, the form says so and keeps the text, and the reader sends it again.
4. **Only pages for counselors take an email address.** The API drops one from any other page. A page for Scouts asks the reader to leave personal details out.
5. **The message sits in a code block.** No image in it loads, and no `@name` in it notifies anyone.
6. **Off until it is set up.** With no `FEEDBACK_REPO` and no `FEEDBACK_GITHUB_TOKEN`, the route answers 404. One without the other stops startup.

## Consequences

- The token needs "Issues: read and write" on that one repository and nothing else. When it expires, every message fails until someone replaces it.
- The site shows the form only when `params.theme.feedback.endpoint` is set, so the API is set up first.
- The privacy policy has to name the form before it goes live.
