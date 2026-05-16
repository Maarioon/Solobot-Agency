-- MIGRATION 002: BOTS TABLE
-- Supabase-compatible migration: RLS enabled, service-role bypass policy applied
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS, OR REPLACE guards)
-- Depends on: 001_init_users.sql (references public.users)

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. TABLE
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.bots (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  user_id     TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  config      JSONB DEFAULT '{}',
  status      TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'archived')),
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. INDEXES
-- ─────────────────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_bots_user_id ON public.bots(user_id);
CREATE INDEX IF NOT EXISTS idx_bots_status  ON public.bots(status);

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.bots ENABLE ROW LEVEL SECURITY;

-- Scoped to service_role ONLY — anon/authenticated users cannot access this table
-- directly. All access goes through the backend API using the service-role key.
DROP POLICY IF EXISTS "service_role_bots_all" ON public.bots;
CREATE POLICY "service_role_bots_all" ON public.bots
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────────────────────
-- 4. TRIGGER: updated_at
-- Uses CREATE OR REPLACE TRIGGER (PostgreSQL 14+, Supabase runs PG 15)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE TRIGGER update_bots_updated_at
  BEFORE UPDATE ON public.bots
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
