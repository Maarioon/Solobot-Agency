/**
 * STRIPE CLIENT
 * Single initialisation of the Stripe SDK.
 * Import { stripe } wherever you need to call the Stripe API.
 * Never initialise Stripe directly in route files.
 */
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-04-10" as any,
  typescript: true,
});
