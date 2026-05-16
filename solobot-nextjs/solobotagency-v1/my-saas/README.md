# My SaaS - Full Stack Application

A complete SaaS platform with separated frontend and backend services for scalable deployment.

## Architecture

```
┌─────────────────┐
│   Frontend      │  (localhost:3000)
│  - Pages        │  - React/Next.js
│  - Components   │  - Tailwind CSS
│  - Auth UI      │  - E2E Tests (Cypress)
└────────┬────────┘
         │  HTTP
         │  fetch/axios
         ▼
┌─────────────────┐
│    Backend      │  (localhost:3001)
│  - API Routes   │  - Next.js API
│  - Auth Logic   │  - NextAuth
│  - Database ORM │  - PostgreSQL
│  - Stripe       │  - Webhooks
└────────┬────────┘
         │  SQL
         │
         ▼
    ┌─────────────┐
    │ PostgreSQL  │  (localhost:5432)
    │  Database   │
    └─────────────┘
```

## Project Structure

```
my-saas/
├── backend/                    # API Server (Port 3001)
│   ├── app/api/               # API routes
│   ├── lib/                   # Backend utilities
│   ├── database/             # Migrations & seeds
│   ├── middleware.ts         # API middleware
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
│
├── frontend/                   # Web App (Port 3000)
│   ├── app/                  # Pages & layouts
│   ├── components/          # React components
│   ├── lib/hooks/          # Custom hooks
│   ├── middleware.ts       # Auth guard
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
│
├── shared/                    # Shared code (future)
│   └── types/               # Shared TypeScript types
│
├── database/docker-compose.yml  # Database only
├── docker-compose.yml           # Full stack orchestration
└── README.md                    # This file
```

## Quick Start

### Local Development (Separate Terminals)

```bash
# 1. Start PostgreSQL
cd database
docker-compose up -d

# 2. Terminal 1 - Backend (port 3001)
cd backend
npm install
cp .env.example .env.local
npm run dev

# 3. Terminal 2 - Frontend (port 3000)
cd frontend
npm install
cp .env.example .env.local
npm run dev

# 4. Open browser
# Frontend: http://localhost:3000
# Backend:  http://localhost:3001
# pgAdmin:  http://localhost:5050
```

### Local Development (Docker)

```bash
# Start all services at once
docker-compose up -d

# Check logs
docker-compose logs -f frontend
docker-compose logs -f backend

# Stop all services
docker-compose down
```

## Services

### Frontend (Port 3000)
React/Next.js web application

[→ Frontend Documentation](frontend/README.md)

### Backend (Port 3001)
Next.js API server with authentication, payments, and data management

[→ Backend Documentation](backend/README.md)

### Database
PostgreSQL with migrations and seed data

[→ Database Documentation](database/README.md)

## Technology Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS, Cypress
- **Backend:** Next.js 14 API Routes, NextAuth.js
- **Database:** PostgreSQL 15
- **Payments:** Stripe
- **Auth:** NextAuth.js with custom PostgreSQL adapter
- **Deployment:** Docker & Docker Compose

## Environment Variables

### Backend (.env.local)
```
DATABASE_URL=postgresql://saasuser:saaspassword@localhost:5432/saasdb
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=dev_secret_change_in_production
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Common Tasks

### Run Migrations
```bash
cd backend
DATABASE_URL="..." bash database/migrations/migrate.sh
```

### Run Tests
```bash
# Backend
cd backend && npm test

# Frontend  
cd frontend && npm test

# E2E (requires both services running)
cd frontend && npm run test:e2e
```

### Build for Production
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

## Deployment

### Using Docker Compose
```bash
docker-compose up -d
```

### Separate Servers (Production)
Deploy backend and frontend to different servers with environment variables pointing to the correct URLs.

## Debugging

### View Service Logs
```bash
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres
```

### Connect to Database
```bash
psql postgresql://saasuser:saaspassword@localhost:5432/saasdb
```

## Key Features

✅ **Separated Frontend & Backend** - Independent scaling and deployment  
✅ **PostgreSQL Database** - Robust relational database  
✅ **NextAuth.js** - Secure authentication  
✅ **Stripe Integration** - Payment processing  
✅ **Docker Ready** - One-command deployment  
✅ **Type Safe** - Full TypeScript  
✅ **Row-Level Security** - Database-level security policies  
✅ **E2E Testing** - Cypress integration  

## Project Ownership

| Component | Owner |
|-----------|-------|
| Backend API, Database, Auth | Backend Team |
| Frontend Pages, Components, UI | Frontend Team |
| Shared Types | Both Teams |
| DevOps, Docker | DevOps Team |

## Next Steps

1. Start PostgreSQL: `cd database && docker-compose up -d`
2. Run migrations: `cd backend && npm install && bash database/migrations/migrate.sh`
3. Start backend: `cd backend && npm run dev`
4. Start frontend: `cd frontend && npm install && npm run dev`
5. Open http://localhost:3000

---

For detailed documentation, see:
- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)
- [Database README](database/README.md)
