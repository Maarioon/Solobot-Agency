# Supabase Database Configuration

This folder contains all database setup, migrations, and seed data for the SaaS platform.
The project uses **Supabase** as the managed PostgreSQL backend.

---

## Structure

```
my-saas/
├── database/
│   ├── migrations/                   # SQL migration files (run in order)
│   │   ├── 001_init_users.sql        # Users + Profiles tables, RLS, triggers
│   │   ├── 002_bots.sql              # Bots table, RLS, trigger
│   │   ├── 003_subscriptions.sql     # Subscriptions + Stripe fields, RLS, trigger
│   │   ├── 004_chat_messages.sql     # Chat history per user + bot
│   │   ├── 005_system_resilience.sql # Stripe idempotency + rate limiting tables
│   │   └── migrate.sh                # Helper script (CLI or psql fallback)
│   ├── seeds/
│   │   ├── 001_initial_seed.sql      # Dev test users, bots, subscriptions, messages
│   │   └── seed.sh                   # Helper script
│   └── README.md                     # This file
├── backend/                          # Next.js 14 API server (Supabase service-role only)
├── frontend/                         # Next.js 14 UI (talks to backend, never Supabase directly)
├── docker-compose.yml
└── .gitignore
```

---

## Quick Start

### Option 1: Supabase Cloud (Production / Staging)

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your credentials from **Project Settings → API**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
3. Run migrations via the **SQL Editor** (paste each file in order), or use the CLI:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase db push
   ```

---

### Option 2: Local Development with Supabase CLI

```bash
# 1. Install Supabase CLI (one-time)
npm install -g supabase
# or: brew install supabase/tap/supabase

# 2. Start the full local Supabase stack (requires Docker)
supabase start

# Output includes your local credentials:
#   API URL:          http://localhost:54321
#   Anon Key:         eyJ...
#   Service Role Key: eyJ...
#   Studio UI:        http://localhost:54323
#   DB URL:           postgresql://postgres:postgres@localhost:54322/postgres

# 3. Push migrations
supabase db push

# 4. Seed development data
bash database/seeds/seed.sh
```

---

### Option 3: SQL Editor (manual, no CLI)

Paste each file into the Supabase **SQL Editor** in order:

1. `database/migrations/001_init_users.sql`
2. `database/migrations/002_bots.sql`
3. `database/migrations/003_subscriptions.sql`
4. `database/migrations/004_chat_messages.sql`
5. `database/migrations/005_system_resilience.sql`

---

## Migrations

Migrations run in numerical order. **All are fully idempotent — safe to re-run.**

| # | File | What it creates |
|---|------|-----------------|
| 001 | `001_init_users.sql` | `users`, `profiles` tables · `update_updated_at_column()` trigger function |
| 002 | `002_bots.sql` | `bots` table (custom bots created by users) |
| 003 | `003_subscriptions.sql` | `subscriptions` table with full Stripe billing fields |
| 004 | `004_chat_messages.sql` | `chat_messages` table (conversation history per user + bot) |
| 005 | `005_system_resilience.sql` | `processed_stripe_events` (idempotency) · `rate_limits` tables |

### RLS Security Model

Every table has **Row Level Security (RLS) enabled**. Policies are scoped to the
`service_role` role **only** — this means:

- ✅ The backend (using `SUPABASE_SERVICE_ROLE_KEY`) has full access automatically
- 🔒 Anyone using the anon or authenticated client key is **completely blocked**
- 🔒 There is **no direct client access** to any table — all reads/writes go through the backend API

```sql
-- Example of the secure pattern used in every migration:
ALTER TABLE public.some_table ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "service_role_some_table_all" ON public.some_table;
CREATE POLICY "service_role_some_table_all" ON public.some_table
  TO service_role          -- ← scoped to service_role ONLY, not anon/authenticated
  USING (true)
  WITH CHECK (true);
