/**
 * BOT CONFIGURATION — THE CENTRAL BOT REGISTRY
 *
 * This is the ONLY file you edit when adding a new bot.
 * Add one entry here and the bot automatically appears:
 *   - On the /dashboard/bots listing page
 *   - In the sidebar navigation
 *   - In the access control system
 *   - At /dashboard/bots/[your-bot-id]
 *
 * requiredPlan: "starter" | "pro" | "promax"
 * enabled: set to false to hide a bot without deleting it
 */

export type BotConfig = {
  id: string;
  name: string;
  description: string;
  requiredPlan: "starter" | "pro" | "promax";
  enabled: boolean;
  icon?: string;
};

export const bots: BotConfig[] = [
  {
    id: "bot-a",
    name: "Bot A",
    description: "Placeholder for your first bot. Replace this with a real description.",
    requiredPlan: "starter",
    enabled: true,
  },
  {
    id: "bot-b",
    name: "Bot B",
    description: "Placeholder for your second bot. Available on Pro and above.",
    requiredPlan: "pro",
    enabled: true,
  },
  {
    id: "bot-c",
    name: "Bot C",
    description: "Placeholder for your third bot. Pro Max exclusive.",
    requiredPlan: "promax",
    enabled: true,
  },
  // TO ADD A NEW BOT: copy one of the entries above, change the id, name,
  // description, and requiredPlan. That's it. Nothing else changes.
];
