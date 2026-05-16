/**
 * CLERK WEBHOOK TESTS
 * Tests signature verification and user sync logic for POST /api/webhooks/clerk.
 */
import { NextRequest } from "next/server";
import { POST } from "@/app/api/webhooks/clerk/route";

jest.mock("svix", () => ({
  Webhook: jest.fn(),
}));

jest.mock("next/headers", () => ({
  headers: jest.fn(),
}));

jest.mock("@/lib/db/queries");

import { Webhook }              from "svix";
import { headers }              from "next/headers";
import { upsertUser, deleteUser } from "@/lib/db/queries";

const MockWebhook    = Webhook    as jest.MockedClass<typeof Webhook>;
const mockHeaders    = headers    as jest.MockedFunction<typeof headers>;
const mockUpsertUser = upsertUser as jest.MockedFunction<typeof upsertUser>;
const mockDeleteUser = deleteUser as jest.MockedFunction<typeof deleteUser>;

const VALID_SVIX_HEADERS = {
  "svix-id":        "msg_001",
  "svix-timestamp": "1700000000",
  "svix-signature": "v1,abc123",
};

function makeSvixHeaders(overrides: Record<string, string | null> = {}) {
  const map = { ...VALID_SVIX_HEADERS, ...overrides };
  return {
    get: (key: string) => map[key] ?? null,
  } as any;
}

function makeRequest(body: object) {
  return new Request("http://localhost/api/webhooks/clerk", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(body),
  });
}

beforeEach(() => {
  jest.clearAllMocks();
  process.env.WEBHOOK_SECRET = "whsec_test";
  mockHeaders.mockResolvedValue(makeSvixHeaders());
  mockUpsertUser.mockResolvedValue(undefined);
  mockDeleteUser.mockResolvedValue(undefined);
});

describe("Clerk webhook handler", () => {
  it("returns 500 when WEBHOOK_SECRET is not configured", async () => {
    delete process.env.WEBHOOK_SECRET;
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error).toBe("Webhook secret not configured");
  });

  it("returns 400 when svix headers are missing", async () => {
    mockHeaders.mockResolvedValue(makeSvixHeaders({ "svix-id": null }));
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
  });

  it("returns 400 when svix signature verification fails", async () => {
    const mockVerify = jest.fn().mockImplementation(() => { throw new Error("Invalid signature"); });
    MockWebhook.mockImplementation(() => ({ verify: mockVerify }) as any);
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
  });

  it("calls upsertUser and returns 200 on user.created", async () => {
    const event = {
      type: "user.created",
      data: {
        id: "user_abc",
        email_addresses: [{ email_address: "ada@example.com" }],
        first_name: "Ada",
        last_name:  "Lovelace",
        image_url:  "https://example.com/avatar.png",
      },
    };
    const mockVerify = jest.fn().mockReturnValue(event);
    MockWebhook.mockImplementation(() => ({ verify: mockVerify }) as any);

    const res = await POST(makeRequest(event));
    expect(res.status).toBe(200);
    expect(mockUpsertUser).toHaveBeenCalledWith(
      "user_abc", "ada@example.com", "Ada Lovelace", "https://example.com/avatar.png"
    );
  });

  it("calls upsertUser and returns 200 on user.updated", async () => {
    const event = {
      type: "user.updated",
      data: {
        id: "user_abc",
        email_addresses: [{ email_address: "ada@example.com" }],
        first_name: "Ada",
        last_name:  null,
        image_url:  null,
      },
    };
    const mockVerify = jest.fn().mockReturnValue(event);
    MockWebhook.mockImplementation(() => ({ verify: mockVerify }) as any);

    const res = await POST(makeRequest(event));
    expect(res.status).toBe(200);
    expect(mockUpsertUser).toHaveBeenCalledWith("user_abc", "ada@example.com", "Ada", null);
  });

  it("calls deleteUser and returns 200 on user.deleted", async () => {
    const event = { type: "user.deleted", data: { id: "user_abc" } };
    const mockVerify = jest.fn().mockReturnValue(event);
    MockWebhook.mockImplementation(() => ({ verify: mockVerify }) as any);

    const res = await POST(makeRequest(event));
    expect(res.status).toBe(200);
    expect(mockDeleteUser).toHaveBeenCalledWith("user_abc");
  });

  it("returns 500 when upsertUser throws a DB error", async () => {
    const event = {
      type: "user.created",
      data: {
        id: "user_abc",
        email_addresses: [{ email_address: "ada@example.com" }],
        first_name: "Ada", last_name: null, image_url: null,
      },
    };
    const mockVerify = jest.fn().mockReturnValue(event);
    MockWebhook.mockImplementation(() => ({ verify: mockVerify }) as any);
    mockUpsertUser.mockRejectedValue(new Error("DB connection failed"));

    const res = await POST(makeRequest(event));
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error).toBe("Database sync failed");
  });
});
