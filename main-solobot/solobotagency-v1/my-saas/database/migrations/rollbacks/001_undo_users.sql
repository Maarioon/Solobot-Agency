-- ─────────────────────────────────────────────────────────────────────────────
-- ROLLBACK 001: Undo users + profiles
-- Drops triggers, functions, policies, indexes, and tables created in 001_init_users.sql
-- Also removes the 001 entry from _migration_log.
-- WARNING: This will permanently delete all user and profile data.
-- ─────────────────────────────────────────────────────────────────────────────

-- Remove triggers first (they depend on the tables)
DROP TRIGGER IF EXISTS update_users_updated_at    ON public.users;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;

-- Remove the shared trigger function (only safe here — no other table uses it yet at this point)
-- NOTE: If 002+ have been applied, do NOT drop this — it is shared across tables.
-- DROP FUNCTION IF EXISTS public.update_updated_at_column();

-- Remove RLS policies
DROP POLICY IF EXISTS "service_role_users_all"    ON public.users;
DROP POLICY IF EXISTS "service_role_profiles_all" ON public.profiles;

-- Remove indexes (dropped automatically with tables, but listed for clarity)
DROP INDEX IF EXISTS public.idx_users_email;

-- Drop tables (CASCADE removes any dependent objects e.g. FK references from bots)
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.users    CASCADE;

-- Unregister from migration log
DELETE FROM public._migration_log WHERE file_name = '001_init_users.sql';
