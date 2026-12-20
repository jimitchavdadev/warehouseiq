# Codebase Guide — WarehouseIQ: Intelligent Warehouse Operations (L03)

**Verification Status:** `IMPLEMENTED AND VERIFIED`

## 1. Directory & File Inventory
Total tracked source/config files (excluding `node_modules`, `.next`, `.git`, build caches): **34**

```text
.env
.env.example
.gitignore
API.md
CHANGELOG.md
DATABASE.md
DECISIONS.md
DEPLOYMENT.md
DEVELOPMENT.md
PROJECT_STATUS.md
README.md
ROADMAP.md
SYSTEM_DESIGN.md
TESTING.md
docker-compose.yml
backend/.env
backend/jest.config.js
backend/package-lock.json
backend/package.json
backend/tsconfig.json
backend/prisma/schema.prisma
backend/src/app.module.ts
backend/src/main.ts
backend/src/warehouse.controller.ts
backend/src/warehouse.service.spec.ts
backend/src/warehouse.service.ts
frontend/angular.json
frontend/package-lock.json
frontend/package.json
frontend/tsconfig.json
frontend/src/index.html
frontend/src/main.ts
frontend/src/styles.css
frontend/src/app/app.component.ts
```

## 2. Entry Points & Key Files
- **Frontend entry/pages:**
- `frontend/src/app/app.component.ts`
- **Test suites:**
- `backend/src/warehouse.service.spec.ts`

## 3. Dependency Management
- **Backend packages:** @nestjs/cli, @nestjs/common, @nestjs/config, @nestjs/core, @nestjs/platform-express, @nestjs/platform-socket.io, @nestjs/testing, @nestjs/websockets, @prisma/client, @types/express, @types/jest, @types/node, bullmq, class-transformer, class-validator, ioredis, jest, prisma, reflect-metadata, rxjs, socket.io, ts-jest, typescript
- **Frontend packages:** @angular-devkit/build-angular, @angular/cli, @angular/common, @angular/compiler, @angular/compiler-cli, @angular/core, @angular/forms, @angular/platform-browser, @angular/platform-browser-dynamic, rxjs, tslib, typescript, zone.js
