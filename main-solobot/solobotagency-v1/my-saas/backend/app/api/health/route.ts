/**
 * HEALTH CHECK — GET /api/health
 * Used by load balancers, uptime monitors, and CI/CD pipelines.
 * Returns 200 when the app and DB are reachable, 503 when degraded.
 */
import { NextResponse } from "next/server";
import { supabase } from "@/lib/db/client";
import { logger } from "@/lib/utils/logger";

export async function GET() {
  const start = Date.now();

  try {
    // Lightweight DB ping — no table scan, just a round-trip check
    const { error } = await supabase.from("_migration_log").select("id").limit(1);

    if (error) throw error;

    return NextResponse.json({
      status:    "ok",
      db:        "ok",
      latencyMs: Date.now() - start,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    logger.error("Health check failed — DB unreachable", err);

    return NextResponse.json(
      {
        status:    "degraded",
        db:        "unreachable",
        latencyMs: Date.now() - start,
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
