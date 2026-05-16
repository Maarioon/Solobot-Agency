/**
 * STRIPE CLIENT
 * Lazily-created Stripe singleton — mirrors the Supabase client pattern.
 *
 * Why lazy? `new Stripe(key!)` runs at module import time. If STRIPE_SECRET_KEY
 * is absent during `next build` (common in CI/CD), the build crashes silently.
 * Lazy init defers the error until the first actual API call, which is the
 * correct place to fail (at runtime, not build time).
 *
 * The exported `stripe` proxy is a drop-in replacement — all call sites remain
 * unchanged (e.g. stripe.checkout.sessions.create(...) still works perfectly).
 */
import Stripe from "stripe";

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (_stripe) return _stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "Missing STRIPE_SECRET_KEY env var. Add it to your .env or deployment secrets."
    );
  }
  _stripe = new Stripe(key, { apiVersion: "2024-04-10", typescript: true });
  return _stripe;
}

export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    const client = getStripe();
    const value  = (client as any)[prop];
    return typeof value === "function" ? value.bind(client) : value;
  },
});
