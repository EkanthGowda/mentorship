# Architecture

```mermaid
flowchart LR
  U[User Browser] --> F[Next.js Frontend]
  F -->|REST + JWT| B[Spring Boot API]
  F -->|STOMP /ws| WS[WebSocket Broker]
  B --> DB[(H2 / PostgreSQL)]
  B --> WS
  WS --> F
  B --> S[Swagger UI]
```

## Layers

- Presentation: Next.js app, session dashboard, code editor, chat, and realtime controls
- API: Spring Boot REST controllers and WebSocket message handlers
- Service: authentication, sessions, messages, and code snapshots
- Persistence: JPA entities backed by H2 locally and PostgreSQL in production

## Realtime flow

- Editor updates publish to `/app/code`
- Chat messages publish to `/app/chat`
- WebRTC signaling publishes to `/app/signal`
- Subscribers listen on `/topic/session/{id}/...`
