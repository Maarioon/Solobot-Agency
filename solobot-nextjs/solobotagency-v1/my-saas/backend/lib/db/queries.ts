/**
 * DATABASE QUERIES
 * All DB interactions live here. Never write raw queries in route files.
 * Uses the Supabase JS client (service-role) for type-safe, fluent queries.
 */
import { supabase } from "./client";
import { logger } from "@/lib/utils/logger";

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * PGRST116 = Supabase's "the query returned 0 rows" code when you call .single().
 * This is expected behaviour (e.g. user has no subscription) — NOT a real DB error.
 * Any other error code means the DB is down, permission denied, etc. — and should
 * propagate so the route's handleApiError can respond with a correct 500.
 */
function isNotFoundError(error: { code?: string } | null): boolean {
  return error?.code === "PGRST116";
}

// ─────────────────────────────────────────────────────────────────────────────
// SUBSCRIPTIONS
// ─────────────────────────────────────────────────────────────────────────────

/** Get the active plan for a user (returns null if no active subscription).
 *  Includes 'trialing' — Stripe trial users should have full plan access. */
export async function getActivePlan(userId: string): Promise<string | null> {
  if (!userId) return null;

  const { data, error } = await supabase
    .from("subscriptions")
    .select("plan")
    .eq("user_id", userId)
    .in("status", ["active", "trialing"])
    .limit(1)
    .single();

  // PGRST116 = "no rows returned" — user simply has no subscription (not a real error)
  if (error && !isNotFoundError(error)) throw error;
  if (!data) return null;
  return data.plan ?? null;
}

/**
 * Create or update a user's subscription after a Stripe event.
 *
 * currentPeriodStart / currentPeriodEnd are ISO-8601 strings.
 * These map to the `current_period_start` and `current_period_end` columns in
 * the subscriptions table (TIMESTAMPTZ). They are optional because not all
 * events supply them (e.g. deletion events don't need a period).
 */
