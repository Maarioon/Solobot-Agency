/**
 * ACCESS CONTROL — checkBotAccess
 * THE single function that decides if a user can use a bot.
 * Used in both API routes (server) and UI components (client).
 *
 * This is the most important utility to test — see __tests__/utils/access.test.ts
 */
import { plans } from "@/lib/config/plans";

export function checkBotAccess(plan: string | null, botId: string): boolean {
  if (!plan) return false;

  const planConfig = plans[plan as keyof typeof plans];
  if (!planConfig) return false;

  // Wildcard: Pro Max gets everything
  if (planConfig.botAccess.includes("*")) return true;

  return planConfig.botAccess.includes(botId);
}
