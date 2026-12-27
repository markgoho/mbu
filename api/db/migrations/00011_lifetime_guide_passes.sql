-- +goose Up
-- docs/data-model.md, "guide_passes, guide_devices and guide_access_links"
-- (ADR 0009).
--
-- A pass is for life: only revoked_at ends one. The passes sold so far,
-- all of them in the sandbox, become lifetime ones too. Dropping the
-- column also drops guide_passes_time_order_check, which names it.
ALTER TABLE guide_passes DROP COLUMN ends_at;

-- +goose Down
ALTER TABLE guide_passes ADD COLUMN ends_at timestamptz;
UPDATE guide_passes SET ends_at = starts_at + interval '12 months';
ALTER TABLE guide_passes ALTER COLUMN ends_at SET NOT NULL;
ALTER TABLE guide_passes ADD CONSTRAINT guide_passes_time_order_check CHECK (starts_at < ends_at);
