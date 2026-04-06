# ER Diagram

```mermaid
erDiagram
  USERS ||--o{ SESSIONS : mentors
  USERS ||--o{ SESSIONS : students
  SESSIONS ||--o{ MESSAGES : contains
  SESSIONS ||--o{ CODE_SNAPSHOTS : stores
  USERS ||--o{ MESSAGES : sends
  USERS ||--o{ CODE_SNAPSHOTS : authors

  USERS {
    uuid id PK
    string email
    string password_hash
    string display_name
    string role
    timestamp created_at
  }

  SESSIONS {
    uuid id PK
    uuid mentor_id FK
    uuid student_id FK
    string join_code
    string status
    timestamp created_at
    timestamp started_at
    timestamp ended_at
  }

  MESSAGES {
    uuid id PK
    uuid session_id FK
    uuid sender_id FK
    string message
    timestamp created_at
  }

  CODE_SNAPSHOTS {
    uuid id PK
    uuid session_id FK
    uuid author_id FK
    text code
    timestamp created_at
  }
```

## Tables

- `users`: registered platform accounts with mentor or student roles
- `sessions`: private 1-on-1 mentorship rooms
- `messages`: persistent session chat history
- `code_snapshots`: saved editor states for review and rollback
