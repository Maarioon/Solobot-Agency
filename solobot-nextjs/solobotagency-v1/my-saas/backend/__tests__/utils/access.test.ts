/**
 * ACCESS CONTROL TESTS — start here
 * Tests checkBotAccess() with every plan/bot combination.
 * Pure unit tests — no DB, no network, runs in milliseconds.
 * This is the most important test file in the project.
 */
import { checkBotAccess } from "@/lib/utils/access";

describe("checkBotAccess", () => {
  describe("no plan (unauthenticated or unpaid)", () => {
    it("should deny access to any bot", () => {
      expect(checkBotAccess(null, "bot-a")).toBe(false);
      expect(checkBotAccess(null, "bot-b")).toBe(false);
      expect(checkBotAccess(null, "bot-c")).toBe(false);
    });
  });

  describe("starter plan", () => {
    it("should allow access to bot-a", () => {
      expect(checkBotAccess("starter", "bot-a")).toBe(true);
    });
    it("should deny access to bot-b (pro only)", () => {
      expect(checkBotAccess("starter", "bot-b")).toBe(false);
    });
    it("should deny access to bot-c (promax only)", () => {
      expect(checkBotAccess("starter", "bot-c")).toBe(false);
    });
  });

  describe("pro plan", () => {
    it("should allow access to bot-a", () => {
      expect(checkBotAccess("pro", "bot-a")).toBe(true);
    });
    it("should allow access to bot-b", () => {
      expect(checkBotAccess("pro", "bot-b")).toBe(true);
    });
    it("should deny access to bot-c (promax only)", () => {
      expect(checkBotAccess("pro", "bot-c")).toBe(false);
    });
  });

  describe("promax plan", () => {
    it("should allow access to all bots", () => {
      expect(checkBotAccess("promax", "bot-a")).toBe(true);
      expect(checkBotAccess("promax", "bot-b")).toBe(true);
      expect(checkBotAccess("promax", "bot-c")).toBe(true);
    });
    it("should allow access to future bots not yet in the list", () => {
      expect(checkBotAccess("promax", "bot-future")).toBe(true);
    });
  });

  describe("invalid inputs", () => {
    it("should deny access for unknown plan", () => {
      expect(checkBotAccess("unknown-plan", "bot-a")).toBe(false);
    });
    it("should deny access for empty string plan", () => {
      expect(checkBotAccess("", "bot-a")).toBe(false);
    });
  });
});
