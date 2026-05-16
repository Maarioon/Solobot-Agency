-- MIGRATION 005: SYSTEM RESILIENCE
-- Creates tables for Stripe webhook idempotency and distributed rate limiting.
-- Supabase-compatible migration: RLS enabled, service-role bypass policies applied
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS, DROP IF EXISTS guards)

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. STRIPE EVENTS IDEMPOTENCY TABLE
-- Prevents double-processing of Stripe webhook events (PK violation = duplicate)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.processed_stripe_events (
  id         TEXT PRIMARY KEY,          -- Stripe event ID (e.g. evt_xxx)
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.processed_stripe_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "service_role_processed_stripe_events" ON public.processed_stripe_events;
CREATE POLICY "service_role_processed_stripe_events" ON public.processed_stripe_events
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. API RATE LIMITING TABLE
-- Distributed rate limiter backed by Postgres (works across Vercel Edge instances)
-- Tracks request counts per identifier (userId, IP, etc.) within a time window.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.rate_limits (
  identifier TEXT    PRIMARY KEY,       -- e.g. "userId:routeName"
  count      INTEGER DEFAULT 1 NOT NULL,
  reset_at   BIGINT  NOT NULL           -- Unix timestamp in ms when the window resets
);

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "service_role_rate_limits" ON public.rate_limits;
CREATE POLICY "service_role_rate_limits" ON public.rate_limits
  TO service_role
  USING (true)
  WITH CHECK (true);
