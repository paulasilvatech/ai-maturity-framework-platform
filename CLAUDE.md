# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI-Native Software Delivery Maturity Assessment framework. Combines a **documentation/template repository** with a **full-stack assessment tracking application** (Rust backend + Next.js frontend). The framework evaluates AI adoption across 3 Pillars, 5 Maturity Levels (L0-L4), 28 Capabilities, and 7 Strategic Motions (S1-S7).

## Build & Run Commands

### Full Stack (Docker Compose)
```bash
docker compose up -d          # Start all services (PostgreSQL, backend, frontend)
docker compose down            # Stop all services
```

### Backend (Rust) — `app/src/backend-rust/`
```bash
cargo run                      # Start backend (port 3001)
cargo build                    # Build without running
cargo test                     # Run tests
cargo clippy                   # Lint
```
Requires: `.env` file (copy from `.env.example`), PostgreSQL running on port 5432.

### Frontend (Next.js) — `app/src/frontend/`
```bash
npm install                    # Install dependencies
npm run dev                    # Dev server (port 3000)
npm run build                  # Production build
npm run lint                   # ESLint
npm run typecheck              # TypeScript type checking (tsc --noEmit)
```
Requires: `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:3001`.

### Database
```bash
# Standalone PostgreSQL (from backend-rust dir):
docker compose up -d
# Migrations run automatically on backend startup via sqlx
```
Local credentials: `postgres:postgres@localhost:5432/ai_maturity_db`

### Azure Deployment
```bash
azd auth login && azd up       # Provision and deploy everything
```
Infrastructure defined in `.infra/main.bicep`. Post-provision hooks in `scripts/`.

## Architecture

### Application Stack
- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS 4, MSAL for Azure Entra ID auth
- **Backend**: Rust, Actix Web 4, async-graphql 7, sqlx 0.8 (PostgreSQL)
- **Database**: PostgreSQL 16 with sqlx migrations (`app/src/backend-rust/migrations/`)
- **Auth**: Microsoft Entra ID — JWT tokens validated in `auth.rs`, passed as GraphQL context
- **API**: Single GraphQL endpoint at `/graphql` (GET = playground, POST = queries)

### Backend Modules (`app/src/backend-rust/src/`)
| Module | Purpose |
|--------|---------|
| `main.rs` | Server bootstrap, routes (`/health`, `/graphql`) |
| `auth.rs` | Entra ID JWT validation, user extraction |
| `config.rs` | Environment-based configuration |
| `db.rs` | Connection pool creation, migrations |
| `graphql.rs` | Schema definition, query/mutation resolvers |
| `models.rs` | Shared data structures |
| `framework.rs` | Loads framework data from `scoring-criteria.json` |
| `scoring.rs` | Maturity scoring engine (weighted SUMPRODUCT formula) |

### Frontend Structure (`app/src/frontend/src/`)
- `app/` — Next.js App Router pages (Dashboard, Customers, Assessments, Framework, Landing)
- `components/` — Reusable UI components
- `lib/` — API client (GraphQL), MSAL auth config
- `types/` — TypeScript type definitions

### Data Flow
Frontend (MSAL token) → Rust backend (JWT validation) → GraphQL resolvers → PostgreSQL

## Framework Domain

### Scoring Formula
`SUMPRODUCT(scores, weights) / SUM(weights)` — capabilities weighted 2 (medium) or 3 (high priority), questions weighted 1.0/0.8/0.5/0.3.

### Key Data File
`docs/framework/scoring-criteria.json` — machine-readable scoring criteria. When editing:
- Every capability must have practice-specific level descriptions (not generic maturity labels)
- Level thresholds must be quantitative and measurable
- Each question requires `kpi` (what is measured) and `evidence` (how customer proves it)
- Valid `unit` types: `percentage`, `count`, `boolean`, `scale`

### Known Gaps
`scoring-criteria.json` currently covers only 3/28 capabilities (P1-C1 to P1-C3). See `planning/se-characterization-gaps-remediation-plan.md` for active remediation.

## Content Conventions

- **Markdown**: ATX headers, tables for structured data, relative links, TOC for 4+ sections
- **File naming**: lowercase-with-hyphens for `.md`, existing `_vX.Y` convention for Office docs
- **Languages**: Templates in `en`, `es`, `pt-br` — all three must stay synchronized
- **Versioning**: `vX.Y` format; every `.docx` must have a corresponding `.md`
- **Commit tags**: Reference Pillar (P1/P2/P3), Capability (C1-C10), Strategy (S1-S7) where applicable
- **Characterizations**: Practice-first descriptions (not product-specific), include measurable KPIs, reference DORA/SPACE metrics where applicable
