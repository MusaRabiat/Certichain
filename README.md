CertiChain
===========

Executive Summary
-----------------
CertiChain is a blockchain‑anchored certificate management platform for global trade (initial focus: food & agriculture). It enables stakeholders (producers, certifiers, importers, authorities) to issue, store, verify, and audit critical trade certificates (e.g., phytosanitary, certificate of origin) with tamper‑evident integrity via the Stacks blockchain (Bitcoin‑secured Layer‑2). Large documents are stored off‑chain (IPFS/S3) while immutable metadata and content hashes are anchored on‑chain through Clarity smart contracts. The system provides OCR‑assisted ingestion, role‑based access control, alerting (expiry/compliance), integration endpoints for ERP/customs, and modular extensibility for new certificate types.

Scope of This Repository
------------------------
This repository hosts the monorepo project foundation (no production logic yet) including service scaffolds, smart contract placeholders, infrastructure configuration templates, and documentation. The original Product Requirements Document (PRD) is intentionally excluded from version control to avoid leaking planning materials; architectural decisions here are traceable back to that PRD.

Technology Stack (Initial Targets)
----------------------------------
Frontend Web Portal: React 18 + TypeScript
API Gateway: Node.js 20 + TypeScript (REST; future GraphQL option)
Backend Microservices: Node.js 20 + TypeScript (modular services)
Smart Contracts: Clarity (Stacks blockchain)
Off‑chain Storage: IPFS (primary), AWS S3 or MinIO (redundant backup)
OCR / Extraction: Tesseract (baseline), AWS Textract (extensible provider interface)
Authentication & Authorization: OAuth2 + JWT (pluggable IdP), RBAC/roles
Message / Scheduling (future): Redis / BullMQ or a queue (placeholder not yet added)
Containerization & Orchestration: Docker, Kubernetes (EKS/GKE potential)
CI/CD: GitHub Actions (build, lint, test, smart contract deploy, vulnerability scans)
Monitoring & Observability: Prometheus, Grafana, structured logs (JSON), OpenTelemetry (future)
Testing: Jest (unit), supertest (integration), contract tests, Clarinet (Clarity), k6 (performance later)

Repository Structure (High-Level Preview)
----------------------------------------
services/               Microservice directories (API gateway, auth, certificate, OCR, storage, alerting, integrations, governance)
packages/               Shared internal packages (types, utilities, config)
contracts/clarity/      Clarity smart contract placeholders + tests (Clarinet)
infrastructure/         Docker Compose, Kubernetes manifests, CI/CD workflows, Helm charts
config/                 Global environment examples & config templates
docs/                   Architecture overviews, ADRs, testing strategy (PRD excluded)
scripts/ (future)       Utility scripts (migrations, maintenance)

Getting Started (Local Scaffolding)
-----------------------------------
1. Prerequisites
   - Node.js 20+
   - Yarn or npm (team will standardize later; Yarn v4 recommended) / PNPM optional
   - Docker Desktop
   - Git 2.40+
   - (For contracts) Clarinet installed (https://github.com/hirosystems/clarinet)

2. Clone (after remote is set up)
   git clone <your-remote-url> certichain
   cd certichain

3. Install workspace dependencies (placeholder; packages are empty now)
   (Using npm) npm install --workspaces

4. Environment setup
   - Copy config/.env.example to .env (do NOT commit .env)
   - Copy each service's .env.example to its .env when implementing logic

5. Run local composition (future)
   - docker compose -f infrastructure/docker-compose.yaml up --build

6. Contract development (future)
   - cd contracts/clarity
   - clarinet test

No operational code exists yet—this scaffold is a foundation for incremental implementation.

Testing Strategy (Planned)
--------------------------
Layered approach:
1. Unit Tests: Service logic (Jest) and utility packages.
2. Integration Tests: API endpoints (supertest) and service cross‑communication (later with test containers).
3. Contract Tests: Ensure off‑chain services conform to on‑chain expectations (Clarity + TypeScript tests interacting with a local Stacks devnet).
4. Security / Policy Tests: Linting for dependency vulnerabilities, secret scanning.
5. Performance / Load (Future): k6 scenarios (verification throughput, batch anchoring).

Contributing (Initial Guidance)
------------------------------
Contribution guidelines will be formalized once core implementation begins. Early principles:
* Follow conventional commits.
* Keep pull requests small and focused.
* Link architectural changes to ADRs.
* Never commit secrets or certificate data.

Security Policy
---------------
See SECURITY.md (to be added) for vulnerability reporting process.

License
-------
Licensed under the MIT License (see LICENSE file).

Status
------
Foundation scaffold phase. No production logic yet.

PRD Reference
-------------
Internal PRD is stored outside version control (docs/CertiChain_PRD.md ignored). Architectural mapping will be tracked in docs/architecture and ADRs.
