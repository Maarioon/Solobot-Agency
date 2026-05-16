/**
 * CHAT HISTORY — /api/bots/[botId]/history
 *
 * GET    → paginated chat history for userId + botId
 * DELETE → clear all chat history for userId + botId
 */
import "@/lib/config/plugins";

import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserId }          from "@/lib/auth/helpers";
import { getChatHistory, clearChatHistory, getBot } from "@/lib/db/queries";
import { rateLimit }                 from "@/lib/utils/rateLimit";
import { registry }                  from "@/lib/config/bots";
import { logger }                    from "@/lib/utils/logger";
import { handleApiError }            from "@/lib/utils/errorHandler";

interface Params { params: { botId: string } }

const DEFAULT_LIMIT = 50;
const MAX_LIMIT     = 200;

// ─── GET ───────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest, { params }: Params) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success } = await rateLimit(`${userId}:GET:/api/bots/${params.botId}/history`, { limit: 60, window: 60 });
    if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    // Verify the user owns the bot (library bots are always accessible)
    if (!registry.has(params.botId)) {
      const bot = await getBot(params.botId);
      if (!bot) return NextResponse.json({ error: "Bot not found" }, { status: 404 });
      if (bot.user_id !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const limitParam = req.nextUrl.searchParams.get("limit");
    const limit = Math.min(Number(limitParam) || DEFAULT_LIMIT, MAX_LIMIT);

    const messages = await getChatHistory(userId, params.botId, limit);

    return NextResponse.json({ messages, total: messages.length, botId: params.botId });
  } catch (error) {
    return handleApiError(error, `GET /api/bots/${params.botId}/history`, userId);
  }
}

// ─── DELETE ────────────────────────────────────────────────────────────────────

export async function DELETE(req: NextRequest, { params }: Params) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success } = await rateLimit(`${userId}:DELETE:/api/bots/${params.botId}/history`, { limit: 10, window: 60 });
    if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    // Verify ownership for custom bots
    if (!registry.has(params.botId)) {
      const bot = await getBot(params.botId);
      if (!bot) return NextResponse.json({ error: "Bot not found" }, { status: 404 });
      if (bot.user_id !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await clearChatHistory(userId, params.botId);

    logger.info("Chat history cleared", { userId, botId: params.botId });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, `DELETE /api/bots/${params.botId}/history`, userId);
  }
}
