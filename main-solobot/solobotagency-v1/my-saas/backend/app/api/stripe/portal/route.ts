/**
 * STRIPE CUSTOMER PORTAL — POST /api/stripe/portal
 * Opens Stripe's hosted billing portal so users can manage
 * their subscription without you building that UI.
 */
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth/helpers";
import { stripe } from "@/lib/stripe/client";
import { getStripeCustomerId } from "@/lib/db/queries";
import { rateLimit } from "@/lib/utils/rateLimit";

import { logger } from "@/lib/utils/logger";
import { handleApiError } from "@/lib/utils/errorHandler";

export async function POST(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  
  try {
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Rate limit: 20 portal access attempts per minute per user
    const { success } = await rateLimit(userId, { limit: 20, window: 60 });
    if (!success) {
      logger.warn("Rate limit exceeded for Stripe billing portal", { userId });
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const customerId = await getStripeCustomerId(userId);
    if (!customerId) {
      logger.warn("Stripe portal requested but no customer ID found", { userId });
      return NextResponse.json({ error: "No billing account found" }, { status: 404 });
    }

    logger.info("Opening Stripe billing portal", { userId, customerId });

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/billing`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (error) {
    return handleApiError(error, "POST /api/stripe/portal", userId);
  }
}
