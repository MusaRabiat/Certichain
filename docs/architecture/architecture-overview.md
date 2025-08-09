# Architecture Overview (Scaffold)

This document provides a high-level architectural outline aligned with the PRD. Implementation details will evolve through ADRs.

## Architectural Style
Microservice-oriented monorepo to balance early velocity with future scalability. Shared packages provide types and utilities to reduce duplication.

## Core Components
- API Gateway: Entry point, auth enforcement, request orchestration.
- Auth Service: Token issuance (OAuth2/JWT), RBAC resolution.
- Certificate Service: Lifecycle + on-chain anchoring coordination.
- OCR Service: Ingestion, OCR, classification, metadata extraction.
- Storage Service: Off-chain storage abstraction (IPFS + S3/MinIO fallback).
- Alert Service: Scheduling and notifications (certificate expiry/compliance).
- Integration Service: ERP/customs external APIs.
- Governance Service: Multi-step onboarding and approval workflows.
- Clarity Contracts: Immutable registry and status tracking.

## Data Flow (Simplified)
Upload -> OCR -> Metadata -> Certificate Service -> Hash anchoring via Clarity -> Off-chain file persisted -> Verification queries through API Gateway.

## Non-Functional Considerations
- Security: Principle of least privilege, signed JWTs, audit logs.
- Scalability: Horizontal service scaling under Kubernetes.
- Reliability: Redundant storage + anchoring ensures integrity.
- Observability: Planned metrics/logging/tracing integration.
- Extensibility: New certificate types via config + contracts.

## Deployment Targets
Initial: Docker Compose for local dev, Kubernetes (EKS/GKE) for staging/production.

## Next Steps
- Define ADRs for queue/ messaging, storage selection, contract structure.
- Introduce shared type definitions.
