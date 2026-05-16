# Backend Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY backend/package*.json ./
COPY backend/.env.example .env.local

# Install dependencies
RUN npm install

# Copy backend code
COPY backend/ .

# Build Next.js
RUN npm run build

# Expose port
EXPOSE 3001

# Start server
CMD ["npm", "start"]
