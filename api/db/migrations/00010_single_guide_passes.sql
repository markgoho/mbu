-- +goose Up
-- docs/data-model.md, "guide_passes, guide_devices and guide_access_links"
-- (ADR 0009).
--
-- A pass opens one counselor guide, or every one when badge is NULL. The
-- passes sold so far open every guide, so NULL is right for them.
ALTER TABLE guide_passes ADD COLUMN badge text
    CONSTRAINT guide_passes_badge_check CHECK (badge <> '');

-- When the buyer ticked "Send me updates about Merit Badge University" on
-- the locked page. NULL is no: nobody may mail them anything but links.
ALTER TABLE guide_passes ADD COLUMN updates_agreed_at timestamptz;

-- One browser can now hold several passes, each a row with the same token.
-- The new key holds the old one, so no row can break it.
ALTER TABLE guide_devices DROP CONSTRAINT guide_devices_pkey;
ALTER TABLE guide_devices ADD CONSTRAINT guide_devices_pkey PRIMARY KEY (token_hash, pass_id);

-- +goose Down
DELETE FROM guide_devices d USING guide_devices o
 WHERE d.token_hash = o.token_hash AND d.pass_id > o.pass_id;
ALTER TABLE guide_devices DROP CONSTRAINT guide_devices_pkey;
ALTER TABLE guide_devices ADD CONSTRAINT guide_devices_pkey PRIMARY KEY (token_hash);
ALTER TABLE guide_passes DROP COLUMN updates_agreed_at;
ALTER TABLE guide_passes DROP COLUMN badge;
