-- MIGRATION 006: ATOMIC RATE LIMIT FUNCTION
-- Replaces the application-level read-modify-write with a single atomic Postgres
-- INSERT ... ON CONFLICT DO UPDATE, eliminating the race condition under concurrent load.
-- Idempotent: CREATE OR REPLACE is safe to re-run.

CREATE OR REPLACE FUNCTION public.increment_rate_limit(
  p_identifier  TEXT,
  p_limit       INTEGER,
  p_window_ms   BIGINT
) RETURNS TABLE(allowed BOOLEAN, remaining INTEGER)
LANGUAGE plpgsql AS $$
DECLARE
  v_now   BIGINT  := (EXTRACT(EPOCH FROM clock_timestamp()) * 1000)::BIGINT;
  v_count INTEGER;
BEGIN
  -- Single atomic operation: insert the first request for this window,
  -- or bump the counter if the window is still open, or reset if it expired.
  INSERT INTO public.rate_limits (identifier, count, reset_at)
  VALUES (p_identifier, 1, v_now + p_window_ms)
  ON CONFLICT (identifier) DO UPDATE SET
    count    = CASE
                 WHEN public.rate_limits.reset_at < v_now THEN 1                          -- window expired → reset
                 ELSE LEAST(public.rate_limits.count + 1, p_limit + 1)                   -- cap at limit+1 to prevent integer overflow on hammered endpoints
               END,
    reset_at = CASE
                 WHEN public.rate_limits.reset_at < v_now THEN v_now + p_window_ms        -- new window
                 ELSE public.rate_limits.reset_at                                         -- keep existing window
               END
  RETURNING public.rate_limits.count INTO v_count;

  RETURN QUERY SELECT
    (v_count <= p_limit)::BOOLEAN  AS allowed,
    GREATEST(p_limit - v_count, 0)::INTEGER AS remaining;
END;
$$;

-- Grant execute to the service role used by the backend
GRANT EXECUTE ON FUNCTION public.increment_rate_limit(TEXT, INTEGER, BIGINT) TO service_role;
