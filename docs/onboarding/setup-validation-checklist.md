# Setup Validation Checklist

Use this checklist to confirm a new developer environment is correctly prepared.

## Workstation Prerequisites
- [ ] Node.js 20+ installed (node -v)
- [ ] Docker Desktop running
- [ ] Git installed (git --version)
- [ ] Clarinet installed (clarinet --version) for contract work
- [ ] Package manager (npm or yarn) available

## Repository Clone
- [ ] Repository cloned from authorized remote
- [ ] Default branch checked out

## Git Hygiene
- [ ] User name/email configured (git config user.name)
- [ ] Commit signing (optional) configured if policy requires

## Environment Configuration
- [ ] Created root .env from config/.env.example (not committed)
- [ ] No secrets committed (git grep -I -n 'SECRET=' returns none)

## Install & Bootstrap
- [ ] Workspace dependency bootstrap command run (e.g., npm install --workspaces) – currently minimal
- [ ] No install errors

## Lint & Test (Future)
- [ ] Lint passes (placeholder; tooling to be added)
- [ ] Unit tests pass (none yet)

## Docker / Local Orchestration
- [ ] docker compose -f infrastructure/docker-compose.yaml up runs placeholder container

## Security & Compliance
- [ ] SECURITY.md reviewed
- [ ] .gitignore confirms exclusion of PRD & secrets

## Documentation Familiarity
- [ ] Read README.md
- [ ] Read architecture overview
- [ ] Reviewed ADR-0001

## Optional (Future Enhancements)
- [ ] Pre-commit hooks installed (when introduced)
- [ ] VS Code recommended extensions installed (when defined)

When all mandatory items are checked, the environment is considered ready for development.
