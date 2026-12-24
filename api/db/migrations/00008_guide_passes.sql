-- +goose Up
-- docs/data-model.md, "guide_passes and guide_devices" (ADR 0009).
--
-- A pass is one paid Stripe Checkout Session: twelve months of every paid
-- counselor guide. The unique session id is what makes the webhook and
-- the return page grant one pass between them, however often each runs.
-- A pass has no account: who holds it is a device row, or later a link
-- mailed to the email of the purchase.
--
-- Go writes every time from the clock seam.
CREATE TABLE guide_passes (
    id                       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    stripe_session_id        text NOT NULL
        CONSTRAINT guide_passes_stripe_session_id_key UNIQUE,
    -- What a refund or a dispute names. NULL when nothing was charged (a
    -- 100% discount).
    stripe_payment_intent_id text
        CONSTRAINT guide_passes_stripe_payment_intent_id_key UNIQUE,
    email                    text NOT NULL
        CONSTRAINT guide_passes_email_check CHECK (email <> '' AND email = lower(email)),
    starts_at                timestamptz NOT NULL,
    ends_at                  timestamptz NOT NULL,
    revoked_at               timestamptz,
    revoked_reason           text
        CONSTRAINT guide_passes_revoked_reason_check CHECK (revoked_reason IN ('refunded', 'dispute_lost')),
    created_at               timestamptz NOT NULL,
    updated_at               timestamptz NOT NULL,
    CONSTRAINT guide_passes_time_order_check CHECK (starts_at < ends_at),
    CONSTRAINT guide_passes_revoked_check CHECK ((revoked_at IS NULL) = (revoked_reason IS NULL))
);

-- One browser that a pass opens the guides in. The token is in the
-- __session cookie of merit-badge.university, and only its SHA-256 is
-- stored, as in sessions.
CREATE TABLE guide_devices (
    token_hash text PRIMARY KEY,
    pass_id    uuid NOT NULL
        CONSTRAINT guide_devices_pass_id_fkey REFERENCES guide_passes (id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL
);
-- The newest devices of a pass, and the cascade.
CREATE INDEX guide_devices_pass_id_created_at_idx ON guide_devices (pass_id, created_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON guide_passes, guide_devices TO app_runtime;

-- +goose Down
DROP TABLE guide_devices;
DROP TABLE guide_passes;