```

### Idempotency (Re-run Safety)

All migration files are designed to be re-runnable without errors:

| Statement type | Idempotency technique |
|---|---|
| `CREATE TABLE` | `IF NOT EXISTS` |
| `CREATE INDEX` | `IF NOT EXISTS` |
| `CREATE POLICY` | `DROP POLICY IF EXISTS` then `CREATE POLICY` |
| `CREATE TRIGGER` | `CREATE OR REPLACE TRIGGER` (PostgreSQL 14+) |
| `CREATE FUNCTION` | `CREATE OR REPLACE FUNCTION` |

> ⚠️ PostgreSQL does **not** support `CREATE POLICY IF NOT EXISTS` or
> `CREATE TRIGGER IF NOT EXISTS`. The patterns above are the correct workarounds.

### Add a New Migration

```bash
# From the my-saas/ root
touch database/migrations/006_your_feature.sql
```

Always:
- ✅ Use `IF NOT EXISTS` on tables and indexes
- ✅ Use `DROP POLICY IF EXISTS` before `CREATE POLICY`
- ✅ Use `CREATE OR REPLACE TRIGGER` (not `CREATE TRIGGER`)
- ✅ Enable RLS: `ALTER TABLE public.your_table ENABLE ROW LEVEL SECURITY`
- ✅ Restrict the policy with `TO service_role`
- ✅ Add indexes for foreign keys and frequently queried columns

---

## Seed Data

> **Note:** This project uses **Clerk** for authentication. Users are normally created
> automatically via the `POST /api/webhooks/clerk` webhook. The seed file creates test
> users directly in the database for local development convenience.

| Email | Plan | Bots | Purpose |
|-------|------|------|---------|
| free@example.com | free | 1 | Test free tier (no library bot access) |
| starter@example.com | starter | 1 | Test Starter plan (Bot A only) |
| pro@example.com | pro | 2 | Test Pro plan (Bot A + B, custom bots) |
| promax@example.com | promax | 1 | Test Pro Max (all bots, unlimited) |

Run seeds:
```bash
# From the my-saas/ root
bash database/seeds/seed.sh
```

---

## Environment Variables

Add to `backend/.env.local` (copy from `backend/.env.example`):

```env
# Supabase — get from Project Settings → API in the Supabase dashboard
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key...
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key...

# Clerk — get from clerk.com dashboard
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
WEBHOOK_SECRET=whsec_...

# Stripe — get from dashboard.stripe.com
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PROMAX_PRICE_ID=price_...
```

> ⚠️ **Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.** It has full database
> access and must remain server-side only. The frontend never talks to Supabase directly.

---

## Supabase Dashboard Quick Links

| Feature | Path |
|---------|------|
| Table Editor | Project → Table Editor |
| SQL Editor | Project → SQL Editor |
| Auth Users | Project → Authentication → Users |
| API Docs | Project → API |
| RLS Policies | Project → Table Editor → (table) → Policies |

---

## Troubleshooting

### "already exists" errors on re-run

All migration files use `IF NOT EXISTS`, `CREATE OR REPLACE`, and `DROP ... IF EXISTS`
guards — re-running is fully safe. If you need a full reset on a local dev database:

```sql
-- ⚠️ DEVELOPMENT ONLY — destroys all data
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;
```

Then re-run all migrations.

### RLS blocking queries

The backend uses `SUPABASE_SERVICE_ROLE_KEY` which **automatically bypasses RLS** at the
JWT level — no policy is required for service-role access. All policies in this project
are scoped to `TO service_role` for documentation clarity only.

If you see RLS errors, check that:
1. You are using `SUPABASE_SERVICE_ROLE_KEY`, **not** the anon key, in your backend
2. The key is correctly set in `backend/.env.local`
3. The Supabase client in `backend/lib/db/client.ts` is using the service-role key

### Local Supabase won't start

```bash
# Ensure Docker is running, then:
supabase stop
supabase start
```

---

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Supabase CLI Reference](https://supabase.com/docs/reference/cli)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript)
- [Clerk + Supabase Integration](https://clerk.com/docs/integrations/databases/supabase)
