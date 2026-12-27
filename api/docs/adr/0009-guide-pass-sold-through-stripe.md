# ADR 0009 — The guide pass is sold through Stripe Checkout, with no account

- **Status:** Accepted
- **Date:** 2026-12-24
- **Applies to:** `api/internal/guidepass`, migrations `00008` and `00009`, the locked page in `scripts/lib/paid-guides.ts`
- **Related:** #365, [ADR 0007](0007-api-owned-sessions.md), [ADR 0008](0008-paid-guides-from-a-bucket.md)

## Context

[ADR 0008](0008-paid-guides-from-a-bucket.md) serves a locked page to a reader with no pass. Something has to sell the pass and remember who bought it. A counselor buys once a year and has no account on merit-badge.university.

## Decision

1. **One pass opens every paid guide for 12 months.** It does not renew.
2. **Stripe Managed Payments is the seller.** Stripe adds, files and pays the sales tax. The Checkout Session sets `managed_payments[enabled]`, so it cannot set tax, receipt or payment method options. The price and its tax code are set in Stripe: `STRIPE_GUIDES_PRICE_ID` names a one-time price whose product has the tax code `txcd_10503003` (documents to view online, for a limited time).
3. **No account.** The browser that comes back from Stripe gets a random token in the `__session` cookie, the only cookie Firebase Hosting lets through. `guide_devices` stores its SHA-256.
4. **The webhook and the return page grant the pass, whichever runs first.** Each reads the Checkout Session from Stripe's API and inserts one row, unique by session id. A buyer may never reach the return page, and the webhook may arrive after they do.
5. **A full refund or a lost dispute ends the pass.** A part refund does not. A session that is already refunded when it is read gets a pass that is already revoked, so the order of the events does not matter.
6. **A pass opens the guides in its five newest browsers.** A sixth signs out the oldest, which limits sharing and locks nobody out.
7. **The return address works for one hour after the purchase.** It is in the browser's history, so it must not open the guides all year.
8. **Only a released guide can be bought.** The form names its page, and a page that `current.json` does not name is a 404. With no released guide, nothing is for sale.
9. **A test key cannot run next to the real guides.** With `GUIDES_BUCKET` set, a key that is not a live key stops startup. Anyone can pay with Stripe's test card. Without `GUIDES_BUCKET`, a live key stops startup, so [the sandbox](../paywall-sandbox.md) takes no real money.
10. **A holder gets into a new browser with a link by email.** The locked page has a form for the email of the purchase. Its answer is the same with and without a pass, so it tells nobody who bought one. A pass gets at most three links an hour.
    - The link works once, for an hour after the mail went out. It stops working when the pass ends.
    - The address in the mail only shows a button. Mail scanners open every link, and would use up one that worked on a `GET`.
    - The mail goes through the outbox ([ADR 0004](0004-mail-outbox-with-scheduled-drain.md)). The drain makes the token when it sends, so the database only ever holds its SHA-256.
11. **No Stripe SDK.** The service makes two calls and checks one signature. `Stripe-Version` is pinned.

## Consequences

- With no `STRIPE_SECRET_KEY`, the API starts and sells nothing.
- A buyer who changes browser needs working mail (#106), so the pass does not go on sale before it.
- A buyer who mistyped their email at Stripe gets no link. Someone has to correct `guide_passes.email` by hand.
- `EXPECTED_ORIGINS` must name `https://merit-badge.university` before the first sale, or `csrf.Wrap` refuses the form.
- The event platform's session has the same cookie name. The two are on different hosts today. If the app moves to `merit-badge.university`, one of them needs another way.
- `guide_passes` holds the buyer's email with no end date yet. The terms of sale decide how long it stays.
