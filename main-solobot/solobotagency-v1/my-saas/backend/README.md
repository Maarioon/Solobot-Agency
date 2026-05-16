# Backend - API Server

NodeJS/Next.js API server handling all backend operations.

**Port:** 3001 (development)

## Structure

```
backend/
├── app/api/              # API routes
│   ├── auth/
│   │   ├── signin/route.ts        # POST /api/auth/signin (REST)
│   │   ├── signup/route.ts        # POST /api/auth/signup (REST)
│   │   ├── me/route.ts            # GET /api/auth/me (REST)
│   │   ├── signout/route.ts       # POST /api/auth/signout (REST)
│   │   └── nextauth/route.ts      # NextAuth catch-all (legacy)
│   ├── bots/route.ts              # GET /api/bots - List accessible bots
│   ├── subscriptions/route.ts      # GET /api/subscriptions - User subscription
│   ├── stripe/
│   │   ├── checkout/route.ts      # POST /api/stripe/checkout - Create session
│   │   └── webhook/route.ts       # POST /api/stripe/webhook - Webhook handler
│   └── ...
├── lib/                  # Backend utilities
│   ├── auth/            # Authentication & helpers
│   │   ├── config.ts    # NextAuth configuration
│   │   └── helpers.ts   # Auth helper utilities
│   ├── db/              # Database client and queries
│   │   ├── client.ts    # PostgreSQL connection
│   │   └── queries.ts   # Common queries
│   ├── stripe/          # Stripe integration
│   ├── config/          # App configuration
│   └── utils/           # Utilities (access control, errors, rate limiting)
├── database/            # PostgreSQL migrations and seeds
├── middleware.ts        # Rate limiting, CORS, etc
├── package.json
├── Dockerfile
└── .env.example
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/saasdb"
NEXTAUTH_URL="http://localhost:3001"
NEXTAUTH_SECRET=your_secret_here
NEXT_PUBLIC_APP_URL="http://localhost:3000"  # Frontend URL for Stripe redirects
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Development

```bash
cd backend

# Install dependencies
npm install

# Run migrations
DATABASE_URL="..." bash ../database/migrations/migrate.sh

# Start development server (runs on port 3001)
npm run dev
```

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/signin
Login with email and password. Returns user object and sets auth cookie.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "plan": "pro"
  }
}
```

#### POST /api/auth/signup
Create new user account. Returns user object and sets auth cookie.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "plan": "free"
  }
}
```

#### GET /api/auth/me
Get current authenticated user. Requires valid auth cookie.

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "plan": "pro"
  }
}
```

#### POST /api/auth/signout
Logout current user. Clears auth cookie and deletes session.

**Response (200):**
```json
{
  "message": "Signed out successfully"
}
```

### Bot Endpoints

#### GET /api/bots
List all bots accessible by current user based on their subscription plan.

**Response (200):**
```json
{
  "plan": "pro",
  "bots": [
    {
      "id": "bot-a",
      "name": "Bot A",
      "description": "...",
      "requiredPlan": "starter",
      "enabled": true
    }
  ],
  "total": 2
}
```

### Subscription Endpoints

#### GET /api/subscriptions
Get current user's subscription status and plan.

**Response (200):**
```json
{
  "plan": "pro",
  "status": "active",
  "currentPeriodEnd": "2024-05-09T12:00:00Z"
}
```

### Stripe Endpoints

#### POST /api/stripe/checkout
Create a Stripe Checkout session for upgrading to a plan.

**Request:**
```json
{
  "plan": "pro"
}
```

**Response (200):**
```json
{
  "url": "https://checkout.stripe.com/..."
}
```

#### POST /api/stripe/webhook
Webhook endpoint for Stripe events. Use this URL in Stripe dashboard.

---

## Connecting from Frontend

The React frontend at `http://localhost:3000` makes HTTP requests to these endpoints:

```typescript
// Login
const response = await fetch('/api/auth/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',  // Important: sends auth cookie
  body: JSON.stringify({ email, password })
})

// All endpoints require credentials: 'include' to send/receive auth cookies
```

## Authentication Flow

1. **Frontend calls** `POST /api/auth/signin`
2. **Backend validates** email/password against database
3. **Backend creates session** in `public.sessions` table
4. **Backend returns** user object + sets `auth-token` cookie
5. **Frontend stores** user in React Context
6. **Subsequent requests** automatically include `auth-token` cookie
7. **Backend extracts** user from cookie using `getUserFromRequest()`

## Testing

```bash
npm test              # Run unit tests
npm run test:coverage # With coverage
```

## Deployment

See root `docker-compose.yml` for containerized deployment.

For production:
1. Build image with latest code
2. Set environment variables on host
3. Use managed PostgreSQL (AWS RDS recommended)
4. Configure Stripe webhook to point to your API URL

