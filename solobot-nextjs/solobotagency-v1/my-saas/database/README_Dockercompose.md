# 🚀 SaaS Application - Docker Compose Setup Guide

## 📋 Overview

This Docker Compose setup provides a complete local development environment with:
- **PostgreSQL Database** (testdb on port 5433)
- **Supabase** (optional local instance on port 5432)
- **Node.js/Express API** (on port 3000)
- **Redis Cache** (on port 6379)
- **PgAdmin** (database management UI on port 5050)

## 📁 Project Structure

```
project-root/
├── docker-compose.yml          # Main compose configuration
├── .env                        # Environment variables
├── Dockerfile                  # API service dockerfile
├── Dockerfile.db              # Database initialization dockerfile
├── package.json               # Node.js dependencies
├── src/
│   └── server.js             # Express API application
└── database/
    └── init-scripts/         # Optional SQL initialization scripts
```

## 🔧 Prerequisites

Make sure you have installed:
- Docker Desktop (https://www.docker.com/products/docker-desktop)
- Docker Compose (comes with Docker Desktop)
- Node.js 18+ (for local development)

## 🚀 Quick Start

### Step 1: Clone/Setup Project
```bash
cd your-project-directory
# Copy all files to your project
```

### Step 2: Configure Environment
Update `.env` file with your values:
```bash
# Database
DB_USER=testuser
DB_PASSWORD=MySecurePassword123!
DB_NAME=testdb
DB_PORT=5433

# Supabase (get real keys from your Supabase project)
SUPABASE_URL=http://localhost:54321
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_key_here
```

### Step 3: Build and Start Services
```bash
# Build images
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Step 4: Initialize Database
```bash
# Wait for PostgreSQL to be healthy (~10 seconds)
# Then initialize tables via API
curl -X POST http://localhost:3000/api/db/init
```

## 🌐 API Endpoints

Once the container is running:

### Health Check
```bash
curl http://localhost:3000/health
```

### Database Connection Test
```bash
curl http://localhost:3000/api/db/test
```

### Initialize Database Tables
```bash
curl -X POST http://localhost:3000/api/db/init
```

### Create a User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

### Get All Users
```bash
curl http://localhost:3000/api/users
```

### Test Supabase Connection
```bash
curl http://localhost:3000/api/supabase/test
```

## 🗄️ Database Access

### Via PgAdmin (Web UI)
1. Open http://localhost:5050
2. Login with credentials from `.env` (default: admin@example.com / admin123)
3. Add new server:
   - Host: `postgres-test`
   - Port: `5432`
   - Username: `testuser`
   - Password: `MySecurePassword123!`
   - Database: `testdb`

### Via Command Line
```bash
# Connect to PostgreSQL
docker-compose exec postgres-test psql -U testuser -d testdb

# Some useful psql commands
\dt                    # List tables
\d users              # Describe users table
SELECT * FROM users;  # Query users
\q                    # Quit
```

## 📊 Docker Services

| Service | Port | Purpose |
|---------|------|---------|
| API | 3000 | Express.js application |
| PostgreSQL | 5433 | Main database |
| Supabase | 5432 | Optional Supabase instance |
| Redis | 6379 | Caching layer |
| PgAdmin | 5050 | Database management UI |

## 🔒 Environment Variables Explained

```env
# Database Configuration
DB_USER=testuser                    # PostgreSQL username
DB_PASSWORD=MySecurePassword123!    # PostgreSQL password
DB_NAME=testdb                      # Database name
DB_PORT=5433                        # External port mapping

# Supabase Configuration
SUPABASE_URL=http://localhost:54321       # Supabase API URL
SUPABASE_ANON_KEY=...                     # Public/anonymous key
SUPABASE_SERVICE_KEY=...                  # Service role key

# Application
NODE_ENV=development                # Environment mode
PORT=3000                          # API port

# Database Connection String
DATABASE_URL=postgresql://testuser:MySecurePassword123!@postgres-test:5432/testdb
```

## 🛠️ Common Commands

```bash
# View all running containers
docker-compose ps

# View logs from specific service
docker-compose logs api
docker-compose logs postgres-test
docker-compose logs redis

# Stop all services
docker-compose down

# Stop and remove volumes (WARNING: deletes data)
docker-compose down -v

# Restart a service
docker-compose restart api

# Rebuild a service
docker-compose build api

# Execute command in container
docker-compose exec api npm install
docker-compose exec postgres-test psql -U testuser -d testdb

# View resource usage
docker stats
```

## 🐛 Troubleshooting

### PostgreSQL Won't Start
```bash
# Check logs
docker-compose logs postgres-test

# Verify port 5433 is not in use
lsof -i :5433  # macOS/Linux
netstat -ano | findstr :5433  # Windows

# Kill process using port
kill -9 <PID>  # macOS/Linux
```

### API Can't Connect to Database
```bash
# Ensure database is healthy
docker-compose logs postgres-test | grep "ready to accept"

# Test connection from API container
docker-compose exec api node -e "
  const { Pool } = require('pg');
  const pool = new Pool({
    user: 'testuser',
    password: 'MySecurePassword123!',
    host: 'postgres-test',
    port: 5432,
    database: 'testdb'
  });
  pool.query('SELECT NOW()', (err, res) => {
    console.log(err || res.rows);
    pool.end();
  });
"
```

### Redis Connection Issues
```bash
# Test Redis connection
docker-compose exec redis redis-cli ping

# Should return: PONG
```

### Supabase Not Working
```bash
# Verify Supabase is running
docker-compose logs supabase

# Check if keys are properly set
docker-compose exec api env | grep SUPABASE
```

## 📦 Docker Network

All services communicate via the `saas-network` bridge network:
- **postgres-test:5432** - PostgreSQL internal address
- **supabase:5432** - Supabase internal address
- **api:3000** - API internal address
- **redis:6379** - Redis internal address

## 🔄 Data Persistence

- **PostgreSQL data** → `postgres_data` volume
- **Supabase data** → `supabase_data` volume
- **Redis data** → `redis_data` volume

Data persists even after `docker-compose down` (unless you use `-v` flag).

## 🚨 Important Notes

1. **Never commit `.env` to git** - Add to `.gitignore`:
   ```
   .env
   .env.local
   node_modules/
   ```

2. **Supabase Keys** - Replace example keys with your real Supabase project keys

3. **Security** - Change default passwords in production:
   ```env
   DB_PASSWORD=GenerateSecurePassword123!
   PGADMIN_PASSWORD=SecureAdminPassword!
   ```

4. **Database Initialization** - SQL scripts in `database/init-scripts/*.sql` run automatically on first startup

## ✅ Verification Checklist

After starting services, verify:
- [ ] All containers running: `docker-compose ps`
- [ ] API health: `curl http://localhost:3000/health`
- [ ] Database connection: `curl http://localhost:3000/api/db/test`
- [ ] PgAdmin accessible: http://localhost:5050
- [ ] Can query database: `docker-compose exec postgres-test psql -U testuser -d testdb -c "SELECT 1"`

## 📚 Additional Resources

- Docker Compose Documentation: https://docs.docker.com/compose/
- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Supabase Documentation: https://supabase.com/docs
- Express.js Documentation: https://expressjs.com/

---

**Need Help?** Check logs with `docker-compose logs -f [service-name]`
