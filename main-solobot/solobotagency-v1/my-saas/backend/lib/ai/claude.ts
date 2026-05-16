/**
 * CLAUDE AI CLIENT
 * Lazy-loaded Anthropic client + chat helper used by all bot handlers.
 * Per-bot model and token overrides are supported via ChatOptions.
 */
import Anthropic from "@anthropic-ai/sdk";

const DEFAULT_MODEL      = "claude-sonnet-4-6";
const DEFAULT_MAX_TOKENS = 1024;

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("Missing ANTHROPIC_API_KEY environment variable.");
    _client = new Anthropic({ apiKey });
  }
  return _client;
}

export type ChatMessage = {
  role:    "user" | "assistant";
  content: string;
};

export type ChatOptions = {
  model?:     string;
  maxTokens?: number;
};

export async function chat(
  systemPrompt: string,
  history:      ChatMessage[],
  userMessage:  string,
  options:      ChatOptions = {}
): Promise<string> {
  const model     = options.model     ?? DEFAULT_MODEL;
  const maxTokens = options.maxTokens ?? DEFAULT_MAX_TOKENS;

  const messages: Anthropic.MessageParam[] = [
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: "user", content: userMessage },
  ];

  const response = await getClient().messages.create({
    model,
    max_tokens: maxTokens,
    system:     systemPrompt,
    messages,
  });

  const block = response.content[0];
  if (block.type !== "text") throw new Error("Unexpected response type from Claude API");
  return block.text;
}
