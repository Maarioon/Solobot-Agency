import { registry } from "@/lib/config/bots";

registry.register({
  id:           "bot-a",
  name:         "Bot A",
  description:  "A general-purpose AI assistant for everyday tasks.",
  requiredPlan: "starter",
  enabled:      true,
  systemPrompt:
    "You are Bot A, a helpful and concise AI assistant. You help users with general tasks, answer questions clearly, and provide useful suggestions. Keep responses focused and practical.",
});
