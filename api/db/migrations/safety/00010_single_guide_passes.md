# 00010_single_guide_passes

## ADD CONSTRAINT ... UNIQUE / PRIMARY KEY / EXCLUDE

```sql
ALTER TABLE guide_devices ADD CONSTRAINT guide_devices_pkey PRIMARY KEY (token_hash, pass_id);
```

The key this replaces is `PRIMARY KEY (token_hash)`, so every existing `token_hash` is already unique, and a pair that starts with it is too. `pass_id` is `NOT NULL` in `00008_guide_passes.sql`. Both statements run in the migration's one transaction, so no row can arrive between them.
