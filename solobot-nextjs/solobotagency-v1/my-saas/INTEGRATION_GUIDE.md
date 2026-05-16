# Full Stack Integration Guide

Complete guide on how the frontend, backend, and database work together.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                  │
│                      Port 3000                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Pages: Login, Signup, Dashboard, Billing, Bots       │   │
│  │ State: React Context (Authentication)                │   │
│  │ Routing: React Router v6                             │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP Requests
                       │ (REST API)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 Backend (Next.js API)                       │
│                      Port 3001                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Auth Endpoints:                                      │   │
│  │   POST /api/auth/signin                              │   │
│  │   POST /api/auth/signup                              │   │
│  │   GET  /api/auth/me                                  │   │
│  │   POST /api/auth/signout                             │   │
│  │                                                      │   │
│  │ Application Endpoints:                               │   │
│  │   GET  /api/bots                                     │   │
│  │   GET  /api/subscriptions                            │   │
│  │   POST /api/stripe/checkout                          │   │
│  │   POST /api/stripe/webhook                           │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ Queries
                       │
┌──────────────────────▼──────────────────────────────────────┐
│              PostgreSQL Database                            │
│                      Port 5432                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Tables:                                              │   │
│  │   • public.users (authentication)                    │   │
│  │   • public.sessions (session management)             │   │
│  │   • public.subscriptions (user plans)                │   │
│  │   • public.bots (available bots)                     │   │
│  │   • + more for Stripe integration                    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Authentication Flow

### Signup Flow

```
1. User enters email & password on SignupPage
   └─> React component: src/pages/SignupPage.tsx

2. Frontend calls: POST /api/auth/signup
   │  Body: { email, password, name }
   │  Includes: credentials: 'include' (for future cookies)
   │
   └─> Handled by: backend/app/api/auth/signup/route.ts

3. Backend validates input with Zod schema

4. Backend checks if email already exists

5. Backend creates new user in database
   └─> INSERT INTO public.users

6. Backend creates session token and stores in database
   └─> INSERT INTO public.sessions

7. Backend returns user object and sets auth cookie
   └─> Response: { user: { id, email, name, plan } }
   └─> Cookie: Set auth-token (httpOnly, secure)

8. Frontend receives user object
   └─> Stores in React Context via setUser()
   └─> Redirects to /dashboard

9. Browser stores auth-token cookie automatically
   └─> Will be sent with all subsequent requests
```

### Login Flow

```
1. User enters email & password on LoginPage
   └─> React component: src/pages/LoginPage.tsx

2. Frontend calls: POST /api/auth/signin
   │  Body: { email, password }
   │  Includes: credentials: 'include'
   │
   └─> Handled by: backend/app/api/auth/signin/route.ts

3. Backend validates input

4. Backend queries database for user by email
   └─> SELECT * FROM public.users WHERE email = $1

5. Backend validates password (demo only - see note below)

6. Backend creates session token
   └─> INSERT INTO public.sessions

7. Backend gets user's active plan
   └─> SELECT status FROM public.subscriptions WHERE user_id = $1

8. Backend returns user object with plan and sets auth cookie
   └─> Response: { user: { id, email, name, plan } }

9. Frontend stores user in React Context
   └─> Redirects to /dashboard
```

### Session Check Flow

```
1. Frontend app mounts (src/main.tsx)
   └─> AuthProvider runs useEffect on mount

2. Frontend calls: GET /api/auth/me
   │  No body needed
   │  Includes: credentials: 'include'
   │  Browser automatically includes: Cookie: auth-token=...
   │
   └─> Handled by: backend/app/api/auth/me/route.ts

3. Backend extracts auth-token from cookies

4. Backend queries for valid session
   └─> SELECT user_id FROM public.sessions 
       WHERE session_token = $1 AND expires > NOW()

5. Backend gets user data if session is valid
   └─> SELECT * FROM public.users WHERE id = $1

6. Backend gets user's plan
   └─> SELECT status FROM public.subscriptions WHERE user_id = $1

7. Backend returns user object
   └─> Response: { user: { id, email, name, plan } }
   └─> Frontend sets: isAuthenticated = true

8. If session is invalid/expired
   └─> Response: 401 Unauthorized
   └─> Frontend keeps: isAuthenticated = false
   └─> User stays on login page or redirected to /auth/login
```

