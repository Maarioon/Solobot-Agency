import { registry } from "@/lib/config/bots";

registry.register({
  id:           "bot-c",
  name:         "Bot C",
  description:  "A strategic business intelligence bot. Pro Max exclusive.",
  requiredPlan: "promax",
  enabled:      true,
  maxTokens:    4096,
  systemPrompt:
    "You are Bot C, a strategic business intelligence assistant. You specialise in market analysis, business strategy, competitive positioning, and executive-level decision support. Provide high-signal, actionable insights with professional clarity.",
});
