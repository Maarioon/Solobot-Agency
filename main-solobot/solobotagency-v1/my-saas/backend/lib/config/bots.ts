/**
 * BOT PLUGIN ARCHITECTURE
 *
 * To add a new bot:
 *   1. Create  lib/config/plugins/<your-bot-id>.ts  (copy an existing one)
 *   2. Add one import line to  lib/config/plugins/index.ts
 *   Nothing else changes — routes, access control, and chat logic adapt automatically.
 *
 * BotPlugin fields:
 *   systemPrompt        — static system prompt (use this for most bots)
 *   buildSystemPrompt   — async/dynamic prompt builder (overrides systemPrompt)
 *   model               — override the default Claude model for this bot
 *   maxTokens           — override the default token cap for this bot
 *   onBeforeChat        — hook called before sending to the AI (validation, logging, etc.)
 *   onAfterChat         — hook called after receiving a reply (analytics, side-effects, etc.)
 */

export type BotContext = {
  userId: string;
  botId:  string;
  plan:   string | null;
};

export type BotPlugin = {
  id:           string;
  name:         string;
  description:  string;
  requiredPlan: "starter" | "pro" | "promax";
  enabled:      boolean;
  icon?:        string;

  // Provide one of these two — buildSystemPrompt takes precedence if both exist
  systemPrompt?:      string;
  buildSystemPrompt?: (ctx: BotContext) => Promise<string> | string;

  // Per-bot AI overrides (optional — falls back to defaults in lib/ai/claude.ts)
  model?:     string;
  maxTokens?: number;

  // Lifecycle hooks (all optional)
  onBeforeChat?: (message: string, ctx: BotContext) => Promise<void> | void;
  onAfterChat?:  (message: string, reply: string, ctx: BotContext) => Promise<void> | void;
};

class BotRegistry {
  private readonly _plugins = new Map<string, BotPlugin>();

  register(plugin: BotPlugin): void {
    if (this._plugins.has(plugin.id)) {
      throw new Error(`Bot plugin "${plugin.id}" is already registered.`);
    }
    this._plugins.set(plugin.id, plugin);
  }

  /** Returns the plugin or null — use this instead of array .find() */
  get(id: string): BotPlugin | null {
    return this._plugins.get(id) ?? null;
  }

  has(id: string): boolean {
    return this._plugins.has(id);
  }

  /** All registered plugins (enabled + disabled) */
  getAll(): BotPlugin[] {
    return Array.from(this._plugins.values());
  }

  /** Only enabled plugins — use this for listing bots to users */
  getEnabled(): BotPlugin[] {
    return this.getAll().filter((p) => p.enabled);
  }
}

export const registry = new BotRegistry();