export async function updateSubscription(
  userId: string,
  plan: string,
  status: string,
  stripeCustomerId: string,
  stripeSubscriptionId?: string,
  currentPeriodStart?: string,
  currentPeriodEnd?: string
): Promise<void> {
  const { error } = await supabase
    .from("subscriptions")
    .upsert(
      {
        user_id:                userId,
        plan,
        status,
        stripe_customer_id:     stripeCustomerId,
        stripe_subscription_id: stripeSubscriptionId ?? null,
        // Only write period columns when values are available — avoids
        // accidentally nulling them out on events that don't carry dates.
        ...(currentPeriodStart !== undefined && { current_period_start: currentPeriodStart }),
        ...(currentPeriodEnd   !== undefined && { current_period_end:   currentPeriodEnd }),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

  if (error) throw error;
}

/** Get subscription details for a user (status + billing period).
 *  Includes 'trialing' so trial users see their subscription in the dashboard. */
export async function getSubscriptionDetails(userId: string) {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("status, current_period_end, plan")
    .eq("user_id", userId)
    .in("status", ["active", "trialing"])
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Get subscription by Stripe subscription ID */
export async function getSubscriptionByStripeId(stripeSubscriptionId: string) {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("stripe_subscription_id", stripeSubscriptionId)
    .limit(1)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Get Stripe customer ID for a user */
export async function getStripeCustomerId(
  userId: string
): Promise<string | null> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .limit(1)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data?.stripe_customer_id ?? null;
}

// ─────────────────────────────────────────────────────────────────────────────
// USERS & PROFILES
// ─────────────────────────────────────────────────────────────────────────────

/** Get user profile by ID */
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Get user by ID */
export async function getUser(userId: string) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Get user by email */
export async function getUserByEmail(email: string) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Upsert user from Clerk webhook */
export async function upsertUser(
  id: string,
  email: string,
  name: string | null = null,
  image: string | null = null
) {
  try {
    // 1. Upsert core user data
    const { error: userError } = await supabase
      .from("users")
      .upsert(
        { id, email, name, image, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      );
    if (userError) throw userError;

    // 2. Initialize or update profile skeleton
    const { error: profileError } = await supabase
      .from("profiles")
      .upsert(
        { 
          id, 
          display_name: name, 
          avatar_url: image,
          updated_at: new Date().toISOString() 
        },
        { onConflict: "id" }
      );
    if (profileError) throw profileError;

  } catch (error) {
    logger.error("Error upserting user and profile", error);
    throw error;
  }
}

/** Delete user from Clerk webhook */
export async function deleteUser(id: string) {
  try {
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) throw error;
  } catch (error) {
    logger.error("Error deleting user", error);
    throw error;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// BOTS
// ─────────────────────────────────────────────────────────────────────────────

/** Get all bots for a user */
export async function getUserBots(userId: string) {
  const { data, error } = await supabase
    .from("bots")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  // Propagate real DB errors — swallowing them would show users an empty bot list
  // when the DB is down, leading to silent data loss and confusing UX.
  if (error) throw error;
  return data ?? [];
}

/** Get a specific bot */
export async function getBot(botId: string) {
  const { data, error } = await supabase
    .from("bots")
    .select("*")
    .eq("id", botId)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Count custom bots created by a user */
export async function countUserBots(userId: string): Promise<number> {
  const { count, error } = await supabase
    .from("bots")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  if (error) throw error;
  return count ?? 0;
}

type CustomBotConfig = {
  systemPrompt?: string;
  model?:        string;
  maxTokens?:    number;
  [key: string]: unknown;
};

/** Create a new custom bot */
export async function createBot(
  userId: string,
  name: string,
  description: string | null,
  config: CustomBotConfig = {}
) {
  try {
    const { data, error } = await supabase
      .from("bots")
      .insert({
        user_id: userId,
        name,
        description,
        config,
        status: "active",
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    logger.error("Error creating bot", error);
    throw error;
  }
}

/** Update a custom bot — only the owner can update */
export async function updateBot(
  botId: string,
  userId: string,
  updates: { name?: string; description?: string | null; status?: string; config?: Record<string, unknown> }
) {
  const { data, error } = await supabase
    .from("bots")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", botId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

/** Delete a custom bot — only the owner can delete */
export async function deleteBot(botId: string, userId: string): Promise<boolean> {
  const { error } = await supabase
    .from("bots")
    .delete()
    .eq("id", botId)
    .eq("user_id", userId);

  if (error) throw error;
  return true;
}

/** Get subscription status for a user (includes past_due / paused) */
export async function getSubscriptionStatus(userId: string): Promise<string | null> {
  if (!userId) return null;
  const { data, error } = await supabase
    .from("subscriptions")
    .select("status, plan")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data?.status ?? null;
}

/**
 * Get plan + status in one round-trip — used by guardAccess to avoid two DB calls
 * on every chat message. Only returns the plan when the status is active/trialing.
 */
export async function getSubscriptionForAccess(
  userId: string
): Promise<{ plan: string | null; status: string | null }> {
  if (!userId) return { plan: null, status: null };

  const { data, error } = await supabase
    .from("subscriptions")
    .select("plan, status")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && !isNotFoundError(error)) throw error;
  if (!data) return { plan: null, status: null };

  const activePlan = ["active", "trialing"].includes(data.status) ? data.plan : null;
  return { plan: activePlan, status: data.status };
}

/** Update a user's profile fields — bio and avatar_url accept null to clear them */
export async function updateUserProfile(
  userId: string,
  updates: { display_name?: string | null; bio?: string | null; avatar_url?: string | null }
) {
  const { data, error } = await supabase
    .from("profiles")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", userId)
    .select()
    .single();

  if (error && !isNotFoundError(error)) throw error;
  return data ?? null;
}

// ─────────────────────────────────────────────────────────────────────────────
// SYSTEM RESILIENCE
// ─────────────────────────────────────────────────────────────────────────────

/** Safely attempt to mark Stripe event as processed using Postgres PK lock to stop race conditions */
export async function markEventProcessed(eventId: string): Promise<boolean> {
  const { error } = await supabase
    .from("processed_stripe_events")
    .insert({ id: eventId });

  if (!error) return true;

  // 23505 = unique_violation — PK conflict means this is a known duplicate, not a real error
  if (error.code === "23505") return false;

  // Any other DB error is unexpected — log it and fail secure (skip the event)
  logger.error("markEventProcessed DB error — event skipped", error, { eventId });
  return false;
}

/**
 * Atomic DB-backed rate limiter.
 * Delegates to the increment_rate_limit Postgres function (migration 006) which
 * uses INSERT ... ON CONFLICT DO UPDATE in a single round-trip — no read-modify-write
 * race condition under concurrent load.
 */
export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowSecs: number
): Promise<{ success: boolean; remaining: number }> {
  try {
    const { data, error } = await supabase.rpc("increment_rate_limit", {
      p_identifier: identifier,
      p_limit:      limit,
      p_window_ms:  windowSecs * 1000,
    });

    if (error) throw error;

    const row = Array.isArray(data) ? data[0] : data;
    return {
      success:   row?.allowed   ?? true,
      remaining: row?.remaining ?? 1,
    };
  } catch (error) {
    // Fail open: if the DB is unreachable, don't lock users out of the app.
    logger.error("Rate Limiter DB Error", error);
    return { success: true, remaining: 1 };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CHAT MESSAGES (004_chat_messages.sql)
// ─────────────────────────────────────────────────────────────────────────────

/** Get paginated chat history for a user + bot combination */
export async function getChatHistory(
  userId: string,
  botId: string,
  limit: number = 50
) {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("user_id", userId)
    .eq("bot_id", botId)
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

/** Save a single chat message.
 *  bot_type MUST be supplied — the DB trigger enforces a FK to public.bots
 *  when bot_type = 'custom', and skips it for 'library' bots. */
export async function saveChatMessage(
  userId: string,
  botId: string,
  botType: "custom" | "library",
  role: "user" | "assistant" | "system",
  content: string,
  metadata: Record<string, unknown> = {}
) {
  try {
    const { data, error } = await supabase
      .from("chat_messages")
      .insert({ user_id: userId, bot_id: botId, bot_type: botType, role, content, metadata })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    logger.error("Error saving chat message", error);
    throw error;
  }
}

/** Delete all chat messages for a user + bot (e.g. "Clear chat" button) */
export async function clearChatHistory(userId: string, botId: string) {
  try {
    const { error } = await supabase
      .from("chat_messages")
      .delete()
      .eq("user_id", userId)
      .eq("bot_id", botId);

    if (error) throw error;
  } catch (error) {
    logger.error("Error clearing chat history", error);
    throw error;
  }
}
