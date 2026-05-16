/**
 * STRIPE CHECKOUT — POST /api/stripe/checkout
 * Creates a Stripe Checkout session for the selected plan.
 * Redirects the user to Stripe's hosted payment page.
 * On success, Stripe fires the webhook which activates the subscription.
 */
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth/helpers";
import { stripe } from "@/lib/stripe/client";
import { plans, type PlanKey } from "@/lib/config/plans";
import { rateLimit } from "@/lib/utils/rateLimit";
import { z } from "zod";

const schema = z.object({ plan: z.enum(["starter", "pro", "promax"]) });

import { logger } from "@/lib/utils/logger";
import { handleApiError } from "@/lib/utils/errorHandler";

export async function POST(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    // Auth check
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Rate limit: 10 checkout attempts per minute per user
    const { success } = await rateLimit(userId, { limit: 10, window: 60 });
    if (!success) {
      logger.warn("Rate limit exceeded for Stripe checkout", { userId });
      return NextResponse.json(
        { error: "Too many checkout attempts. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { plan } = schema.parse(body);
    const planConfig = plans[plan as PlanKey];

    logger.info(`Creating Stripe checkout session for plan: ${plan}`, { userId, plan });

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: planConfig.stripePriceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/billing?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/billing?cancelled=true`,
      metadata: { userId: userId, plan },
      subscription_data: {
        metadata: { userId: userId, plan },
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    return handleApiError(error, "POST /api/stripe/checkout", userId);
  }
}
