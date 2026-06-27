# Ticketing System Starter

## Tech
- Backend: FastAPI, SQLAlchemy (async), MySQL, JWT, Alembic
- Frontend: Next.js (App Router, TS), TailwindCSS, React Query, Axios

## Setup
1. Clone repo and copy env files
   - cp backend/.env.example backend/.env
   - cp frontend/.env.example frontend/.env
2. Start MySQL and create database `ticketing_db` (or update `DATABASE_URL`).
3. Backend
   - cd backend
   - python -m venv .venv && .venv/Scripts/activate (Windows) or source .venv/bin/activate
   - pip install -r requirements.txt
   - Run migrations: lembic upgrade head
   - (Optional) seed sample data: python -m app.services.seed
   - Start API: uvicorn app.main:app --reload
4. Frontend
   - cd frontend
   - 
pm install
   - 
pm run dev (opens http://localhost:3000)

## Default roles
Seed script creates: admin/admin123, agent/agent123, user/user123.

## API highlights
- Auth: POST /auth/register, /auth/login
- Tickets: POST /tickets, GET /tickets, GET /tickets/{id}, PATCH /tickets/{id}
- Comments: POST /tickets/{id}/comments, GET /tickets/{id}/comments
- Assign: PATCH /tickets/{id}/assign (admin only)
- Admin: GET /admin/stats, POST /admin/users, PATCH /admin/users/{id}

## Testing locally
- Ensure backend runs on 8000 and frontend NEXT_PUBLIC_API_URL matches.
- Use Authorization: Bearer <token> returned from login.

## Project structure
- backend/app/... core, models, schemas, routers, services
- backend/migrations/ Alembic migrations
- frontend/app/... Next.js routes (login, register, dashboard, tickets, admin)
- frontend/services Axios helpers


## Docker
- Build and run all services: docker-compose up --build
- Backend available at http://localhost:8000, frontend at http://localhost:3000, Postgres at localhost:5432.

