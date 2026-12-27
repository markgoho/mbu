-- +goose Up
-- docs/data-model.md, "guide_access_links" (ADR 0009).
--
-- A pass holder on a new browser asks for a link by email. A row is both
-- the mail outbox row (ADR 0004) and the link: the request writes it with
-- no token, and the drain makes the token, mails it and stores only its
-- SHA-256.
--
-- Go writes every time from the clock seam.
CREATE TABLE guide_access_links (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    pass_id         uuid NOT NULL
        CONSTRAINT guide_access_links_pass_id_fkey REFERENCES guide_passes (id) ON DELETE CASCADE,
    -- The page the holder asked from, where the link lands. Both are empty
    -- when it is unknown, and page is empty for the overview.
    badge           text NOT NULL,
    page            text NOT NULL,
    status          text NOT NULL DEFAULT 'pending'
        CONSTRAINT guide_access_links_status_check CHECK (status IN ('pending', 'sent', 'failed')),
    attempts        integer NOT NULL DEFAULT 0
        CONSTRAINT guide_access_links_attempts_check CHECK (attempts >= 0),
    next_attempt_at timestamptz NOT NULL,
    error_id        text,
    token_hash      text
        CONSTRAINT guide_access_links_token_hash_key UNIQUE,
    expires_at      timestamptz,
    used_at         timestamptz,
    created_at      timestamptz NOT NULL,
    CONSTRAINT guide_access_links_sent_check
        CHECK ((status = 'sent') = (token_hash IS NOT NULL) AND (status = 'sent') = (expires_at IS NOT NULL))
);
-- The drain's claim.
CREATE INDEX guide_access_links_due_idx ON guide_access_links (next_attempt_at) WHERE status = 'pending';
-- The hourly limit of a pass, and the cascade.
CREATE INDEX guide_access_links_pass_id_created_at_idx ON guide_access_links (pass_id, created_at);
-- The request looks a pass up by the email of the purchase.
CREATE INDEX guide_passes_email_idx ON guide_passes (email);

GRANT SELECT, INSERT, UPDATE, DELETE ON guide_access_links TO app_runtime;

-- +goose Down
DROP INDEX guide_passes_email_idx;
DROP TABLE guide_access_links;
