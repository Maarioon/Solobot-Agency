-- ─────────────────────────────────────────────────────────────────────────────
-- ROLLBACK 003: Undo subscriptions table
-- Drops triggers, policies, indexes, and table created in 003_subscriptions.sql.
-- Also removes the 003 entry from _migration_log.
-- WARNING: This will permanently delete all subscription and billing data.
-- ─────────────────────────────────────────────────────────────────────────────

-- Remove trigger
DROP TRIGGER IF EXISTS update_subscriptions_updated_at ON public.subscriptions;

-- Remove RLS policy
DROP POLICY IF EXISTS "service_role_subscriptions_all" ON public.subscriptions;

-- Drop indexes (auto-dropped with table, listed for explicitness)
DROP INDEX IF EXISTS public.idx_subscriptions_user_id;
DROP INDEX IF EXISTS public.idx_subscriptions_status;
DROP INDEX IF EXISTS public.idx_subscriptions_stripe_customer;
DROP INDEX IF EXISTS public.idx_subscriptions_active_period;

-- Drop table
DROP TABLE IF EXISTS public.subscriptions CASCADE;

-- Unregister from migration log
DELETE FROM public._migration_log WHERE file_name = '003_subscriptions.sql';
