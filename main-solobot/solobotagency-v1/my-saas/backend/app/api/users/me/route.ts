/**
 * CURRENT USER — /api/users/me
 *
 * GET → current user's profile (from users + profiles tables)
 * PUT → update display_name, bio, avatar_url
 */
import { NextRequest, NextResponse } from "next/server";
import { z }                          from "zod";
import { getCurrentUserId }           from "@/lib/auth/helpers";
import { getUser, getUserProfile, updateUserProfile } from "@/lib/db/queries";
import { rateLimit }                  from "@/lib/utils/rateLimit";
import { logger }                     from "@/lib/utils/logger";
import { handleApiError }             from "@/lib/utils/errorHandler";

// ─── GET ───────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success } = await rateLimit(`${userId}:GET:/api/users/me`, { limit: 60, window: 60 });
    if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    const [user, profile] = await Promise.all([getUser(userId), getUserProfile(userId)]);

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({
      id:          user.id,
      email:       user.email,
      name:        user.name,
      image:       user.image,
      displayName: profile?.display_name ?? null,
      bio:         profile?.bio          ?? null,
      avatarUrl:   profile?.avatar_url   ?? user.image,
      createdAt:   user.created_at,
    });
  } catch (error) {
    return handleApiError(error, "GET /api/users/me", userId);
  }
}

// ─── PUT ───────────────────────────────────────────────────────────────────────

const updateProfileSchema = z.object({
  displayName: z.string().min(1).max(50).optional(),
  bio:         z.string().max(300).nullable().optional(),
  avatarUrl:   z.string().url().nullable().optional(),
});

export async function PUT(req: NextRequest) {
  const userId = await getCurrentUserId().catch(() => null);
  try {
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { success } = await rateLimit(`${userId}:PUT:/api/users/me`, { limit: 20, window: 60 });
    if (!success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

    const body = await req.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.format() }, { status: 400 });

    const updates: Record<string, string | null> = {};
    if (parsed.data.displayName !== undefined) updates.display_name = parsed.data.displayName;
    if (parsed.data.bio         !== undefined) updates.bio          = parsed.data.bio;
    if (parsed.data.avatarUrl   !== undefined) updates.avatar_url   = parsed.data.avatarUrl;

    const profile = await updateUserProfile(userId, updates);
    if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

    logger.info("User profile updated", { userId });
    return NextResponse.json(profile);
  } catch (error) {
    return handleApiError(error, "PUT /api/users/me", userId);
  }
}
