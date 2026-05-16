/**
 * LIST BOTS — GET /api/bots
 * Returns all bots filtered by the user's subscription plan.
 * Free users get an empty list.
 * Starter users see only bot-a.
 * Pro users see bot-a and bot-b.
 * Pro Max users see all bots.
 */
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth/helpers";
import { getActivePlan, countUserBots, createBot, getUserBots } from "@/lib/db/queries";
import { checkBotAccess } from "@/lib/utils/access";
import { rateLimit } from "@/lib/utils/rateLimit";
import { bots as libraryBots } from "@/lib/config/bots";
import { plans } from "@/lib/config/plans";
import { z } from "zod";

import { logger } from "@/lib/utils/logger";
import { handleApiError } from "@/lib/utils/errorHandler";

export async function GET(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { success } = await rateLimit(userId, { limit: 100, window: 60 });
    if (!success) {
      logger.warn("Rate limit exceeded for GET /api/bots", { userId });
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const plan = await getActivePlan(userId);

    // 1. Get library bots (Fixed)
    const mappedLibraryBots = libraryBots
      .filter((bot) => bot.enabled)
      .map((bot) => ({
        ...bot,
        source: "library",
        isLocked: !checkBotAccess(plan, bot.id)
      }));

    // 2. Get user's custom bots from Database
    const userBots = await getUserBots(userId);
    const mappedUserBots = userBots.map((bot: any) => ({
      id: bot.id,
      name: bot.name,
      description: bot.description,
      status: bot.status,
      source: "user",
      isLocked: false // User's own bots are never locked
    }));

    logger.info(`Successfully fetched ${mappedLibraryBots.length + mappedUserBots.length} bots`, { userId, plan });

    return NextResponse.json({
      plan: plan || "free",
      bots: [...mappedLibraryBots, ...mappedUserBots],
      total: mappedLibraryBots.length + mappedUserBots.length,
    });
  } catch (error) {
    return handleApiError(error, "GET /api/bots", userId);
  }
}

const createBotSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().max(200).optional(),
});

export async function POST(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success: rateOk } = await rateLimit(userId, { limit: 5, window: 60 });
    if (!rateOk) {
      logger.warn("Rate limit exceeded for POST /api/bots", { userId });
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    // 1. Check Plan Limits
    const planKey = (await getActivePlan(userId)) || "free";
    const planConfig = plans[planKey as keyof typeof plans];
    
    if (planKey === "free" || !planConfig) {
      logger.warn("Free user attempted to create bot", { userId });
      return NextResponse.json({ error: "Upgrade your plan to create custom bots" }, { status: 403 });
    }

    const currentCount = await countUserBots(userId);
    if (currentCount >= planConfig.maxCustomBots) {
      logger.warn("Bot creation limit reached", { userId, planKey, currentCount });
      return NextResponse.json({ 
        error: `Limit reached. Your ${planConfig.displayName} plan allows max ${planConfig.maxCustomBots} custom bots.` 
      }, { status: 403 });
    }

    // 2. Validate Input
    const body = await req.json();
    const result = createBotSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.format() }, { status: 400 });
    }

    // 3. Create Bot
    const newBot = await createBot(
      userId,
      result.data.name,
      result.data.description || null
    );

    logger.info("New bot created successfully", { userId, botId: newBot.id });

    return NextResponse.json(newBot, { status: 201 });
  } catch (error) {
    return handleApiError(error, "POST /api/bots", userId);
  }
}
