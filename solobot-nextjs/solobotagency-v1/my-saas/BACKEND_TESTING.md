# Backend Testing Guide

## **Step 1: Set Up Environment Variables**

Copy the example file:
```bash
cd backend
cp .env.example .env.local
```

Edit `backend/.env.local` and set real values:

```env
# PostgreSQL (keep as is - database will be running in Docker)
DATABASE_URL="postgresql://saasuser:saaspassword@localhost:5432/saasdb"

# NextAuth
NEXTAUTH_URL="http://localhost:3001"
NEXTAUTH_SECRET=your_nextauth_secret_here_change_in_production

# Stripe (use test keys from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_KEY_HERE

# OAuth Providers (Optional - comment out for now)
# GITHUB_ID=your_github_id
# GITHUB_SECRET=your_github_secret
# GOOGLE_ID=your_google_id
# GOOGLE_SECRET=your_google_secret
```

**For testing without Stripe account:**
- Use placeholder values
- API won't process real payments
- But testing structure will work

---

## **Step 2: Generate NextAuth Secret**

Generate a secure random secret:
```bash
openssl rand -base64 32
```

Copy the output and paste into `NEXTAUTH_SECRET` in `.env.local`

Example output (use your own):
```
NEXTAUTH_SECRET=abc123def456ghi789jkl012mno345p
```

---

## **Step 3: Start Database**

In a new terminal:
```bash
cd database
docker-compose up -d
```

Verify it's running:
```bash
docker-compose ps

# Should show:
# NAME              STATUS
# saas-postgres     Up 2 seconds
# saas-pgadmin      Up 1 second
```

Run migrations:
```bash
DATABASE_URL="postgresql://saasuser:saaspassword@localhost:5432/saasdb" bash migrations/migrate.sh
```

Seed test data:
```bash
DATABASE_URL="postgresql://saasuser:saaspassword@localhost:5432/saasdb" bash seeds/seed.sh
```

Verify with pgAdmin:
- Open http://localhost:5050
- Login: admin@example.com / admin
- Add server: localhost:5432, user saasuser

---

## **Step 4: Install Backend Dependencies**

```bash
cd backend
npm install
```

---

## **Step 5: Type Check**

```bash
npm run type-check
```

Should return no errors. If errors, report them.

---

## **Step 6: Run Tests**

```bash
npm run test
```

Should pass (especially the access control tests).

---

## **Step 7: Start Backend**

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.2.0
- Local:        http://localhost:3001
```

Backend is now running on **port 3001**.

---

## **Step 8: Test Endpoints**

### **Option A: Using curl**

#### **Test 1: Get Bots (No Auth - Should Fail)**
```bash
curl -X GET http://localhost:3001/api/bots
```

Expected response:
```json
{"error":"Unauthorized"}
```

#### **Test 2: Create Session (Manual)**

First, create a test user by calling NextAuth:
```bash
curl -X POST http://localhost:3001/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"free@example.com","password":"test"}'
```

Or access session in browser:
```
http://localhost:3001/api/auth/session
```

#### **Test 3: List Bots (With Session)**

After authenticating, get the session cookie and use it:
```bash
curl -X GET http://localhost:3001/api/bots \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN"
```

Expected response (free user):
```json
{
  "plan": "free",
  "bots": [],
  "total": 0
}
```

#### **Test 4: List Bots (Pro User)**

Get session for pro@example.com (from seed data), then:
```bash
curl -X GET http://localhost:3001/api/bots \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN"
```

Expected response (pro user):
```json
{
  "plan": "pro",
  "bots": [
    {
      "id": "bot-a",
      "name": "Bot A",
      "description": "Placeholder for your first bot...",
      "requiredPlan": "starter",
      "enabled": true
    },
    {
      "id": "bot-b",
      "name": "Bot B",
      "description": "Placeholder for your second bot...",
      "requiredPlan": "pro",
      "enabled": true
    }
  ],
  "total": 2
}
```

#### **Test 5: Access Bot (Unauthorized)**

Starter user trying to access bot-b (pro only):
```bash
curl -X POST http://localhost:3001/api/bots/bot-b \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

Expected response (403):
```json
{"error":"Upgrade your plan to access this bot"}
```

#### **Test 6: Access Bot (Authorized)**

Pro user trying to access bot-b:
```bash
curl -X POST http://localhost:3001/api/bots/bot-b \
  -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

Expected response (200):
```json
{"message":"Bot B placeholder response"}
```

#### **Test 7: Rate Limiting**

Make 51 requests to bot endpoint in 60 seconds:
```bash
for i in {1..51}; do
  curl -X POST http://localhost:3001/api/bots/bot-a \
    -H "Cookie: next-auth.session-token=YOUR_SESSION_TOKEN"
done
```

The 51st request should return 429:
```json
{"error":"Too many requests"}
```

---

### **Option B: Using Postman**

1. **Download Postman** (https://www.postman.com/downloads/)

2. **Create Collection: My SaaS Backend**

3. **Add Requests:**

```
GET http://localhost:3001/api/bots
  Header: Authorization: Bearer YOUR_SESSION_TOKEN

GET http://localhost:3001/api/bots/bot-a
  Header: Authorization: Bearer YOUR_SESSION_TOKEN

POST http://localhost:3001/api/stripe/checkout
  Body (JSON):
  {
    "plan": "starter"
  }

POST http://localhost:3001/api/stripe/portal
```

---

## **Step 9: Test NextAuth Session**

Open browser and visit:
```
http://localhost:3001/api/auth/session
```

You should see session data (if logged in):
```json
{
  "user": {
    "id": "user-pro-001",
    "email": "pro@example.com",
    "name": "Pro User",
    "image": null
  },
  "expires": "2026-04-15T12:34:56.789Z"
}
```

---

## **Test Data Available**

From the seed:

| Email | Plan | Password | Access |
|-------|------|----------|--------|
| free@example.com | free | N/A | No bots |
| starter@example.com | starter | N/A | bot-a |
| pro@example.com | pro | N/A | bot-a, bot-b |
| promax@example.com | promax | N/A | all bots |

---

## **Troubleshooting**

### **"Cannot find module 'next/server'"**
```bash
npm install
npm run build
npm run dev
```

### **"Database connection failed"**
```bash
# Check database is running
docker-compose ps

# Verify DATABASE_URL in .env.local
echo $DATABASE_URL
```

### **"NextAuth not configured"**
- Check `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL=http://localhost:3001`

### **"Rate limit returns 429 immediately"**
- In-memory limiter resets on server restart
- Normal behavior - restart backend to test again

### **"Stripe not working"**
- It won't process real payments without live Stripe keys
- But route structure is correct
- Can test with mock Stripe responses

---

## **What to Verify**

After testing, verify:

✅ Backend starts without errors
✅ TypeScript compilation passes
✅ Tests pass (at least access.test.ts)
✅ Auth guards work (401 without session)
✅ Plan enforcement works (403 for unauthorized plans)
✅ Rate limiting works (429 after limit)
✅ Database queries work (fetches plans correctly)
✅ Bots are filtered by plan
✅ No console errors

---

## **Next: Frontend Testing**

After backend passes all tests:
1. Audit frontend pages
2. Set up frontend env vars
3. Start frontend on port 3000
4. Test complete auth flow
5. Test bot access flow
6. Test checkout flow (with test Stripe keys)

---

**Ready? Run these commands in order:**

```bash
# Terminal 1: Database
cd database && docker-compose up -d

# Terminal 2: Backend
cd backend && npm install && npm run dev

# Terminal 3: Test
npm run type-check
npm run test

# Then use Terminal 4 for curl/Postman tests
```
