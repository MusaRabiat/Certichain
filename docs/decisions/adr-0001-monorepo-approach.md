# ADR-0001: Monorepo Approach

## Context
The PRD defines multiple cooperating microservices (OCR, certificate registry, storage, alerts, integrations, governance) plus smart contracts and a web portal. Early-stage development benefits from tighter coordination, shared types, and consistent tooling.

## Decision
Adopt a single monorepo to host all service scaffolds, shared packages, infrastructure configs, and contracts.

## Rationale
- Shared TypeScript interfaces reduce drift.
- Unified CI/CD pipelines.
- Simplified dependency management during rapid iteration.
- Easier cross-service refactors before boundaries stabilize.

## Consequences
- Larger repository footprint as services grow.
- Requires tooling (workspaces) to keep install times manageable.
- May later evaluate splitting high-churn services into separate repos (document via future ADR).

## Status
Accepted.
