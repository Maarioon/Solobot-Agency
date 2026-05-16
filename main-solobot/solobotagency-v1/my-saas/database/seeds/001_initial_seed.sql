-- SEED DATA — Development Only
-- Creates test users, bots, and subscriptions for local development.
-- NOTE: This project uses Clerk for authentication (not NextAuth).
--       User rows are normally created via the Clerk webhook (user.created event).
--       This seed bypasses that for local testing convenience.
--
-- Run after all migrations:
--   bash database/seeds/seed.sh
-- Or paste into the Supabase SQL Editor.

-- ─────────────────────────────────────────────────────────────────────────────
-- USER 1: Free Plan
-- ─────────────────────────────────────────────────────────────────────────────

INSERT INTO public.users (id, email, name, image)
VALUES ('user-free-001', 'free@example.com', 'Free User', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, display_name, bio)
VALUES ('user-free-001', 'Free User', 'Testing free plan')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.subscriptions (user_id, plan, status, stripe_customer_id)
VALUES ('user-free-001', 'free', 'active', NULL)
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.bots (id, user_id, name, description, config, status)
VALUES ('bot-free-001', 'user-free-001', 'Free Bot', 'A test bot on free plan', '{"max_requests": 100}', 'active')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────────────────────
-- USER 2: Starter Plan
-- ─────────────────────────────────────────────────────────────────────────────

INSERT INTO public.users (id, email, name, image)
VALUES ('user-starter-001', 'starter@example.com', 'Starter User', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, display_name, bio)
VALUES ('user-starter-001', 'Starter User', 'Testing starter plan')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.subscriptions (user_id, plan, status, stripe_customer_id)
VALUES ('user-starter-001', 'starter', 'active', 'cus_starter_001')
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.bots (id, user_id, name, description, config, status)
VALUES ('bot-starter-001', 'user-starter-001', 'Starter Bot', 'A test bot on starter plan', '{"max_requests": 1000}', 'active')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────────────────────
-- USER 3: Pro Plan
-- ─────────────────────────────────────────────────────────────────────────────

INSERT INTO public.users (id, email, name, image)
VALUES ('user-pro-001', 'pro@example.com', 'Pro User', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, display_name, bio)
VALUES ('user-pro-001', 'Pro User', 'Testing pro plan')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.subscriptions (user_id, plan, status, stripe_customer_id)
VALUES ('user-pro-001', 'pro', 'active', 'cus_pro_001')
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.bots (id, user_id, name, description, config, status)
VALUES
  ('bot-pro-001', 'user-pro-001', 'Pro Bot 1', 'First test bot on pro plan',  '{"max_requests": 10000}', 'active'),
  ('bot-pro-002', 'user-pro-001', 'Pro Bot 2', 'Second test bot on pro plan', '{"max_requests": 10000}', 'paused')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────────────────────
-- USER 4: ProMax Plan
-- ─────────────────────────────────────────────────────────────────────────────

INSERT INTO public.users (id, email, name, image)
VALUES ('user-promax-001', 'promax@example.com', 'ProMax User', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, display_name, bio)
VALUES ('user-promax-001', 'ProMax User', 'Testing promax plan')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.subscriptions (user_id, plan, status, stripe_customer_id)
VALUES ('user-promax-001', 'promax', 'active', 'cus_promax_001')
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.bots (id, user_id, name, description, config, status)
VALUES ('bot-promax-001', 'user-promax-001', 'ProMax Bot', 'Test bot on promax plan with unlimited requests', '{"max_requests": "unlimited"}', 'active')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────────────────────
-- SAMPLE CHAT MESSAGES (optional — useful for UI testing)
-- ─────────────────────────────────────────────────────────────────────────────

INSERT INTO public.chat_messages (id, user_id, bot_id, bot_type, role, content)
VALUES
  ('msg-001', 'user-pro-001', 'bot-a', 'library', 'user',      'Hello! What can you help me with?'),
  ('msg-002', 'user-pro-001', 'bot-a', 'library', 'assistant', 'Hi! I am Bot A. I can assist you with a variety of tasks. What would you like to do?')
ON CONFLICT (id) DO NOTHING;
