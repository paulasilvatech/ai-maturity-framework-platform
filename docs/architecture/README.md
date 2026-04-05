# Architecture Documentation

> Complete technical documentation for the AI Maturity Assessment Platform (Sub-Project 1: Client Platform Core).

## Documents

| Document | Description | Audience |
|----------|-------------|----------|
| [System Design](system-design.md) | Architecture overview, component design, domain model, security, deployment, risks | Engineers, Tech Leads |
| [System Architecture Diagrams](system-architecture.md) | 8 Mermaid diagrams: topology, lifecycle, scoring, ER, RBAC, deployment, pages, Gantt | All technical stakeholders |
| [API Reference](api-reference.md) | Complete GraphQL API surface — current + planned (21 queries, 20 mutations) | Frontend + Backend developers |
| [Database Schema](database-schema.md) | All 27 tables with SQL, ER diagram, migration strategy | Backend developers, DBAs |

## Authoritative Spec

The **SDD** (Software Design Document) is the authoritative specification:

- **File:** `AI_Maturity_Platform_Complete_SDD_v2.0.0_2026-04-03.md` (root directory)
- **Version:** 2.2.0
- **Contents:** 20 Functional Requirements, 15 Non-Functional Requirements, normalized schema, implementation phasing (26 weeks), validation findings

## Architecture Approach

**Pragmatic Balanced** — extends the existing Rust/Next.js codebase without over-engineering:

- Rust (Actix Web 4) = sole public GraphQL API gateway
- Python (FastAPI) = internal REST services for report generation
- PostgreSQL 16 = 27 normalized tables (migrated from 2-table JSONB)
- Next.js 15 = React 19 + Tailwind CSS 4 + MSAL auth
- Azure Blob Storage / Azurite = evidence files + generated reports

## Implementation Phases

| Phase | Weeks | Focus |
|-------|-------|-------|
| 1. Foundation | 1–4 | Schema normalization, lifecycle, audit, auth, CI/CD |
| 2. Core Assessment | 5–7 | Engagements, half-points, targets, PE score, gaps |
| 3. Multi-Area | 8–9 | Consolidated view, cross-area heatmap |
| 4. Dashboards | 10–12 | Facilitator + client dashboards, search |
| 5. Reports & ODM | 13–16 | Python service, business cases, C-Suite metrics |
| 6. AI Features | 17–20 | AI agents, Golden Path, guardrails |
| 7. Advanced | 21–23 | Benchmarks, velocity, Board reports |
| 8. Polish | 24–26 | Comparison, notifications, export, a11y |
