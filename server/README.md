# Backend – Fullstack Playground

A minimal Express backend used for the Fullstack Playground project. This README explains how to run the server, the main folders, environment variables, and the core API endpoints.

---

## Tech Stack
- **Node.js**
- **Express**
- **dotenv**
- **cors**
- **nodemon** (dev)

---

## Prerequisites
- Node.js 16+ (LTS recommended)
- npm (bundled with Node)

---

## Getting Started
1. Install dependencies
```bash
npm install
```

2. Create environment file
```bash
cp .env.example .env
# then edit .env to set PORT, DATABASE_URL, JWT_SECRET, etc.
```

3. Run in development
```bash
npm run dev
# or: npm start
```

---

## Project Structure
```
src/
├── routes/         # API endpoints
├── controllers/    # Business logic
├── models/         # Database models
├── middleware/     # Auth & error handling
├── config/         # App & DB configuration
└── app.js          # Express app setup
```

---

## Environment Variables (example)
```
PORT=4000
DATABASE_URL=postgres://user:pass@localhost:5432/dbname
JWT_SECRET=your_jwt_secret
```

> Add a `.env.example` file to this repo (if not present) with the keys above.

---

## API Endpoints
Base URL: `http://localhost:<PORT>/api`

### POST /api/auth/login
**Description:** Authenticate a user and return a token.

Request (curl):
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

Request body:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Success response (200):
```json
{
  "token": "<jwt_token_here>",
  "user": { "id": "123", "email": "user@example.com" }
}
```

Error response (401):
```json
{ "error": "Invalid credentials" }
```

---

## Middleware

### Auth middleware
**Location:** `src/middleware/auth.middleware.js`

**Purpose:**
- Protect private routes
- Validate JWT tokens (when implemented)

### Error middleware
**Location:** `src/middleware/error.middleware.js`

**Purpose:**
- Centralized error handling
- Prevent server crashes and return consistent error responses

---

## Contributing
- Fork the repo, create a feature branch, open a pull request.
- Add tests where applicable.

---
