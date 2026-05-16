#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# migrations/migrate.sh
# Runs all pending SQL migrations against your Supabase PostgreSQL database.
#
# Features:
#  • Path-safe: works from any directory (uses $SCRIPT_DIR)
#  • Idempotent: skips migrations already logged in public._migration_log
#  • Logs every applied migration to public._migration_log
#  • Falls back to `supabase db push` (Supabase CLI) when SUPABASE_DB_URL unset
#
# Usage:
#   export SUPABASE_DB_URL="postgresql://postgres.<ref>:<pass>@<host>:5432/postgres"
#   bash database/migrations/migrate.sh
#
# Or via Docker:
#   docker compose -f database/docker-compose.supabase.yml up migrate
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ── Resolve the directory this script lives in (safe regardless of CWD) ──────
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "════════════════════════════════════════════════════════════"
echo "  🚀  Supabase Migration Runner (migrate.sh)"
echo "════════════════════════════════════════════════════════════"
echo ""

# ─────────────────────────────────────────────────────────────────────────────
# OPTION A: No SUPABASE_DB_URL set → delegate to Supabase CLI
# ─────────────────────────────────────────────────────────────────────────────
if [ -z "${SUPABASE_DB_URL:-}" ]; then
  echo "ℹ️  SUPABASE_DB_URL not set — using Supabase CLI instead."
  echo "   Make sure you have run: supabase link --project-ref YOUR_PROJECT_REF"
  echo ""
  supabase db push
  echo ""
  echo "✅ Migrations pushed via Supabase CLI!"
  exit 0
fi

# ─────────────────────────────────────────────────────────────────────────────
# OPTION B: SUPABASE_DB_URL is set → run migrations directly via psql
# ─────────────────────────────────────────────────────────────────────────────

# 1. Ensure _migration_log exists (idempotent — safe on first run)
echo "📋 Ensuring _migration_log table exists..."
psql "$SUPABASE_DB_URL" <<'SQL'
CREATE TABLE IF NOT EXISTS public._migration_log (
  id         SERIAL      PRIMARY KEY,
  file_name  TEXT        UNIQUE NOT NULL,
  applied_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_migration_log_file_name
  ON public._migration_log (file_name);
SQL
echo "✅ _migration_log ready."
echo ""

# 2. Run each .sql file in sort order, skipping already-applied ones
echo "🔄 Processing migrations in: $SCRIPT_DIR"
echo ""

APPLIED_COUNT=0
SKIPPED_COUNT=0

while IFS= read -r -d '' MIGRATION; do
  FNAME="$(basename "$MIGRATION")"
  # Escape any single quotes in the filename for safe SQL interpolation
  SAFE_FNAME="${FNAME//\'/\'\'}"

  # Check _migration_log
  ALREADY_APPLIED=$(psql "$SUPABASE_DB_URL" -tAc \
    "SELECT COUNT(*) FROM public._migration_log WHERE file_name = '$SAFE_FNAME';" 2>/dev/null || echo "0")

  if [ "${ALREADY_APPLIED:-0}" -gt 0 ]; then
    echo "  ⏭️  Skipping  (already applied): $FNAME"
    SKIPPED_COUNT=$((SKIPPED_COUNT + 1))
    continue
  fi

  echo "  ▶️  Applying: $FNAME"
  psql "$SUPABASE_DB_URL" -f "$MIGRATION"

  # Log this migration as applied
  psql "$SUPABASE_DB_URL" \
    -c "INSERT INTO public._migration_log (file_name) VALUES ('$SAFE_FNAME') ON CONFLICT (file_name) DO NOTHING;"

  echo "  ✅ Applied & logged: $FNAME"
  echo ""
  APPLIED_COUNT=$((APPLIED_COUNT + 1))

done < <(find "$SCRIPT_DIR" -maxdepth 1 -name "*.sql" -type f -print0 | sort -z)

# 3. Summary
echo ""
echo "════════════════════════════════════════════════════════════"
echo "  ✅  Done — Applied: $APPLIED_COUNT  |  Skipped: $SKIPPED_COUNT"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "Migration log:"
psql "$SUPABASE_DB_URL" -c \
  "SELECT id, file_name, applied_at FROM public._migration_log ORDER BY id;"
echo ""
