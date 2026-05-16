# Frontend - Web Application

React + Vite frontend for customer-facing interface.

**Port:** 3000 (development)

## Structure

```
frontend/
├── src/
│   ├── pages/              # Page components (routes)
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── BillingPage.tsx
│   │   ├── BotsPage.tsx
│   │   ├── BotDetailPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── PublicPage.tsx
│   ├── components/         # React components
│   │   ├── auth/          # Auth forms
│   │   ├── bots/          # Bot UI components
│   │   ├── layout/        # Layout components (sidebar, topbar)
│   │   ├── subscription/  # Subscription UI
│   │   ├── ProtectedRoute.tsx
│   ├── lib/
│   │   ├── auth.tsx       # Auth context & provider
│   │   ├── hooks/         # Custom React hooks (useSession, useSubscription)
│   │   ├── config/        # Frontend config (plans, bots)
│   │   └── utils/         # Utility functions (access control)
│   ├── assets/            # Static assets (CSS, images)
│   ├── App.tsx            # Main app component with routing
│   └── main.tsx           # React entry point
├── index.html             # HTML entry point
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript config
├── package.json
└── Dockerfile
```

## Routing

Routes are configured in `src/App.tsx` using React Router:

- `/` - Public landing page
- `/auth/login` - Login page
- `/auth/signup` - Signup page
- `/dashboard` - Main dashboard (protected)
- `/dashboard/bots` - Bots listing (protected)
- `/dashboard/bots/:botId` - Bot detail page (protected)
- `/dashboard/billing` - Billing page (protected)
- `/dashboard/settings` - Settings page (protected)

## Key Files

- **src/lib/auth.tsx** - Authentication context and provider. Handles login, signup, logout, and session management. Calls backend `/api/auth/*` endpoints.
- **src/lib/config/plans.ts** - Subscription plan configuration (shared with backend)
- **src/lib/config/bots.ts** - Bot registry configuration (shared with backend)
- **src/lib/utils/access.ts** - Access control logic for bots based on user plan

## Environment Variables

See `.env.example` for required environment variables:

```
VITE_API_URL=http://localhost:3001
VITE_STRIPE_STARTER_PRICE_ID=price_starter
VITE_STRIPE_PRO_PRICE_ID=price_pro
VITE_STRIPE_PROMAX_PRICE_ID=price_promax
```

## Development

```bash
# Install dependencies
npm install

# Start dev server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
npm run test:watch
npm run test:e2e
npm run test:e2e:open
```

## Backend API

The frontend expects the backend to be running on `http://localhost:3001`.

Key API endpoints used:

- `POST /api/auth/signin` - Login with email/password
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/signout` - Logout
- `GET /api/auth/me` - Get current user
- `GET /api/subscriptions` - Get user subscription plan
- `POST /api/stripe/checkout` - Create Stripe checkout session
- `GET /api/bots` - Get user's accessible bots

## Features

- **Authentication:** React Context with backend API integration
- **Protected Routes:** `/dashboard/*` requires login (via `ProtectedRoute` component)
- **Styling:** Global CSS + Tailwind CSS
- **Routing:** React Router v6
- **State Management:** React Context
- **API Communication:** Fetch to backend at `/api` (proxied by Vite dev server)

## Common Tasks

### Add a New Page

1. Create component in `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`

### Add a Component

Create in appropriate directory under `src/components/`

### Call Backend API

```typescript
// In a React component
const response = await fetch('/api/endpoint', {
  method: 'GET',
  credentials: 'include', // Important for auth
})
const data = await response.json()
```

### Add a New Bot

1. Add entry to `src/lib/config/bots.ts`
2. Create page at `src/pages/BotDetailPage.tsx` (already handles all bots dynamically)

### Add a New Plan

1. Update `src/lib/config/plans.ts`
2. Update plan configuration in backend
3. Update Stripe price IDs in `.env.local`

## Login Flow

1. User submits email/password on `/auth/login`
2. Frontend calls `POST /api/auth/signin`
3. Backend validates and returns user object
4. Frontend stores in React Context
5. User redirected to `/dashboard`

## Backend Independence

The backend and database are **completely unaffected** by this frontend conversion:

- All API endpoints remain identical
- Backend routes, database, and middleware unchanged
- Frontend is a pure consumer of existing APIs
- Can be deployed independently


## Deployment

See root `docker-compose.yml` for containerized deployment.

For production:
1. Build with `npm run build`
2. Set `NEXT_PUBLIC_API_URL` to production API URL
3. Deploy to Vercel, AWS Amplify, or Docker
4. Ensure cookies work across backend domain
