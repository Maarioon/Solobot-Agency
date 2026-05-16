/**
 * REST API: GET /api/subscriptions
 * Returns current user's subscription status
 */
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/db/client";
import { getActivePlan } from "@/lib/db/queries";
import { getCurrentUserId } from "@/lib/auth/helpers";

import { logger } from "@/lib/utils/logger";
import { handleApiError } from "@/lib/utils/errorHandler";

export async function GET(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) {
      return NextResponse.json(
        { message: "Not authenticated" },
        { status: 401 }
      );
    }

    // Get user's active plan
    const plan = await getActivePlan(userId);

    // Get subscription details
    const { data: subscription } = await supabase
      .from("subscriptions")
      .select("status, current_period_end")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    logger.debug(`Subscription fetched for user: ${userId}`, { userId, plan });

    return NextResponse.json({
      plan: plan || "free",
      status: subscription?.status || "inactive",
      currentPeriodEnd: subscription?.current_period_end || null,
    });
  } catch (error) {
    return handleApiError(error, "GET /api/subscriptions", userId);
  }
}
