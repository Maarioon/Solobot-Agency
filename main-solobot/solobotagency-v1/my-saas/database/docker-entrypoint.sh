#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# docker-entrypoint.sh
# Runs inside the Dockerfile.supabase container.
#
# Steps:
#   1. Validate that SUPABASE_DB_URL is set
#   2. Wait for Supabase to be reachable (useful in local Supabase stacks)
#   3. Take a pg_dump backup → /backups/  (mounted from migrations/rollbacks/)
#   4. Run each migration SQL that hasn't been logged to _migration_log yet
#   5. Log every migration it runs into public._migration_log
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ─── 0. Require SUPABASE_DB_URL ──────────────────────────────────────────────
if [ -z "${SUPABASE_DB_URL:-}" ]; then
  echo "❌ SUPABASE_DB_URL is not set."
  echo "   Set it to your Supabase direct connection string, e.g.:"
  echo "   postgresql://postgres.<ref>:<password>@aws-0-eu-west-1.pooler.supabase.com:5432/postgres"
  exit 1
fi

echo ""
echo "════════════════════════════════════════════════════════════"
echo "  🚀  Supabase Migration Runner"
echo "════════════════════════════════════════════════════════════"
echo ""

# ─── 1. Wait for DB to be reachable (up to 60 s) ────────────────────────────
echo "⏳ Waiting for Supabase to be reachable..."
for i in $(seq 1 12); do
  if psql "$SUPABASE_DB_URL" -c "SELECT 1" > /dev/null 2>&1; then
    echo "✅ Supabase is reachable."
    break
  fi
  if [ "$i" -eq 12 ]; then
    echo "❌ Supabase did not become reachable within 60 seconds. Exiting."
    exit 1
  fi
  echo "   Attempt $i/12 — retrying in 5 s..."
  sleep 5
done

# ─── 2. Backup (pg_dump → /backups/) ────────────────────────────────────────
BACKUP_FILE="/backups/backup_$(date -u +%Y%m%dT%H%M%SZ).sql"
echo ""
echo "📦 Taking pre-migration backup → $BACKUP_FILE"
pg_dump "$SUPABASE_DB_URL" \
  --no-owner \
  --no-acl \
  --format=plain \
  --file="$BACKUP_FILE" && echo "✅ Backup complete." \
  || echo "⚠️  Backup failed (continuing — DB may be empty on first run)."

# ─── 3. Ensure _migration_log exists ────────────────────────────────────────
echo ""
echo "📋 Ensuring _migration_log table exists..."
psql "$SUPABASE_DB_URL" <<'SQL'
CREATE TABLE IF NOT EXISTS public._migration_log (
  id         SERIAL PRIMARY KEY,
  file_name  TEXT UNIQUE NOT NULL,
  applied_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
SQL
echo "✅ _migration_log ready."

# ─── 4. Run migrations ───────────────────────────────────────────────────────
MIGRATION_DIR="/db/migrations"
echo ""
echo "🔄 Running migrations from $MIGRATION_DIR ..."
echo ""

# Process only *.sql files (not migrate.sh), sorted numerically
find "$MIGRATION_DIR" -maxdepth 1 -name "*.sql" -type f | sort | while read -r MIGRATION; do
  FNAME=$(basename "$MIGRATION")
  # Escape any single quotes in the filename for safe SQL interpolation
  SAFE_FNAME="${FNAME//\'/\'\'}"

  # Check if already applied
  APPLIED=$(psql "$SUPABASE_DB_URL" -tAc \
    "SELECT COUNT(*) FROM public._migration_log WHERE file_name = '$SAFE_FNAME';" 2>/dev/null || echo "0")

  if [ "${APPLIED:-0}" -gt 0 ]; then
    echo "  ⏭️  Skipping (already applied): $FNAME"
    continue
  fi

  echo "  ▶️  Applying: $FNAME"
  psql "$SUPABASE_DB_URL" -f "$MIGRATION"

  # Log it
  psql "$SUPABASE_DB_URL" \
    -c "INSERT INTO public._migration_log (file_name) VALUES ('$SAFE_FNAME') ON CONFLICT (file_name) DO NOTHING;"

  echo "  ✅ Applied & logged: $FNAME"
  echo ""
done

# ─── 5. Done ─────────────────────────────────────────────────────────────────
echo ""
echo "════════════════════════════════════════════════════════════"
echo "  ✅  All migrations complete."
echo "════════════════════════════════════════════════════════════"
echo ""
echo "Applied migrations:"
psql "$SUPABASE_DB_URL" -c \
  "SELECT file_name, applied_at FROM public._migration_log ORDER BY id;"
echo ""
