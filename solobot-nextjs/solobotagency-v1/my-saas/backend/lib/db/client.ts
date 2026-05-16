/**
 * SUPABASE CLIENT
 * Server-side Supabase clients for database operations.
 *
 * - `supabase`     → service-role client (full DB access, server-only, bypasses RLS)
 * - `supabaseAnon` → anon client (respects RLS, safe for public/client use)
 *
 * NEVER expose SUPABASE_SERVICE_ROLE_KEY to the browser.
 *
 * Design: clients are lazily created (first access) so that missing env vars
 * throw at runtime (in an API call), not at build time. This prevents
 * `next build` from failing in CI/CD environments where runtime secrets
 * are not injected during the build step.
 */
import { createClient, SupabaseClient } from "@supabase/supabase-js";

function createServiceRoleClient(): SupabaseClient {
  const url     = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key     = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing Supabase env vars: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required."
    );
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function createAnonClient(): SupabaseClient {
  const url     = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing Supabase env vars: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required."
    );
  }

  return createClient(url, anonKey);
}

// Singleton instances — created once on first use, reused across requests.
let _supabase: SupabaseClient | null = null;
let _supabaseAnon: SupabaseClient | null = null;

/**
 * Service-role client — use this in API routes and server components.
 * Bypasses Row Level Security for full, trusted database access.
 */
export function getSupabase(): SupabaseClient {
  if (!_supabase) _supabase = createServiceRoleClient();
  return _supabase;
}

/**
 * Anon client — safe for unauthenticated or public use.
 * Respects Row Level Security policies.
 */
export function getSupabaseAnon(): SupabaseClient {
  if (!_supabaseAnon) _supabaseAnon = createAnonClient();
  return _supabaseAnon;
}

/**
 * Convenience re-exports for backward compatibility.
 * Proxy delegates every property access to the lazily-created singleton.
 * Methods are properly bound to the real client so `this` is never lost
 * inside Supabase query chains (e.g. supabase.from(...).select(...)).
 */
function makeProxy(getter: () => SupabaseClient): SupabaseClient {
  return new Proxy({} as SupabaseClient, {
    get(_, prop) {
      const client = getter();
      const value  = (client as any)[prop];
      return typeof value === "function" ? value.bind(client) : value;
    },
  });
}

export const supabase     = makeProxy(getSupabase);
export const supabaseAnon = makeProxy(getSupabaseAnon);
