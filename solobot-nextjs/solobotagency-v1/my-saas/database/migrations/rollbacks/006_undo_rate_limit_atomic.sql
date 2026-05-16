-- ROLLBACK 006: Remove atomic rate limit function
DROP FUNCTION IF EXISTS public.increment_rate_limit(TEXT, INTEGER, BIGINT);
