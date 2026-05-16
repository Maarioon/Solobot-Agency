/**
 * STRIPE WEBHOOK — POST /api/stripe/webhook
 * Receives payment events from Stripe after a successful payment.
 *
 * SECURITY: Verifies Stripe signature before processing anything.
 * RELIABILITY: Checks idempotency — skips events already processed.
 *
 * Key events handled:
 *   checkout.session.completed → activate subscription
 *   customer.subscription.updated → update plan
 *   customer.subscription.deleted → cancel subscription
 */
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import { updateSubscription, markEventProcessed } from "@/lib/db/queries";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // IDEMPOTENCY: Safely attempt to insert the event into Postgres.
  // If it's a duplicate, the Database will reject the PK violation perfectly.
  const isNewEvent = await markEventProcessed(event.id);
  if (!isNewEvent) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const plan = session.metadata?.plan;
        const subscriptionId = session.subscription as string | undefined;
        if (userId && plan) {
          await updateSubscription(userId, plan, "active", session.customer as string, subscriptionId);
        }
        break;
      }
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        // Handle plan upgrades/downgrades
        if (sub.customer && sub.id && sub.metadata?.userId) {
          const newPlan = sub.items.data[0]?.price.metadata?.plan || "pro"; // Default to pro if not set
          await updateSubscription(
            sub.metadata.userId,
            newPlan,
            sub.status === "active" ? "active" : "paused",
            sub.customer as string,
            sub.id
          );
        }
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        // Handle cancellation
        if (sub.customer && sub.id && sub.metadata?.userId) {
          await updateSubscription(
            sub.metadata.userId,
            "free",
            "cancelled",
            sub.customer as string,
            sub.id
          );
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
