/**
 * SUPABASE CLIENT
 * Server-side Supabase clients for database operations.
 *
 * - `supabase`     → service-role client (full DB access, server-only, bypasses RLS)
 * - `supabaseAnon` → anon client (respects RLS, safe for public/client use)
 *
 * NEVER expose SUPABASE_SERVICE_ROLE_KEY to the browser.
 */
import { createClient, SupabaseClient } from "@supabase/supabase-js";

function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}. ` +
      `Set it in .env.local (dev) or your deployment environment (prod).`
    );
  }
  return value;
}

let _supabase: SupabaseClient | null = null;
let _supabaseAnon: SupabaseClient | null = null;

/**
 * Service-role client — use this in API routes and server components.
 * Bypasses Row Level Security for full, trusted database access.
 */
export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    _supabase = createClient(
      getEnv("NEXT_PUBLIC_SUPABASE_URL"),
      getEnv("SUPABASE_SERVICE_ROLE_KEY"),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );
  }
  return _supabase;
}

/**
 * Anon client — safe for unauthenticated or client-side use.
 * Respects Row Level Security policies.
 */
export function getSupabaseAnon(): SupabaseClient {
  if (!_supabaseAnon) {
    _supabaseAnon = createClient(
      getEnv("NEXT_PUBLIC_SUPABASE_URL"),
      getEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
    );
  }
  return _supabaseAnon;
}

// Convenience singleton exports — these are lazily initialised on first access.
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

export const supabaseAnon: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabaseAnon() as unknown as Record<string | symbol, unknown>)[prop];
  },
});
