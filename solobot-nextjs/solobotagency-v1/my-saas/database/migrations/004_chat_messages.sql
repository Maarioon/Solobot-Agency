-- MIGRATION 004: CHAT MESSAGES
-- Stores messages for bot chat sessions (one row per message)
-- Supabase-compatible migration: RLS enabled, service-role bypass policy applied
-- Idempotent: safe to run multiple times (uses IF NOT EXISTS, OR REPLACE guards)
-- Depends on: 001_init_users.sql (references public.users)
--             002_bots.sql       (references public.bots)

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. TABLE
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  user_id    TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  bot_id     TEXT NOT NULL,     -- ID of the bot (custom DB bot or library bot slug)
  bot_type   TEXT NOT NULL DEFAULT 'custom'
               CHECK (bot_type IN ('custom', 'library')),
               -- 'custom'  → bot_id is a FK to public.bots.id  (enforced by trigger below)
               -- 'library' → bot_id is a library slug (e.g. 'bot-a'), no DB row needed
  role       TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content    TEXT NOT NULL,
  metadata   JSONB DEFAULT '{}',   -- tokens used, model name, latency, etc.
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. INDEXES
-- ─────────────────────────────────────────────────────────────────────────────

-- Most queries filter by user_id + bot_id, ordered by time
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_bot ON public.chat_messages(user_id, bot_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created  ON public.chat_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_bot_type ON public.chat_messages(bot_type);

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. ROW LEVEL SECURITY
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Scoped to service_role ONLY — all access goes through the backend API
DROP POLICY IF EXISTS "service_role_chat_messages_all" ON public.chat_messages;
CREATE POLICY "service_role_chat_messages_all" ON public.chat_messages
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────────────────────
-- 4. CONDITIONAL FK TRIGGER
-- Enforces referential integrity for 'custom' bots (bot_id must exist in
-- public.bots). Library bots have no DB row so the check is skipped for them.
-- Uses CREATE OR REPLACE TRIGGER (PostgreSQL 14+, Supabase runs PG 15)
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION public.check_custom_bot_fk()
RETURNS TRIGGER AS $$
BEGIN
  -- Only enforce FK when bot is a custom (DB-backed) bot
  IF NEW.bot_type = 'custom' THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.bots WHERE id = NEW.bot_id
    ) THEN
      RAISE EXCEPTION
        'Foreign key violation: bot_id "%" does not exist in public.bots (bot_type = ''custom'')',
        NEW.bot_id
        USING ERRCODE = 'foreign_key_violation';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Fires on INSERT and UPDATE (catches both new rows and bot_id changes)
CREATE OR REPLACE TRIGGER enforce_custom_bot_fk
  BEFORE INSERT OR UPDATE OF bot_id, bot_type ON public.chat_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.check_custom_bot_fk();
