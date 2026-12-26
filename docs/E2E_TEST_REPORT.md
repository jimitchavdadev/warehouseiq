# End-to-End Test Report — All-Stack Logistics Portfolio

**Execution Date:** 2026-12-22  
**Browser Engine:** Chromium Headless Shell (`chromium_headless_shell-1243`) via Playwright

## Summary of Live Browser E2E Suites

| Project | Spec File | Live Services Verified | Scenarios Tested | Result | Artifacts |
|---|---|---|---|---|---|
| `supplyos` (L01) | `supplyos/frontend/e2e/control-tower.spec.ts` | Postgres 16 (`5461`), Redis 7 (`6461`), Redpanda (`19191`), NestJS (`4111`), Next.js (`3111`) | Invalid login 401, operator login, PO create + reload persistence + dispatch, inventory `reserved > onHand` 400 error, book shipment + milestone, scenario lab with multiplier, tablet (768x1024) & mobile (390x844) nav, logout, register VIEWER + RBAC check | **1/1 PASSED (16.9s)** | `supplyos/test-results/supplyos-{desktop-overview,tablet,mobile}.png` |
| `routemind` (L02) | `routemind/frontend/e2e/routemind.spec.ts` | PostGIS 16 (`5462`), Redis 7 (`6462`), FastAPI (`4112`), Vite preview (`3112`) | Fleet load, add stop, OR-Tools VRPTW optimize, delete stop, desktop & mobile (390x844) | **1/1 PASSED (25.8s)** | `routemind/test-results/routemind-{desktop,mobile}.png` |
| `warehouseiq` (L03) | `warehouseiq/frontend/e2e/warehouseiq.spec.ts` | Postgres 16 (`5463`), Redis 7 (`6463`), NestJS (`4113`), Angular dist (`4213`) | Unknown barcode 404 alert, valid barcode scan delta, queue floor task, complete task, desktop & mobile | **1/1 PASSED (2.9s)** | `warehouseiq/test-results/warehouseiq-{desktop,mobile}.png` |
| `returnloop` (L04) | `returnloop/frontend/e2e/returnloop.spec.ts` | Postgres 16 (`16004`), Spring Boot (`14604`), Nuxt 3 (`13604`) | Authorize RMA, duplicate RMA 409 error alert, reload persistence, Grade A restock disposition, desktop & mobile | **1/1 PASSED (7.4s)** | `returnloop/test-results/returnloop-{desktop,mobile}.png` |
| `disastersupply` (L05) | `disastersupply/frontend/e2e/disastersupply.spec.ts` | Postgres 16 (`16005`), Redis 7 (`16905`), FastAPI (`14605`), Vite preview (`13605`) | Insufficient stock 400 alert, valid dispatch, reload persistence, confirm POD, desktop & mobile | **1/1 PASSED (4.0s)** | `disastersupply/test-results/disastersupply-{desktop,mobile}.png` |
| `coldchain-network` (L06) | `coldchain-network/frontend/e2e/coldchain_net.spec.ts` | TimescaleDB (`16006`), Go API (`14606`), SvelteKit preview (`13606`) | Record excursion handover, reload persistence, shipment code filter, desktop & mobile | **1/1 PASSED (5.4s)** | `coldchain-network/test-results/coldchain-{desktop,mobile}.png` |
