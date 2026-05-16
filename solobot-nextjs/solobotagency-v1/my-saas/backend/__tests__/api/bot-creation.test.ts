/**
 * BOT CREATION TESTS
 * Tests POST /api/bots — plan enforcement, limit checks, input validation.
 */
import { NextRequest } from "next/server";
import { POST } from "@/app/api/bots/route";

jest.mock("@/lib/auth/helpers");
jest.mock("@/lib/db/queries");
jest.mock("@/lib/utils/rateLimit");

import { getCurrentUserId }                        from "@/lib/auth/helpers";
import { getActivePlan, countUserBots, createBot } from "@/lib/db/queries";
import { rateLimit }                               from "@/lib/utils/rateLimit";

const mockGetCurrentUserId = getCurrentUserId as jest.MockedFunction<typeof getCurrentUserId>;
const mockGetActivePlan    = getActivePlan    as jest.MockedFunction<typeof getActivePlan>;
const mockCountUserBots    = countUserBots    as jest.MockedFunction<typeof countUserBots>;
const mockCreateBot        = createBot        as jest.MockedFunction<typeof createBot>;
const mockRateLimit        = rateLimit        as jest.MockedFunction<typeof rateLimit>;

function makeRequest(body: object) {
  return new NextRequest("http://localhost/api/bots", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(body),
  });
}

const fakeBot = { id: "bot_new", name: "My Bot", description: "A test bot", status: "active" };

beforeEach(() => {
  jest.clearAllMocks();
  mockRateLimit.mockResolvedValue({ success: true, remaining: 4 });
  mockCreateBot.mockResolvedValue(fakeBot as any);
});

describe("POST /api/bots — bot creation", () => {
  it("returns 401 for unauthenticated requests", async () => {
    mockGetCurrentUserId.mockResolvedValue(null);
    const res = await POST(makeRequest({ name: "My Bot" }));
    expect(res.status).toBe(401);
  });

  it("returns 429 when rate limit is exceeded", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockRateLimit.mockResolvedValue({ success: false, remaining: 0 });
    const res = await POST(makeRequest({ name: "My Bot" }));
    expect(res.status).toBe(429);
  });

  it("returns 403 for free plan users", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue(null);
    const res = await POST(makeRequest({ name: "My Bot" }));
    expect(res.status).toBe(403);
    const body = await res.json();
    expect(body.error).toMatch(/upgrade/i);
  });

  it("returns 403 when user has reached their plan bot limit", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("starter");
    mockCountUserBots.mockResolvedValue(1); // starter max is 1
    const res = await POST(makeRequest({ name: "My Bot" }));
    expect(res.status).toBe(403);
    const body = await res.json();
    expect(body.error).toMatch(/limit reached/i);
  });

  it("returns 400 when bot name is missing", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("pro");
    mockCountUserBots.mockResolvedValue(0);
    const res = await POST(makeRequest({ description: "No name provided" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when bot name exceeds 50 characters", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("pro");
    mockCountUserBots.mockResolvedValue(0);
    const res = await POST(makeRequest({ name: "a".repeat(51) }));
    expect(res.status).toBe(400);
  });

  it("returns 201 and creates the bot for a valid pro user under limit", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("pro");
    mockCountUserBots.mockResolvedValue(3); // pro max is 10, still under
    const res = await POST(makeRequest({ name: "My Bot", description: "Does things" }));
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.id).toBe("bot_new");
    expect(mockCreateBot).toHaveBeenCalledWith("user_123", "My Bot", "Does things");
  });

  it("returns 201 with no description when description is omitted", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("promax");
    mockCountUserBots.mockResolvedValue(0);
    const res = await POST(makeRequest({ name: "Minimal Bot" }));
    expect(res.status).toBe(201);
    expect(mockCreateBot).toHaveBeenCalledWith("user_123", "Minimal Bot", null);
  });

  it("promax users can create bots up to their 9999 limit", async () => {
    mockGetCurrentUserId.mockResolvedValue("user_123");
    mockGetActivePlan.mockResolvedValue("promax");
    mockCountUserBots.mockResolvedValue(9998); // one under the limit
    const res = await POST(makeRequest({ name: "Bot 9999" }));
    expect(res.status).toBe(201);
  });
});