### Protected Routes Flow

```
When user tries to access /dashboard:

1. React Router checks if route requires authentication
   └─> ProtectedRoute component

2. ProtectedRoute checks: useAuth().isAuthenticated
   
3. If isAuthenticated == true
   └─> Render the page: <Dashboard />

4. If isAuthenticated == false
   └─> Redirect to /auth/login

5. If isLoading == true (session check in progress)
   └─> Show loading spinner

All dashboard pages are protected this way:
   └─> /dashboard
   └─> /dashboard/bots
   └─> /dashboard/bots/:botId
   └─> /dashboard/billing
   └─> /dashboard/settings
```

## Application Data Flow

### Getting User's Bots

```
1. User navigates to /dashboard/bots
   └─> React component: src/pages/BotsPage.tsx

2. Component calls useEffect hook to fetch bots

3. Frontend calls: GET /api/bots
   │  No body
   │  Includes: credentials: 'include'
   │  Browser includes: Cookie: auth-token=...
   │
   └─> Handled by: backend/app/api/bots/route.ts

4. Backend calls: getUserFromRequest(req)
   │  Extracts auth-token from cookies
   │  │─> SELECT user_id FROM public.sessions...
   │  │─> SELECT * FROM public.users...
   │  └─> Returns user object or null

5. If user is null → Response: 401 Unauthorized

6. Backend rate limits request
   └─> Checks: have we seen this user > 100 times in 60 seconds?

7. Backend gets user's active plan
   └─> SELECT status FROM public.subscriptions...

8. Backend filters bots based on user's plan
   └─> Uses: checkBotAccess(plan, botId)
   │   From: src/lib/utils/access.ts (shared config)

9. Backend returns accessible bots
   └─> Response: { 
        plan: "pro",
        bots: [{ id, name, description, ... }],
        total: 2
      }

10. Frontend receives bots and displays them
    └─> Maps over bots array
    └─> Shows BotCard for each bot
    └─> Access control shown: Open vs Upgrade button
```

### Getting Subscription Status

```
1. Dashboard page mounts
   └─> Calls: useSubscription() hook

2. Hook calls: GET /api/subscriptions
   │  Browser automatically includes auth cookie
   │
   └─> Handled by: backend/app/api/subscriptions/route.ts

3. Backend gets user from auth cookie

4. Backend queries for active subscription
   └─> SELECT status, current_period_end FROM public.subscriptions...

5. Backend returns subscription info
   └─> Response: {
        plan: "pro",
        status: "active",
        currentPeriodEnd: "2024-05-09T..."
      }

6. Frontend displays subscription status
   └─> Shows current plan on billing page
   └─> Shows plan features
   └─> Enables upgrade button if on lower plan
```

### Stripe Checkout Flow

```
1. User clicks "Upgrade to Pro" on billing page
   └─> Component: src/components/subscription/PlanCards.tsx

2. Frontend calls: POST /api/stripe/checkout
   │  Body: { plan: "pro" }
   │  Includes: credentials: 'include'
   │
   └─> Handled by: backend/app/api/stripe/checkout/route.ts

3. Backend gets user from auth cookie

4. Backend validates plan parameter

5. Backend creates Stripe checkout session
   └─> stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: STRIPE_PRICE_ID }],
        success_url: "http://localhost:3000/dashboard/billing?success=true",
        cancel_url: "http://localhost:3000/dashboard/billing?cancelled=true",
        metadata: { userId, plan }
      })

6. Backend returns checkout URL
   └─> Response: { url: "https://checkout.stripe.com/..." }

7. Frontend redirects to Stripe checkout
   └─> window.location.href = url

8. User enters payment on Stripe-hosted page

9. User confirms payment

10. Stripe sends webhook to backend
    └─> POST /api/stripe/webhook
    └─> Handled by: backend/app/api/stripe/webhook/route.ts

11. Backend webhook updates user subscription
    └─> Updates public.subscriptions table
    └─> Sets status = "active"

12. Stripe redirects user back to frontend success page
    └─> /dashboard/billing?success=true

13. Frontend shows success message
```

## Database Schema

