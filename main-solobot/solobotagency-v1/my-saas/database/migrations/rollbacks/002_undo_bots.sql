-- ─────────────────────────────────────────────────────────────────────────────
-- ROLLBACK 002: Undo bots table
-- Drops triggers, policies, indexes, and table created in 002_bots.sql.
-- Also removes the 002 entry from _migration_log.
-- WARNING: This will permanently delete all bot data.
-- ─────────────────────────────────────────────────────────────────────────────

-- Remove trigger
DROP TRIGGER IF EXISTS update_bots_updated_at ON public.bots;

-- Remove RLS policy
DROP POLICY IF EXISTS "service_role_bots_all" ON public.bots;

-- Drop indexes (auto-dropped with table, listed for explicitness)
DROP INDEX IF EXISTS public.idx_bots_user_id;
DROP INDEX IF EXISTS public.idx_bots_status;

-- Drop table (CASCADE cleans up chat_messages FK references)
DROP TABLE IF EXISTS public.bots CASCADE;

-- Unregister from migration log
DELETE FROM public._migration_log WHERE file_name = '002_bots.sql';
