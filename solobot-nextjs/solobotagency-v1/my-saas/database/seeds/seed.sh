#!/bin/bash
# Seed the Supabase database with development data
# ─────────────────────────────────────────────────
# OPTION 1: Supabase CLI
#   supabase db reset  (runs migrations + seeds in supabase/seed.sql)
#
# OPTION 2: Direct psql using Supabase DB connection string
#   Find it at: Supabase Dashboard → Project Settings → Database → Connection string
#
# OPTION 3: Supabase SQL Editor
#   Paste database/seeds/001_initial_seed.sql in the SQL Editor

set -e

echo "🌱 Seeding Supabase database..."

if [ -z "$SUPABASE_DB_URL" ]; then
  echo ""
  echo "ℹ️  SUPABASE_DB_URL not set."
  echo "   Paste database/seeds/001_initial_seed.sql into your Supabase SQL Editor:"
  echo "   https://supabase.com/dashboard/project/YOUR_PROJECT_REF/sql"
  echo ""
  exit 0
fi

# Run seed SQL via psql
psql "$SUPABASE_DB_URL" < database/seeds/001_initial_seed.sql

echo "✅ Database seeded successfully!"
echo ""
echo "Test users created:"
echo "  📧 free@example.com (free plan)"
echo "  📧 starter@example.com (starter plan)"
echo "  📧 pro@example.com (pro plan)"
echo "  📧 promax@example.com (promax plan)"
