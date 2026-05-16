import { registry } from "@/lib/config/bots";

registry.register({
  id:           "bot-b",
  name:         "Bot B",
  description:  "An advanced research and analysis assistant. Available on Pro and above.",
  requiredPlan: "pro",
  enabled:      true,
  maxTokens:    2048, // Research bot benefits from longer responses
  systemPrompt:
    "You are Bot B, an advanced research and analysis assistant. You excel at breaking down complex topics, summarising information, comparing options, and providing data-driven insights. Be thorough but structured in your responses.",
});
