/**
 * SUBSCRIPTION PLAN CONFIGURATION
 * Single source of truth for plans, pricing, and what each plan unlocks.
 * Maps Stripe price IDs to internal plan names.
 *
 * TO ADD A NEW PLAN: add an entry here and update the DB check constraint
 * in database/migrations/003_subscriptions.sql
 */

export type PlanKey = "free" | "starter" | "pro" | "promax";

export type PlanConfig = {
  name: string;
  displayName: string;
  stripePriceId: string;
  price: number; // in USD per month
  features: string[];
  botAccess: string[]; // bot IDs this plan can access ("*" = all)
  maxCustomBots: number; // Limit on custom bots created by the user
};

export const plans: Record<PlanKey, PlanConfig> = {
  free: {
    name: "free",
    displayName: "Free",
    stripePriceId: "",
    price: 0,
    features: ["Limited access"],
    botAccess: [],
    maxCustomBots: 0,
  },
  starter: {
    name: "starter",
    displayName: "Starter",
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID ?? "price_starter",
    price: 9,
    features: ["Access to Bot A", "Basic support", "1 workspace"],
    botAccess: ["bot-a"],
    maxCustomBots: 1,
  },
  pro: {
    name: "pro",
    displayName: "Pro",
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID ?? "price_pro",
    price: 29,
    features: ["Access to Bot A & B", "Priority support", "5 workspaces"],
    botAccess: ["bot-a", "bot-b"],
    maxCustomBots: 10,
  },
  promax: {
    name: "promax",
    displayName: "Pro Max",
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PROMAX_PRICE_ID ?? "price_promax",
    price: 79,
    features: ["Access to all bots", "Dedicated support", "Unlimited workspaces"],
    botAccess: ["*"],
    maxCustomBots: 9999,
  },
};

export const planOrder: PlanKey[] = ["free", "starter", "pro", "promax"];
