# Remediation Report — All-Stack Logistics Portfolio

## Summary of Code & Test Changes (Branch: `audit/remediation`)

1. **`supplyos` (`L01`)**:
   - Replaced invalid single-line-enum `backend/prisma/schema.prisma` with valid multi-file `backend/prisma/schema/{base,enums,master,operations}.prisma` and configured `package.json#prisma.schema`.
   - Fixed `auth.module.ts` & `jwt.strategy.ts` to resolve `JWT_SECRET` via `ConfigService` (fail-fast in prod); restricted CORS in `main.ts`.
   - Fixed `orders.service.ts` to validate FKs (`404`), prevent transitions out of terminal `RECEIVED`/`CANCELLED` states (`400`), upsert `InventoryPosition`, and auto-resolve `STOCKOUT_RISK` alerts on replenishment.
   - Fixed `inventory.service.ts` (`reserved <= onHand` check, alert deduplication), `suppliers.service.ts` (duplicate code `409`, auto-resolve on `HEALTHY`), `shipments.service.ts` (FK validation), and `scenarios.service.ts` (scoped SKU counting).
   - Fixed `redis.service.ts` `onModuleDestroy()` to disconnect cleanly during Jest teardown.
   - Updated frontend (`page.tsx`, `LoginView.tsx`, `OrdersTab.tsx`, `InventoryTab.tsx`, `ShipmentsTab.tsx`, `SuppliersTab.tsx`, `AlertsTab.tsx`, `ScenariosTab.tsx`) with `try/catch` error/notice banners, RBAC-aware controls, and missing forms/filters.
   - Expanded `api.integration.spec.ts` (8/8 tests passing) and `control-tower.spec.ts` (full E2E passing).
2. **`routemind` (`L02`)**:
   - Populated PostGIS `DeliveryStop.geom` in `seed.py` & `main.py`; wired Redis health & `/routes/plans` cache; added Pydantic bounds & `409` duplicate handling + `DELETE /api/v1/stops/{id}`.
   - Updated `optimizer.py` for per-vehicle depots and OR-Tools `Time` dimension duration.
   - Updated `App.tsx` with error alerts, stop deletion, and recent plan history; added `test_api.py` and `e2e/routemind.spec.ts`.
3. **`warehouseiq` (`L03`)**:
   - Added `ValidationPipe`, `warehouse.dto.ts`, `NotFoundException` checks, Redis health check, and Angular task creation + error/status banners; added `e2e/warehouseiq.spec.ts`.
4. **`returnloop` (`L04`)**:
   - Added request validation (`400`), duplicate `409`, missing case `404`, `DELETE /api/returns/{id}`, `SCRAP` UI button, grade filter, and error banner; expanded `ReturnLoopApplicationTests.java` and `e2e/returnloop.spec.ts`.
5. **`disastersupply` (`L05`)**:
   - Added `with_for_update()` stock locking, double-delivery `400` check, Redis health, strict CORS, Depot Stock UI, and error banner; expanded `test_disastersupply.py` and `e2e/disastersupply.spec.ts`.
6. **`coldchain-network` (`L06`)**:
   - Added handover input & temperature validation (`400`), SHA-256 fallback signature, shipment filter, error banner, and `custody_test.go` HTTP validation tests; expanded `e2e/coldchain_net.spec.ts`.
