/**
 * RATE LIMITING
 * Simple in-memory rate limiter for API routes.
 * In production: replace with Upstash Redis for persistence across instances.
 *
 * Usage in an API route:
 *   const { success } = await rateLimit(req, { limit: 10, window: 60 })
 *   if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 })
 */

import { checkRateLimit } from "@/lib/db/queries";

interface RateLimitOptions {
  limit: number;
  window: number;
}

export async function rateLimit(identifier: string, options: RateLimitOptions) {
  // Uses Supabase table "rate_limits" for distributed Vercel deployment support.
  return await checkRateLimit(identifier, options.limit, options.window);
}
