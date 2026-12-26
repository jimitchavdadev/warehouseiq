# WarehouseIQ — Intelligent Warehouse Operations

WarehouseIQ coordinates bin stock levels, barcode scan adjustments, and floor task queues (`RECEIVING`, `PUT_AWAY`, `PICKING`, `PACKING`, `CYCLE_COUNT`) using **NestJS 11**, **Prisma 6**, **PostgreSQL 16**, **Redis 7**, and **Angular 19**.

## Screenshots

| Operations Console (`1280x800`) | Mobile Layout (`390x844`) |
|---|---|
| ![WarehouseIQ Dashboard](docs/assets/screenshots/dashboard.png) | ![WarehouseIQ Mobile](docs/assets/screenshots/mobile-dashboard.png) |

## API & Data Model

- **Prisma Models:** `BinLocation`, `BinStock`, `WarehouseTask`
- **Endpoints (`/api/v1`):**
  - `GET /health` — PostgreSQL & Redis connectivity check
  - `GET /bins` — Bin locations with current SKU stock
  - `GET /tasks`, `POST /tasks`, `PATCH /tasks/:id/complete` — Task queue management with `ValidationPipe` DTOs and `404` checks
  - `POST /scan` — Atomic barcode quantity adjustment (floored at `0`)

## Local Setup & Testing

```bash
cp .env.example .env
docker compose up -d

cd backend && npm install && npx prisma db push && npm run build && node dist/main
# Second terminal:
cd frontend && npm install && npm start
```

- **Jest (`2/2` passed):** `cd backend && npx jest --runInBand`
- **Angular Build:** `cd frontend && npm run build`
- **Playwright E2E (`1/1` passed):** `cd frontend && npx playwright test --reporter=list`

## Known Limitations

- No authentication/authorization layer (local demo scope).
- `bullmq` and `@nestjs/websockets`/`socket.io` are listed in `backend/package.json` but background job queues and WebSocket gateways are not implemented.

## License

Copyright 2026 Jimit Chavda. Licensed under the [Apache License, Version 2.0](LICENSE).
