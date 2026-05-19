# Notes App

A full-stack SPA for creating, editing, archiving, and categorizing notes.

## Runtimes & Tools

| Tool | Version |
|------|---------|
| Node.js | 24.15.0 |
| npm | 11.12.1 |
| Angular CLI | 21.2.11 |
| NestJS | 11.0.21 |
| TypeScript | 5.9.3 |
| Docker | 29.4.3 |

## Tech Stack

**Frontend**
- Angular 21
- RxJS 7.8.2

**Backend**
- NestJS
- Prisma ORM
- PostgreSQL (via Docker)

## Running the App

Make sure Docker is running, then from the root directory:

```bash
chmod +x start.sh
./start.sh
```

This will:
1. Start the PostgreSQL database via Docker
2. Install backend dependencies
3. Run Prisma migrations
4. Seed the database with a default user
5. Start the backend server
6. Install frontend dependencies
7. Start the frontend dev server

| Service | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| Backend | http://localhost:3000 |
| API Docs (Swagger) | http://localhost:3000/api |

## Default Credentials

| Field | Value |
|-------|-------|
| Email | admin@test.com |
| Password | 12345678 |

## Project Structure

```
.
├── backend/        # NestJS REST API
├── frontend/       # Angular SPA
├── start.sh        # Startup script
└── README.md
```

## API

The backend exposes a REST API documented via Swagger at `http://localhost:3000/api`.

Authentication is handled via JWT — include the token as a Bearer token in the `Authorization` header.
