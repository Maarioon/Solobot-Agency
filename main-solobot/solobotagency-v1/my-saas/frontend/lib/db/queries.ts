/**
 * DATABASE QUERIES
 * All DB interactions live here. Never write raw queries in route files.
 * Uses the Supabase JS client (service-role) for type-safe, fluent queries.
 */
import { supabase } from "./client";

/** Get the active plan for a user (returns null if no active subscription) */
export async function getActivePlan(userId: string): Promise<string | null> {
  if (!userId) return null;

  try {
    const { data, error } = await supabase
      .from("subscriptions")
      .select("plan")
      .eq("user_id", userId)
      .eq("status", "active")
      .limit(1)
      .single();

    if (error || !data) return null;
    return data.plan ?? null;
  } catch (error) {
    console.error("Error getting active plan:", error);
    return null;
  }
}

/** Create or update a user's subscription after successful payment */
export async function updateSubscription(
  userId: string,
  plan: string,
  status: string,
  stripeCustomerId: string,
  stripeSubscriptionId?: string
): Promise<void> {
  try {
    const { error } = await supabase
      .from("subscriptions")
      .upsert(
        {
          user_id: userId,
          plan,
          status,
          stripe_customer_id: stripeCustomerId,
          stripe_subscription_id: stripeSubscriptionId ?? null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

    if (error) throw error;
  } catch (error) {
    console.error("Error updating subscription:", error);
    throw error;
  }
}

/** Get subscription by Stripe subscription ID */
export async function getSubscriptionByStripeId(stripeSubscriptionId: string) {
  try {
    const { data, error } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("stripe_subscription_id", stripeSubscriptionId)
      .limit(1)
      .single();

    if (error || !data) return null;
    return data;
  } catch (error) {
    console.error("Error getting subscription by Stripe ID:", error);
    return null;
  }
}

/** Get Stripe customer ID for a user */
export async function getStripeCustomerId(
  userId: string
): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from("subscriptions")
      .select("stripe_customer_id")
      .eq("user_id", userId)
      .limit(1)
      .single();

    if (error || !data) return null;
    return data.stripe_customer_id ?? null;
  } catch (error) {
    console.error("Error getting Stripe customer ID:", error);
    return null;
  }
}

/** Get user profile by ID */
export async function getUserProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !data) return null;
    return data;
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
}

/** Get user by ID */
export async function getUser(userId: string) {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !data) return null;
    return data;
  } catch (error) {
    console.error("Error getting user:", error);
    return null;
  }
}

/** Get user by email */
export async function getUserByEmail(email: string) {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !data) return null;
    return data;
  } catch (error) {
    console.error("Error getting user by email:", error);
    return null;
  }
}

/** Get all bots for a user */
export async function getUserBots(userId: string) {
  try {
    const { data, error } = await supabase
      .from("bots")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) return [];
    return data ?? [];
  } catch (error) {
    console.error("Error getting user bots:", error);
    return [];
  }
}

/** Get a specific bot */
export async function getBot(botId: string) {
  try {
    const { data, error } = await supabase
      .from("bots")
      .select("*")
      .eq("id", botId)
      .single();

    if (error || !data) return null;
    return data;
  } catch (error) {
    console.error("Error getting bot:", error);
    return null;
  }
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
    console.error("Error upserting user and profile:", error);
    throw error;
  }
}

/** Delete user from Clerk webhook */
export async function deleteUser(id: string) {
  try {
    const { error } = await supabase.from("users").delete().eq("id", id);
    if (error) throw error;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}

/** Count custom bots created by a user */
export async function countUserBots(userId: string): Promise<number> {
  try {
    const { count, error } = await supabase
      .from("bots")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);
    
    if (error) throw error;
    return count ?? 0;
  } catch (error) {
    console.error("Error counting user bots:", error);
    return 0;
  }
}

/** Create a new custom bot */
export async function createBot(
  userId: string,
  name: string,
  description: string | null,
  config: any = {}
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
    console.error("Error creating bot:", error);
    throw error;
  }
}

/** Safely attempt to mark Stripe event as processed using Postgres PK lock to stop race conditions */
export async function markEventProcessed(eventId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("processed_stripe_events")
      .insert({ id: eventId });
    
    // If there is an error, it's likely a primary key violation (duplicate)
    if (error) return false;
    
    return true; // Successfully inserted, meaning it's a new event
  } catch (error) {
    return false; // Fail secure
  }
}

/** DB-backed Rate Limiter Evaluator */
export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowSecs: number
): Promise<{ success: boolean; remaining: number }> {
  const now = Date.now();
  
  try {
    // Fetch existing record
    const { data, error } = await supabase
      .from("rate_limits")
      .select("*")
      .eq("identifier", identifier)
      .single();

    if (!data || error) {
      // Create new record
      await supabase.from("rate_limits").insert({
        identifier,
        count: 1,
        reset_at: now + windowSecs * 1000,
      });
      return { success: true, remaining: limit - 1 };
    }

    // Has exactly expired? Reset.
    if (now > data.reset_at) {
      await supabase
        .from("rate_limits")
        .update({ count: 1, reset_at: now + windowSecs * 1000 })
        .eq("identifier", identifier);
      return { success: true, remaining: limit - 1 };
    }

    // Limit exceeded?
    if (data.count >= limit) {
      return { success: false, remaining: 0 };
    }

    // Increment
    await supabase
      .from("rate_limits")
      .update({ count: data.count + 1 })
      .eq("identifier", identifier);
      
    return { success: true, remaining: limit - data.count - 1 };
  } catch (error) {
    console.error("Rate Limiter DB Error:", error);
    // Fail open if database crashes, so users aren't locked out of the app.
    return { success: true, remaining: 1 };
  }
}
