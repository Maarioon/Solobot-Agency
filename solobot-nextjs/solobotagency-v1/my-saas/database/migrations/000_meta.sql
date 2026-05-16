-- ─────────────────────────────────────────────────────────────────────────────
-- MIGRATION 000: META — Migration tracking table
-- Wired up: every subsequent migration logs itself here on apply.
-- The docker-entrypoint.sh and migrate.sh both read this table to skip
-- already-applied migrations (idempotent run-anywhere design).
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public._migration_log (
  id         SERIAL       PRIMARY KEY,
  file_name  TEXT         UNIQUE NOT NULL,          -- e.g. '001_init_users.sql'
  applied_at TIMESTAMPTZ  DEFAULT NOW() NOT NULL
);

-- Fast lookup by file name (used in every migration run to check if already applied)
CREATE INDEX IF NOT EXISTS idx_migration_log_file_name
  ON public._migration_log (file_name);

-- Self-register: record that 000_meta.sql itself has been applied.
INSERT INTO public._migration_log (file_name)
VALUES ('000_meta.sql')
ON CONFLICT (file_name) DO NOTHING;

