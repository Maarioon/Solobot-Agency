-- MIGRATION 001: USERS AND PROFILES
-- Supabase-compatible migration: RLS enabled, service-role bypass policies applied
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS, DROP IF EXISTS guards)

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. TABLES
-- ─────────────────────────────────────────────────────────────────────────────

-- Users table (synced from Clerk via webhook)
CREATE TABLE IF NOT EXISTS public.users (
  id          TEXT PRIMARY KEY,
  email       TEXT UNIQUE NOT NULL,
  name        TEXT,
  image       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);

-- User profiles (extended data)
CREATE TABLE IF NOT EXISTS public.profiles (
  id           TEXT PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url   TEXT,
  bio          TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at   TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.users    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Service‑role bypass policy (scoped to service_role ONLY — not anon/authenticated)
-- The backend uses SUPABASE_SERVICE_ROLE_KEY which automatically bypasses RLS,
-- but these explicit policies serve as documentation and a fallback.
-- NOTE: `TO service_role` ensures anon/authenticated users are NOT granted access.

DROP POLICY IF EXISTS "service_role_users_all" ON public.users;
CREATE POLICY "service_role_users_all" ON public.users
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_profiles_all" ON public.profiles;
CREATE POLICY "service_role_profiles_all" ON public.profiles
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. HELPER FUNCTION: updated_at trigger
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ─────────────────────────────────────────────────────────────────────────────
-- 4. TRIGGERS
-- NOTE: PostgreSQL has no "CREATE TRIGGER IF NOT EXISTS" syntax.
--       We use CREATE OR REPLACE TRIGGER (available in PostgreSQL 14+).
--       Supabase runs PostgreSQL 15, so this is fully supported.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
