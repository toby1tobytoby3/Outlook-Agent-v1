# Outlook-Agent-v1

## Milestone 1 (PR1): Project scaffold + health + config + DB

This milestone provides a deployable TypeScript + Express service skeleton for Cloud Run with:
- `/health` endpoint
- environment variable validation
- PostgreSQL connection wiring
- SQL migration runner
- structured JSON logging

### Prerequisites
- Node.js 20+
- PostgreSQL 14+

### Environment variables
Create a local `.env` (or export variables in shell):

- `PORT` (example: `8080`)
- `BASE_URL` (example: `http://localhost:8080`)
- `DB_URL` (example: `postgres://postgres:postgres@localhost:5432/outlook_agent`)

### Install dependencies
```bash
npm install
```

### Run migrations
```bash
PORT=8080 BASE_URL=http://localhost:8080 DB_URL=postgres://postgres:postgres@localhost:5432/outlook_agent npm run migrate
```

### Start locally (dev)
```bash
PORT=8080 BASE_URL=http://localhost:8080 DB_URL=postgres://postgres:postgres@localhost:5432/outlook_agent npm run dev
```

### Health check
```bash
curl http://localhost:8080/health
```
Expected response:
```json
{ "status": "ok" }
```

### Test
```bash
npm test
```