### Users Table
```sql
public.users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Sessions Table
```sql
public.sessions (
  id TEXT PRIMARY KEY,
  session_token TEXT UNIQUE NOT NULL,
  user_id TEXT REFERENCES public.users(id),
  expires TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
)
```

### Subscriptions Table
```sql
public.subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES public.users(id),
  plan TEXT NOT NULL,
  status TEXT NOT NULL,
  current_period_end TIMESTAMPTZ,
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)
```

## Key Utilities and Helpers

### Frontend (`src/lib/`)

- **auth.tsx** - Authentication context provider
  - `AuthProvider` - Wraps app with auth state
  - `useAuth()` - Get auth context in components
  - `login()`, `signup()`, `logout()` - Auth actions

- **hooks/useSession.ts** - Get current user
  - Returns: `{ user, isLoading, isAuthenticated }`

- **hooks/useSubscription.ts** - Get subscription status
  - Returns: `{ subscription, isLoading }`

- **utils/access.ts** - Bot access control
  - `checkBotAccess(plan, botId)` - Check if user can access bot

- **config/plans.ts** - Plan configuration
  - Shared with backend
  - Defines: starter, pro, promax plans

- **config/bots.ts** - Bot registry
  - Shared with backend
  - Defines: bot-a, bot-b, bot-c

### Backend (`lib/`)

- **auth/helpers.ts** - Authentication utilities
  - `getUserFromRequest(req)` - Extract user from auth cookie

- **db/client.ts** - Database connection
  - `query(sql, params)` - Execute SQL queries

- **db/queries.ts** - Common queries
  - `getActivePlan(userId)` - Get user's active plan

- **utils/access.ts** - Access control
  - `checkBotAccess(plan, botId)` - Same logic as frontend

## Development Workflow

1. **Start all services:**
   ```bash
   ./docker-helper.sh up
   ```

2. **Check service status:**
   ```bash
   ./docker-helper.sh ps
   ```

3. **View logs:**
   ```bash
   ./docker-helper.sh logs          # All services
   ./docker-helper.sh logs:frontend # Just frontend
   ./docker-helper.sh logs:backend  # Just backend
   ./docker-helper.sh logs:db       # Just database
   ```

4. **Database shell:**
   ```bash
   ./docker-helper.sh shell:db
   # Then run SQL queries
   ```

5. **Stop services:**
   ```bash
   ./docker-helper.sh down
   ```

## Security Considerations

⚠️ **IMPORTANT - This is a demo setup**

- ✅ Passwords are validated (demo only compares against "demo")
- ❌ Passwords are NOT hashed in the database
- ⚠️ Auth tokens are not cryptographically secure
- ⚠️ CORS is not configured
- ⚠️ No rate limiting on auth endpoints

**For Production:**
- Use bcrypt to hash passwords
- Use secure random tokens (already using crypto.randomBytes)
- Enable CORS properly
- Add HTTPS/TLS
- Add proper rate limiting
- Add request validation
- Add comprehensive error handling
- Add request logging
- Use environment secrets management
- Add database backup strategy
- Add monitoring and alerting

## Testing

### Frontend
```bash
cd frontend
npm test                # Run unit tests
npm run test:watch     # Watch mode
npm run test:coverage  # With coverage
npm run test:e2e       # Cypress E2E tests
npm run test:e2e:open  # Cypress interactive
```

### Backend
```bash
cd backend
npm test                # Run unit tests
npm run test:watch     # Watch mode
npm run test:coverage  # With coverage
```

## Troubleshooting

### Frontend can't connect to backend
- Check: `./docker-helper.sh ps`
- Check: `./docker-helper.sh logs:backend`
- Verify backend is running on port 3001
- Check: Frontend requests include `credentials: 'include'`

### "Unauthorized" errors on protected endpoints
- Check: Auth cookie is being set (Chrome DevTools → Application → Cookies)
- Check: Session exists in database: `SELECT * FROM public.sessions;`
- Check: Session hasn't expired: `WHERE expires > NOW()`

### Database connection errors
- Check: PostgreSQL is running: `./docker-helper.sh logs:db`
- Check: DATABASE_URL environment variable is correct
- Check: psql can connect: `./docker-helper.sh shell:db`

### Stripe integration not working
- Check: STRIPE_SECRET_KEY is set in `.env`
- Check: STRIPE_WEBHOOK_SECRET is set in `.env`
- Check: Webhook URL is configured in Stripe dashboard
- Check: test prices exist in Stripe dashboard
