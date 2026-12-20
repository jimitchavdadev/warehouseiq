# Technical Decisions — WarehouseIQ: Intelligent Warehouse Operations (L03)

**Verification Status:** `IMPLEMENTED AND VERIFIED`

## Recorded Architectural & Implementation Decisions
# Decisions — WarehouseIQ
1. Used Angular 19 standalone components with Signals for reactive floor updates.
2. Used host-mode Docker networking on ports `5463`/`6463` to avoid `veth` kernel restriction.

- Local Docker networking uses `docker-compose.host.yml` alongside `docker-compose.yml` on hosts where bridge `veth` creation is restricted.
