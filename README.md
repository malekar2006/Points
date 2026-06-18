# Points

Points is a full-stack mall membership and loyalty platform designed for customer management, subscriptions, rewards, analytics, and admin operations.

## Tech Stack
- Frontend: Next.js + React + TypeScript + Tailwind CSS
- Backend: NestJS + TypeScript
- Database: Prisma + PostgreSQL
- Cache/Queue: Redis
- Dev tooling: Docker Compose, npm workspaces

## Project Structure
- `frontend/` — admin dashboard and customer-facing UI
- `backend/` — REST API and business logic
- `database/` — Prisma schema and migrations
- `docs/` — architecture, roadmap, API, and product documentation
- `infra/` — deployment and infrastructure artifacts

## Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create environment files if needed:
   ```bash
   npm run setup
   ```
3. Start the database services:
   ```bash
   docker compose up -d
   ```
4. Start both apps:
   ```bash
   npm run dev
   ```
5. Frontend will be available at:
   - http://localhost:3000
6. Backend API will be available at:
   - http://localhost:3001

## Build Verification
```bash
npm run build --workspace frontend
npm run build --workspace backend
```

## Cross-Platform Notes
- The project uses Node.js scripts instead of shell-only commands for setup.
- Environment files are created automatically when needed.
- The app configuration is designed to work on Windows, macOS, and Linux as long as Docker and Node.js are installed.

## Notes
- The frontend and backend are scaffolded and build successfully.
- Database and auth layers can be connected next for production readiness.
