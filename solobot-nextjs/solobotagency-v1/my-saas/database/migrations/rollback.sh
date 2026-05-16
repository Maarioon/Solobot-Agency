#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# migrations/rollback.sh
# Runs a specific rollback SQL file from migrations/rollbacks/ against
# your Supabase database.
#
# Usage:
#   export SUPABASE_DB_URL="postgresql://..."
#   bash database/migrations/rollback.sh 003   # rolls back migration 003
#   bash database/migrations/rollback.sh 005   # rolls back migration 005
#
# The script will:
#   1. Find the matching rollback file (rollbacks/<N>_undo_*.sql)
#   2. Ask for confirmation before running (destructive!)
#   3. Execute the SQL
#   4. Show the updated migration log
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROLLBACK_DIR="$SCRIPT_DIR/rollbacks"

# ── 1. Validate arguments ─────────────────────────────────────────────────────
if [ -z "${1:-}" ]; then
  echo "❌  Usage: bash rollback.sh <migration_number>"
  echo "   Example: bash rollback.sh 003"
  echo ""
  echo "   Available rollbacks:"
  ls "$ROLLBACK_DIR"/*.sql 2>/dev/null | while read -r f; do echo "     $(basename "$f")"; done
  exit 1
fi

TARGET_NUM="$1"

# ── 2. Require SUPABASE_DB_URL ────────────────────────────────────────────────
if [ -z "${SUPABASE_DB_URL:-}" ]; then
  echo "❌  SUPABASE_DB_URL is not set."
  echo "    export SUPABASE_DB_URL=\"postgresql://...\""
  exit 1
fi

# ── 3. Find the matching rollback file ────────────────────────────────────────
ROLLBACK_FILE=$(find "$ROLLBACK_DIR" -name "${TARGET_NUM}_undo_*.sql" -type f | head -n 1)

if [ -z "$ROLLBACK_FILE" ]; then
  echo "❌  No rollback file found matching: rollbacks/${TARGET_NUM}_undo_*.sql"
  echo ""
  echo "   Available rollbacks:"
  ls "$ROLLBACK_DIR"/*.sql 2>/dev/null | while read -r f; do echo "     $(basename "$f")"; done
  exit 1
fi

FNAME="$(basename "$ROLLBACK_FILE")"

# ── 4. Confirm ────────────────────────────────────────────────────────────────
echo ""
echo "════════════════════════════════════════════════════════════"
echo "  ⚠️   ROLLBACK WARNING"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "  File    : $FNAME"
echo "  Database: $SUPABASE_DB_URL"
echo ""
echo "  This will DROP tables and DELETE data. This cannot be undone"
echo "  unless you restore from a backup in migrations/rollbacks/."
echo ""
read -rp "  Type 'yes' to confirm rollback: " CONFIRM

if [ "$CONFIRM" != "yes" ]; then
  echo ""
  echo "  Aborted — no changes made."
  exit 0
fi

# ── 5. Execute rollback ───────────────────────────────────────────────────────
echo ""
echo "🔄  Running rollback: $FNAME"
psql "$SUPABASE_DB_URL" -f "$ROLLBACK_FILE"
echo "✅  Rollback complete: $FNAME"

# ── 6. Show current migration log ────────────────────────────────────────────
echo ""
echo "📋  Current migration log:"
psql "$SUPABASE_DB_URL" -c \
  "SELECT id, file_name, applied_at FROM public._migration_log ORDER BY id;" \
  2>/dev/null || echo "  (table may have been dropped by this rollback)"
echo ""
