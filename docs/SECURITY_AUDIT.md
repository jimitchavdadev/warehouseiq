# Security Audit — All-Stack Logistics Portfolio

## 1. Verified Security Controls
- **SupplyOS (`L01`)**:
  - `bcryptjs` password hashing (cost 10) for user accounts.
  - JWT Bearer authentication (`JwtAuthGuard`) across all operational endpoints (`/orders`, `/inventory`, `/shipments`, `/suppliers`, `/alerts`, `/scenarios`, `/dashboard`, `/telemetry`).
  - Role-based access control (`RolesGuard` + `@Roles`) verified via live integration test (`VIEWER` receives `403 Forbidden` on `PATCH /suppliers/:id/status`).
  - `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` blocks unexpected fields and invalid types.
  - `helmet()` security headers and `@nestjs/throttler` rate limiting (180 req/60s).
  - `resolveJwtSecret` enforces strong `JWT_SECRET` in production; `CORS_ORIGIN` restricts allowed origins instead of `origin: true`.
- **Parameterized Queries**: All 6 projects use Prisma ORM, SQLAlchemy ORM, Spring Data JPA, or `pgx` parameterized `$1..$6` queries (no raw string SQL interpolation).

## 2. Unresolved Security Risks & Limitations
- **L02–L06 Lack Authentication/Authorization**: `routemind`, `warehouseiq`, `returnloop`, `disastersupply`, and `coldchain-network` expose unauthenticated REST APIs intended for local/internal demo use; they are **not** hardened for multi-tenant internet exposure without adding auth middleware/gateway.
- **SupplyOS Local Dev Secrets**: `.env` files in the workspace contain local dev credentials (`supplyos_dev_secret`, etc.) and must be replaced with secret-manager values before any non-local deployment.
- **ColdChain Network CORS**: `Access-Control-Allow-Origin: *` remains configured for local dev convenience and should be restricted in production.
