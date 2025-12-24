```md
# Fullstack Playground

A growing fullstack practice project built with **React (Vite)** and **Node.js (Express)**.

---

## What’s missing / Can be improved

- Tests (unit, integration, E2E)
- CI / GitHub Actions
- Production-ready configuration (Docker, PM2)
- Persistent database + migrations (MongoDB / PostgreSQL)
- Authentication (JWT refresh tokens, password reset)
- Input validation, logging and monitoring
- Robust error handling and rate limiting

---

## Tech Stack

- Frontend: **React**, **Vite**, **Axios**
- Backend: **Node.js**, **Express**
- Middleware / tooling: **cors**, **dotenv**, **nodemon**, **ESLint**
- Optional / future: **JWT**, **MongoDB** / **PostgreSQL**, **Docker**, **Jest**

---

## Getting started

### Prerequisites

- Node.js v18+ and npm (or pnpm)

### Install dependencies

Server

```bash
cd server
npm install
```

Client

```bash
cd client
npm install
```

### Run dev servers

Server

```bash
cd server
# copy .env.example to .env and edit values
cp .env.example .env
npm run dev
```

By default the server listens on: `http://localhost:4000` (PORT from `server/.env`)

Client

```bash
cd client
# copy .env.example to .env and edit values
cp .env.example .env
npm run dev
```

The client runs on Vite default: `http://localhost:5173` (or as shown in the terminal)

---

## Environment variables (.env examples)

server/.env (example)

```
PORT=4000
JWT_SECRET=your_jwt_secret_here
MONGO_URI=mongodb://localhost:27017/fullstack_playground
```

client/.env (example)

```
VITE_API_URL=http://localhost:4000/api
```

> Tip: Keep secrets out of source control. Use `.env.local` or your deployment provider's secret manager for production.

---

## API overview

This project includes a small placeholder API. Add routes and controllers in `server/src/`.

Main endpoints (current):

- POST /api/auth/login — Authenticate a user (placeholder)
  - Request body: `{ email, password }`
  - Response: currently returns `{ message: "Login endpoint" }`
- GET /api/test/protected — Protected route (uses `protect` middleware)
  - Response: `{ message: "Protected route accessed" }` (requires auth middleware behavior to be implemented)

Planned endpoints:

- POST /api/auth/register
- POST /api/auth/refresh
- GET /api/users, GET /api/users/:id, POST /api/users

---

## Project structure & folder explanations

Top-level:

```
fullstack-playground/
├── client/   # React app (Vite)
├── server/   # Express API
├── package.json  # root deps (e.g., shared dev tools)
```

client/
- `src/` — React app source
  - `api/axios.js` — Axios instance and API helpers
  - `services/` — frontend services (auth, api wrappers)
  - `assets/`, components, pages
- `index.html`, `vite.config.js` — Vite setup

server/
- `index.js` — loads `.env` and starts the Express app
- `src/app.js` — app configuration, middleware, route registration
- `src/routes/` — route definitions (auth.routes.js, test.routes.js)
- `src/controllers/` — business logic (add controllers here)
- `src/middleware/` — auth, error handling, etc.
- `src/models/` — data models (when a DB is added)

---

## Scripts (quick reference)

Server
- `npm run dev` — run server with `nodemon`
- `npm start` — run server with `node`

Client
- `npm run dev` — start Vite dev server
- `npm run build` — build production assets
- `npm run preview` — preview build

---

## Next steps / Roadmap

- Add JWT-based authentication + refresh tokens
- Integrate a database (MongoDB / PostgreSQL) and migrations
- Implement full auth flows (register, login, password reset)
- Add validation, central logging, and better error handling
- Write unit/integration tests + CI pipeline
- Add Dockerfile(s) and a production deployment guide

---

## Contributing

Contributions are welcome — open an issue or a pull request for features, fixes, or docs improvements.

---