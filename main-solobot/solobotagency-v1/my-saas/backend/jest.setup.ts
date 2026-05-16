import "@testing-library/jest-dom";

// Global PostgreSQL client mock
jest.mock("@/lib/db/client", () => ({
  pool: {
    query: jest.fn(),
    connect: jest.fn(),
  },
  query: jest.fn(() => Promise.resolve({ rows: [], rowCount: 0 })),
  transaction: jest.fn(),
}));

// Global Stripe mock
jest.mock("@/lib/stripe/client", () => ({
  stripe: {
    checkout: { sessions: { create: jest.fn() } },
    webhooks: { constructEvent: jest.fn() },
    billingPortal: { sessions: { create: jest.fn() } },
  },
}));
