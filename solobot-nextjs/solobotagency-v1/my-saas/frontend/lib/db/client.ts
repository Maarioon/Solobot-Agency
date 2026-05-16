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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
  throw new Error(
    "Missing Supabase environment variables. " +
    "Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY."
  );
}

/**
 * Service-role client — use this in API routes and server components.
 * Bypasses Row Level Security for full, trusted database access.
 */
export const supabase: SupabaseClient = createClient(
  supabaseUrl,
  supabaseServiceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

/**
 * Anon client — safe for unauthenticated or client-side use.
 * Respects Row Level Security policies.
 */
export const supabaseAnon: SupabaseClient = createClient(
  supabaseUrl,
  supabaseAnonKey
);
