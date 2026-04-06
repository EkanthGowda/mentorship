# 1-on-1 Mentor-Student Platform

A full-stack collaboration workspace for one mentor and one student. The project combines a Spring Boot backend with JWT auth, session management, persistent chat, and STOMP-based realtime updates, plus a Next.js frontend with a live editor and session dashboard.

## Stack

- Backend: Spring Boot, Spring Security, Spring Data JPA, WebSocket/STOMP, JWT
- Frontend: Next.js, React, TypeScript, Tailwind CSS, Monaco Editor
- Database: H2 for local development, PostgreSQL for production
- API docs: Swagger UI via Springdoc OpenAPI

## Deliverables

- [Architecture diagram](docs/architecture.md)
- [ER diagram](docs/erd.md)
- Live backend API docs at `/swagger-ui.html`

## What Works

- Register and sign in as mentor or student
- Create and join private mentorship sessions
- Persist chat messages in the database
- Broadcast code and chat updates over WebSocket topics
- Send WebRTC signaling events through the same realtime channel
- Save editor snapshots for later review

## Backend

Run the API from `backend/`:

```bash
mvn spring-boot:run
```

Default test users are seeded on startup:

- `mentor@example.com` / `Password123!`
- `student@example.com` / `Password123!`

Important endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/sessions/create`
- `POST /api/sessions/join`
- `POST /api/sessions/{id}/end`
- `GET /api/sessions/{id}`
- `GET /api/sessions`
- `GET /api/sessions/{id}/messages`
- `GET /api/sessions/{id}/snapshots`
- `POST /api/sessions/{id}/snapshots`
- WebSocket endpoint: `/ws`

## Frontend

Run the UI from `frontend/`:

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL` if the backend is not running on `http://localhost:8080`.

## Production Notes

- Use PostgreSQL in production by setting `spring.datasource.*` environment variables.
- Set `JWT_SECRET` to a strong 32+ character secret.
- Deploy the frontend to Vercel and the backend to Render, Railway, or Docker.
