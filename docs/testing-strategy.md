# Testing Strategy (Planned)

| Layer | Tooling | Purpose |
|-------|---------|---------|
| Unit | Jest | Validate service logic and utilities |
| Integration | supertest + local dependencies | Verify API correctness |
| Contract (Smart) | Clarinet | Validate Clarity contract invariants |
| Contract (Service) | Pact / custom | Ensure off-chain services honor contract expectations |
| Performance | k6 (future) | Throughput & latency (verification, anchoring) |
| Security | Dependency audit, secret scan | Supply chain and leakage prevention |

## Guiding Principles
- Fast feedback in CI (unit + lint) under 5 minutes.
- Deterministic, idempotent tests.
- Isolated service tests; cross-service tests only where valuable.

## Roadmap
1. Introduce Jest config templates.
2. Add Clarinet tests for registry contract.
3. Add integration tests once API endpoints exist.
