-- ─────────────────────────────────────────────────────────────────────────────
-- ROLLBACK 005: Undo system resilience tables
-- Drops policies and tables created in 005_system_resilience.sql.
-- Also removes the 005 entry from _migration_log.
-- WARNING: This clears all Stripe idempotency records and rate limit state.
-- ─────────────────────────────────────────────────────────────────────────────

-- Remove RLS policies
DROP POLICY IF EXISTS "service_role_processed_stripe_events" ON public.processed_stripe_events;
DROP POLICY IF EXISTS "service_role_rate_limits"             ON public.rate_limits;

-- Drop tables
DROP TABLE IF EXISTS public.processed_stripe_events CASCADE;
DROP TABLE IF EXISTS public.rate_limits              CASCADE;

-- Unregister from migration log
DELETE FROM public._migration_log WHERE file_name = '005_system_resilience.sql';
