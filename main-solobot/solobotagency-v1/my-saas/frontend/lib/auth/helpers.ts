/**
 * CLERK AUTH HELPERS
 * Reusable server-side functions that wrap Clerk's authentication.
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
      name: user.firstName ? `${user.firstName} ${user.lastName || ''}` : "Clerk User" 
    } 
  };
}

/** Get current session or throw AuthError — use in protected API routes */
export async function requireAuth() {
  const user = await currentUser();
  if (!user) throw new AuthError("You must be logged in");
  return user;
}

/** Get just the user ID from the session securely */
export async function getCurrentUserId(): Promise<string | null> {
  // auth() is lighter than currentUser() and just returns the token session payload
  const { userId } = auth();
  return userId;
}
