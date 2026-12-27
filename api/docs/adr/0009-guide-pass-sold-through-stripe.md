# ADR 0009 — The guide pass is sold through Stripe Checkout, with no account

- **Status:** Accepted
- **Date:** 2026-12-24
- **Applies to:** `api/internal/guidepass`, migrations `00008` to `00011`, the locked page in `scripts/lib/paid-guides.ts`
- **Related:** #365, [ADR 0007](0007-api-owned-sessions.md), [ADR 0008](0008-paid-guides-from-a-bucket.md)

## Context

[ADR 0008](0008-paid-guides-from-a-bucket.md) serves a locked page to a reader with no pass. Something has to sell the pass and remember who bought it. A counselor buys once and has no account on merit-badge.university.

## Decision

1. **A pass opens one paid guide, or all of them, for life.** It is one payment, with no end date. The locked page offers both. `guide_passes.badge` names the guide, and `NULL` is every guide.
   - `api/internal/guidepass/prices.json` holds both prices in cents. The API charges them and the locked page shows them, so the two cannot differ. A price change needs an API deploy and a new build of the guides.
   - A browser has one cookie and can hold several passes: `guide_devices` has a row for each. A new purchase moves the browser's passes to a new token.
   - The return page opens only the pass that was just bought. The email typed at Stripe proves nothing about who typed it. The emailed link does, so it opens every live pass of that email.
2. **Stripe Managed Payments is the seller.** Stripe adds, files and pays the sales tax. The Checkout Session sets `managed_payments[enabled]`, so it cannot set tax, receipt or payment method options. The session names its product and price inline, with the tax code `txcd_10503004` (documents to view online, with permanent rights), so no guide needs a product in Stripe.
3. **No account.** The browser that comes back from Stripe gets a random token in the `__session` cookie, the only cookie Firebase Hosting lets through. `guide_devices` stores its SHA-256.
4. **The webhook and the return page grant the pass, whichever runs first.** Each reads the Checkout Session from Stripe's API and inserts one row, unique by session id. A buyer may never reach the return page, and the webhook may arrive after they do.
5. **A full refund or a lost dispute ends the pass it paid for.** A part refund does not, and the buyer's other passes stay. A session that is already refunded when it is read gets a pass that is already revoked, so the order of the events does not matter.
6. **A pass opens the guides in its five newest browsers.** A sixth signs out the oldest, which limits sharing and locks nobody out. Chrome keeps no cookie longer than 400 days, so each paid page sets it again. A holder who stays away longer asks for a link.
7. **The return address works for one hour after the purchase.** It is in the browser's history, so it must not open the guides for as long as the pass does.
8. **Only a released guide can be bought.** The form names its page, and a page that `current.json` does not name is a 404. With no released guide, nothing is for sale.
9. **A test key cannot run next to the real guides.** With `GUIDES_BUCKET` set, a key that is not a live key stops startup. Anyone can pay with Stripe's test card. Without `GUIDES_BUCKET`, a live key stops startup, so [the sandbox](../paywall-sandbox.md) takes no real money.
10. **A holder gets into a new browser with a link by email.** The locked page has a form for the email of the purchase. Its answer is the same with and without a pass, so it tells nobody who bought one. An email gets at most three links an hour.
    - The link works for an hour after the mail went out, more than once: a mail scanner that opens it first must not use it up. It stops working when the last pass of that email is revoked.
    - A `GET` of the address changes nothing. Its page posts the link by itself, and has a button for a browser that runs no script. Each scanner that got a cookie would take one of the pass's five browsers, and most scanners run no script.
    - The mail goes through the outbox ([ADR 0004](0004-mail-outbox-with-scheduled-drain.md)). The drain makes the token when it sends, so the database only ever holds its SHA-256.
11. **No Stripe SDK.** The service makes two calls and checks one signature. `Stripe-Version` is pinned.
12. **Updates by mail are the buyer's choice.** The locked page has a box, "Send me updates about Merit Badge University", that starts empty. A tick goes through the session's metadata to `guide_passes.updates_agreed_at`, the time they agreed. `NULL` is no: that buyer gets access links and nothing else. The box is ours because Stripe's own (`consent_collection`) works only for buyers in the US.

## Consequences

- With no `STRIPE_SECRET_KEY`, the API starts and sells nothing.
- A buyer who changes browser needs working mail (#106), so the pass does not go on sale before it.
- A buyer who mistyped their email at Stripe gets no link. Someone has to correct `guide_passes.email` by hand.
- `EXPECTED_ORIGINS` must name `https://merit-badge.university` before the first sale, or `csrf.Wrap` refuses the form.
- The event platform's session has the same cookie name. The two are on different hosts today. If the app moves to `merit-badge.university`, one of them needs another way.
- `guide_passes` holds the buyer's email with no end date yet. The terms of sale decide how long it stays.
- Nothing sends updates yet. The first one needs an unsubscribe link, and a place to store who used it.
