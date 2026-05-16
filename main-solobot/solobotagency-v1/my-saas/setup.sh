#!/bin/bash
# Setup script for My SaaS - Frontend & Backend Separation

set -e

echo "🚀 My SaaS Setup Script"
echo "========================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

echo "✅ Docker found"
echo ""

# Create .env files if they don't exist
echo "📝 Setting up environment files..."

if [ ! -f "backend/.env.local" ]; then
    cp backend/.env.example backend/.env.local
    echo "✅ Created backend/.env.local"
else
    echo "⏭️  backend/.env.local already exists"
fi

if [ ! -f "frontend/.env.local" ]; then
    cp frontend/.env.example frontend/.env.local
    echo "✅ Created frontend/.env.local"
else
    echo "⏭️  frontend/.env.local already exists"
fi

if [ ! -f ".env" ]; then
    cat > .env << EOF
# Root environment file for Docker Compose
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
EOF
    echo "✅ Created root .env"
else
    echo "⏭️  .env already exists"
fi

echo ""
echo "📦 Installing dependencies..."
echo ""

# Install backend dependencies
echo "→ Installing backend dependencies..."
cd backend
npm install
cd ..
echo "✅ Backend dependencies installed"
echo ""

# Install frontend dependencies
echo "→ Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo "✅ Frontend dependencies installed"
echo ""

echo "🐘 Setting up PostgreSQL..."
cd database
docker-compose up -d
cd ..
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 5

echo ""
echo "🗄️  Running database migrations..."
DATABASE_URL="postgresql://saasuser:saaspassword@localhost:5432/saasdb" bash database/migrations/migrate.sh
echo "✅ Migrations completed"

echo ""
echo "🌱 Seeding database with test data..."
DATABASE_URL="postgresql://saasuser:saaspassword@localhost:5432/saasdb" bash database/seeds/seed.sh
echo "✅ Database seeded"

echo ""
echo "════════════════════════════════════════"
echo "✨ Setup Complete!"
echo "════════════════════════════════════════"
echo ""
echo "🎯 Next Steps:"
echo ""
echo "Terminal 1 - Backend (API Server on port 3001):"
echo "  cd backend && npm run dev"
echo ""
echo "Terminal 2 - Frontend (Web App on port 3000):"
echo "  cd frontend && npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo ""
echo "📊 Database Management:"
echo "  pgAdmin: http://localhost:5050 (admin/admin)"
echo ""
echo "📚 Documentation:"
echo "  - Backend setup:    backend/README.md"
echo "  - Frontend setup:   frontend/README.md"
echo "  - Database setup:   database/README.md"
echo ""
echo "Test Users (from database seed):"
echo "  - free@example.com"
echo "  - starter@example.com"
echo "  - pro@example.com"
echo "  - promax@example.com"
echo ""
