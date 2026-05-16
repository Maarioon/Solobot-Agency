-- ─────────────────────────────────────────────────────────────────────────────
-- ROLLBACK 004: Undo chat_messages table
-- Drops trigger function, trigger, policies, indexes, and table
-- created in 004_chat_messages.sql.
-- Also removes the 004 entry from _migration_log.
-- WARNING: This will permanently delete all chat history.
-- ─────────────────────────────────────────────────────────────────────────────

-- Remove the conditional FK trigger and its function
DROP TRIGGER   IF EXISTS enforce_custom_bot_fk     ON public.chat_messages;
DROP FUNCTION  IF EXISTS public.check_custom_bot_fk();

-- Remove RLS policy
DROP POLICY IF EXISTS "service_role_chat_messages_all" ON public.chat_messages;

-- Drop indexes (auto-dropped with table, listed for explicitness)
DROP INDEX IF EXISTS public.idx_chat_messages_user_bot;
DROP INDEX IF EXISTS public.idx_chat_messages_created;
DROP INDEX IF EXISTS public.idx_chat_messages_bot_type;

-- Drop table
DROP TABLE IF EXISTS public.chat_messages CASCADE;

-- Unregister from migration log
DELETE FROM public._migration_log WHERE file_name = '004_chat_messages.sql';
