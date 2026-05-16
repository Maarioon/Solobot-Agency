import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUserId } from "@/lib/auth/helpers";
import { getActivePlan, getBot, getChatHistory, saveChatMessage, updateBot, deleteBot } from "@/lib/db/queries";
import { checkBotAccess } from "@/lib/utils/access";
import { rateLimit } from "@/lib/utils/rateLimit";
import { chat, ChatMessage } from "@/lib/ai/claude";
import { registry } from "@/lib/config/bots";
import "@/lib/config/plugins";
import { logger } from "@/lib/utils/logger";
import { handleApiError } from "@/lib/utils/errorHandler";

interface Params { params: { botId: string } }

const ChatSchema = z.object({
  message: z.string().min(1).max(4000),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() })).optional(),
});

// ─── POST /api/bots/[botId] — send a message ─────────────────────────────────
export async function POST(req: NextRequest, { params }: Params) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success } = await rateLimit(userId, { limit: 50, window: 60 });
    if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    const plan = await getActivePlan(userId);
    const allowed = checkBotAccess(plan, params.botId);
    if (!allowed) return NextResponse.json({ error: "Upgrade your plan to access this bot" }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const parsed = ChatSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

    const { message } = parsed.data;

    // Determine if library bot or custom bot
    const isLibraryBot = registry.has(params.botId);
    let systemPrompt: string;
    let botType: "library" | "custom";
    let modelOverride: string | undefined;
    let maxTokensOverride: number | undefined;

    if (isLibraryBot) {
      const plugin = registry.get(params.botId)!;
      botType = "library";
      systemPrompt = plugin.buildSystemPrompt
        ? await plugin.buildSystemPrompt({ userId, botId: params.botId, plan })
        : plugin.systemPrompt ?? "You are a helpful AI assistant.";
      modelOverride = plugin.model;
      maxTokensOverride = plugin.maxTokens;

      if (plugin.onBeforeChat) await plugin.onBeforeChat(message, { userId, botId: params.botId, plan });
    } else {
      // Custom bot — load from DB and verify ownership
      const botRecord = await getBot(params.botId);
      if (!botRecord) return NextResponse.json({ error: "Bot not found" }, { status: 404 });
      if (botRecord.user_id !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

      botType = "custom";
      const config = (botRecord.config ?? {}) as Record<string, unknown>;
      systemPrompt = (config.systemPrompt as string) ?? "You are a helpful AI assistant.";
      modelOverride = config.model as string | undefined;
      maxTokensOverride = config.maxTokens as number | undefined;
    }

    // Load recent chat history from DB (last 20 messages for context)
    const dbHistory = await getChatHistory(userId, params.botId, 20);
    const history: ChatMessage[] = dbHistory.map((m: any) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    // Call Claude AI
    const reply = await chat(systemPrompt, history, message, {
      model: modelOverride,
      maxTokens: maxTokensOverride,
    });

    // Persist both messages to DB
    await saveChatMessage(userId, params.botId, botType, "user", message);
    await saveChatMessage(userId, params.botId, botType, "assistant", reply);

    // Run afterChat hook for library bots
    if (isLibraryBot) {
      const plugin = registry.get(params.botId)!;
      if (plugin.onAfterChat) await plugin.onAfterChat(message, reply, { userId, botId: params.botId, plan });
    }

    logger.info(`Bot response sent: ${params.botId}`, { userId });
    return NextResponse.json({ message: reply, botId: params.botId, timestamp: new Date().toISOString() });

  } catch (error) {
    return handleApiError(error, `POST /api/bots/${params.botId}`, userId ?? undefined);
  }
}

// ─── PATCH /api/bots/[botId] — edit a custom bot ─────────────────────────────
const PatchSchema = z.object({
  name:         z.string().min(1).max(100).optional(),
  description:  z.string().max(500).nullable().optional(),
  systemPrompt: z.string().max(4000).optional(),
  model:        z.string().optional(),
  maxTokens:    z.number().int().min(256).max(8192).optional(),
});

export async function PATCH(req: NextRequest, { params }: Params) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (registry.has(params.botId)) return NextResponse.json({ error: "Library bots cannot be edited" }, { status: 400 });

    const body = await req.json().catch(() => ({}));
    const parsed = PatchSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

    const { name, description, systemPrompt, model, maxTokens } = parsed.data;

    const botRecord = await getBot(params.botId);
    if (!botRecord) return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    if (botRecord.user_id !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const existingConfig = (botRecord.config ?? {}) as Record<string, unknown>;
    const updatedConfig = {
      ...existingConfig,
      ...(systemPrompt !== undefined && { systemPrompt }),
      ...(model        !== undefined && { model }),
      ...(maxTokens    !== undefined && { maxTokens }),
    };

    const updated = await updateBot(params.botId, userId, {
      ...(name        !== undefined && { name }),
      ...(description !== undefined && { description }),
      config: updatedConfig,
    });

    return NextResponse.json({ bot: updated });
  } catch (error) {
    return handleApiError(error, `PATCH /api/bots/${params.botId}`, userId ?? undefined);
  }
}

// ─── DELETE /api/bots/[botId] — delete a custom bot ──────────────────────────
export async function DELETE(req: NextRequest, { params }: Params) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (registry.has(params.botId)) return NextResponse.json({ error: "Library bots cannot be deleted" }, { status: 400 });

    const botRecord = await getBot(params.botId);
    if (!botRecord) return NextResponse.json({ error: "Bot not found" }, { status: 404 });
    if (botRecord.user_id !== userId) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    await deleteBot(params.botId, userId);
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, `DELETE /api/bots/${params.botId}`, userId ?? undefined);
  }
}
