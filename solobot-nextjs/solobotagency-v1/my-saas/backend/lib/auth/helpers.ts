/**
 * CLERK AUTH HELPERS
 * Reusable server-side functions that wrap Clerk's authentication.
 *
 * Clerk v5 changes:
 *   - auth() is now async → must be awaited
 *   - currentUser() remains async (unchanged)
 */
import { auth, currentUser } from "@clerk/nextjs/server";
import { AuthError } from "@/lib/utils/errors";

/** Get the current session user object or null */
export async function getCurrentSession() {
  const user = await currentUser();
  if (!user) return null;
  return {
    user: {
      id: user.id,
      email: user.emailAddresses[0]?.emailAddress,
      name: user.firstName
        ? `${user.firstName} ${user.lastName || ""}`.trim()
        : "Clerk User",
    },
  };
}

/** Get current session or throw AuthError — use in protected API routes */
export async function requireAuth() {
  const user = await currentUser();
  if (!user) throw new AuthError("You must be logged in");
  return user;
}

/** Get just the user ID from the session securely (lightweight — no full user fetch) */
export async function getCurrentUserId(): Promise<string | null> {
  // auth() in Clerk v5 is async — must be awaited
  const { userId } = await auth();
  return userId;
}
