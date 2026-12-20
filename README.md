# WarehouseIQ — Intelligent Warehouse Operations

WarehouseIQ coordinates warehouse receiving, put-away, picking, packing, barcode scans, and cycle counts across bin locations.

## Quick Start
```bash
cp .env.example .env
docker compose up -d
cd backend && npm install && npx prisma db push && npm run start:dev
cd ../frontend && npm install && npm start
```
