-- MIGRATION 003: SUBSCRIPTIONS
-- Supabase-compatible migration: RLS enabled, service-role bypass policy applied
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS, OR REPLACE guards)
-- Depends on: 001_init_users.sql (references public.users)

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. TABLE
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.subscriptions (
  id                     TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  user_id                TEXT UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  plan                   TEXT NOT NULL DEFAULT 'free'
                           CHECK (plan IN ('free', 'starter', 'pro', 'promax')),
  status                 TEXT DEFAULT 'active'
                           CHECK (status IN ('active', 'trialing', 'cancelled', 'past_due', 'paused')),
  stripe_customer_id     TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  current_period_start   TIMESTAMPTZ,
  current_period_end     TIMESTAMPTZ,
  cancel_at_period_end   BOOLEAN DEFAULT FALSE,
  cancelled_at           TIMESTAMPTZ,
  created_at             TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at             TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. INDEXES
-- ─────────────────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id          ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status           ON public.subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer  ON public.subscriptions(stripe_customer_id);

-- Partial index for active subscription period queries (very common in billing logic)
CREATE INDEX IF NOT EXISTS idx_subscriptions_active_period
  ON public.subscriptions(status, current_period_end)
  WHERE status = 'active';

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Scoped to service_role ONLY — billing data must never be directly accessible
-- by anon or authenticated Supabase clients. All access is via the backend API.
DROP POLICY IF EXISTS "service_role_subscriptions_all" ON public.subscriptions;
CREATE POLICY "service_role_subscriptions_all" ON public.subscriptions
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────────────────────
-- 4. TRIGGER: updated_at
-- Uses CREATE OR REPLACE TRIGGER (PostgreSQL 14+, Supabase runs PG 15)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON public.subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
