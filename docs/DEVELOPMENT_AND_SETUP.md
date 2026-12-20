# Development and Setup — WarehouseIQ: Intelligent Warehouse Operations (L03)

**Verification Status:** `IMPLEMENTED AND VERIFIED`

## 1. Environment Variables (`.env.example`)
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`
- `DATABASE_URL`
- `REDIS_HOST`
- `REDIS_PORT`
- `REDIS_URL`
- `BACKEND_PORT`
- `FRONTEND_PORT`

## 2. Setup Instructions (from `README.md`)
# WarehouseIQ — Intelligent Warehouse Operations

WarehouseIQ coordinates warehouse receiving, put-away, picking, packing, barcode scans, and cycle counts across bin locations.

## Quick Start
```bash
cp .env.example .env
docker compose up -d
cd backend && npm install && npx prisma db push && npm run start:dev
cd ../frontend && npm install && npm start
```

