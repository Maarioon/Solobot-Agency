#!/bin/bash
# Quick start script for backend testing
# Usage: ./test-backend.sh

set -e

echo "🚀 Backend Testing Quick Start"
echo "=============================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check Prerequisites
echo "${BLUE}1. Checking prerequisites...${NC}"

if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed"
    exit 1
fi
echo "✅ Docker found"

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi
echo "✅ npm found"

if ! command -v node &> /dev/null; then
    echo "❌ Node is not installed"
    exit 1
fi
echo "✅ Node found"

echo ""
echo "${BLUE}2. Starting database...${NC}"

if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI is not installed. Please install it using: 'npm install -g supabase'"
    exit 1
fi
echo "✅ Supabase CLI found"

# Start supabase
supabase start
echo "✅ Local Supabase database running"

# Run migrations and seed data
echo ""
echo "${BLUE}3. Running migrations...${NC}"
supabase db push
echo "✅ Migrations completed"

# Seed data
echo ""
echo "${BLUE}4. Seeding test data...${NC}"
cat database/seeds/001_initial_seed.sql | supabase db psql > /dev/null 2>&1
echo "✅ Test data seeded"

# Install dependencies
echo ""
echo "${BLUE}5. Installing backend dependencies...${NC}"
cd backend

if [ -d "node_modules" ]; then
    echo "ℹ️  Dependencies already installed"
else
    npm install > /dev/null 2>&1
    echo "✅ Dependencies installed"
fi

# Type check
echo ""
echo "${BLUE}6. Running TypeScript type check...${NC}"
npm run type-check > /dev/null 2>&1
echo "✅ Type check passed"

# Run tests
echo ""
echo "${BLUE}7. Running tests...${NC}"
npm run test 2>&1 | grep -E "(PASS|FAIL|Tests:|Suites:)" || true
echo "✅ Tests completed"

echo ""
echo "${GREEN}========================================${NC}"
echo "${GREEN}✨ Backend is ready for testing!${NC}"
echo "${GREEN}========================================${NC}"
echo ""

echo "${YELLOW}Next steps:${NC}"
echo ""
echo "1. Start backend (recommended: new terminal)"
echo "   ${BLUE}cd backend && npm run dev${NC}"
echo ""
echo "2. Test endpoints using curl or Postman"
echo "   ${BLUE}curl http://localhost:3001/api/auth/session${NC}"
echo ""
echo "3. View test data:"
echo "   - free@example.com (free plan)"
echo "   - starter@example.com (starter plan)"
echo "   - pro@example.com (pro plan)"
echo "   - promax@example.com (promax plan)"
echo ""
echo "4. Monitor logs"
echo "   ${BLUE}docker-compose logs -f${NC}"
echo ""
echo "For more details, see: BACKEND_TESTING.md"
echo ""
