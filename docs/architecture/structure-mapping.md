# Structure Mapping to PRD Requirements

| PRD Requirement | Repository Element | Rationale |
|-----------------|--------------------|-----------|
| User portal & roles | services/api-gateway, services/auth-service | Separation of auth concerns and request routing. |
| Document handling & OCR | services/ocr-service, services/storage-service | Distinct pipelines for extraction vs storage for scalability. |
| Blockchain anchoring (Stacks/Clarity) | contracts/clarity | Dedicated directory for smart contracts and tests. |
| Verification & querying | services/api-gateway, services/certificate-service | Gateway aggregates, certificate service provides metadata. |
| Alerts & compliance | services/alert-service | Encapsulates scheduling and notification logic. |
| ERP/customs integrations | services/integration-service | Decouples external connectors from core logic. |
| Governance & extensibility | services/governance-service | Manages onboarding and approval workflows. |
| Modular certificate types | packages/shared-types | Central schemas enabling service interoperability. |
| Auditability & logging | (future) packages/utils (logging) | Shared logging utilities reduce inconsistency. |
| Redundant storage (IPFS + S3) | services/storage-service | Unified abstraction to switch/drop backends. |
| Microservice architecture | services/* + packages/* | Clear boundaries + shared libraries. |
| CI/CD & deployments | infrastructure/github-actions, infrastructure/k8s, infrastructure/helm | Supports automated pipelines and k8s manifests. |
| Local dev environment | infrastructure/docker-compose.yaml | Rapid local orchestration. |
| Environment configuration | config/.env.example, packages/config | Centralized env schema management. |
| Security & RBAC | SECURITY.md, services/auth-service | Policy + enforcement service. |
| Testing strategy | docs/testing-strategy.md | Documented multi-layer test approach. |
| Architectural decisions traceability | docs/decisions/* (ADR) | Record reasoning behind major choices. |
| Scalability & orchestration | infrastructure/k8s | Prepares for horizontal scaling. |
| Monitoring & observability (planned) | (future) packages/utils, infrastructure/* | Placeholder for metrics/tracing integration. |
| Performance optimization (batch anchoring) | (future) certificate-service design | To be specified in implementation ADR. |

## Notes
Non-functional requirements are addressed through planned placeholders and documentation to guide upcoming implementation.
