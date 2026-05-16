/**
 * STRIPE HELPERS
 * Functions for working with Stripe data.
 */
import { plans, type PlanKey } from "@/lib/config/plans";

/** Map a Stripe price ID to an internal plan name */
export function getPlanFromPriceId(priceId: string): PlanKey | null {
  const entry = Object.entries(plans).find(
    ([, config]) => config.stripePriceId === priceId
  );
  return entry ? (entry[0] as PlanKey) : null;
}

/** Format a Stripe amount (in pence/cents) to a display string */
export function formatAmount(amount: number, currency: string = "usd"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}
