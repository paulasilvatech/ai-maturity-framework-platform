# AI Maturity Assessment Platform — System Design Document

> **Version:** 1.0.0 | **Date:** 2026-04-03 | **Author:** Paula Silva + Claude  
> **Status:** Review | **Approach:** Pragmatic Balanced  
> **SDD Reference:** `AI_Maturity_Platform_Complete_SDD_v2.0.0_2026-04-03.md` (v2.2.0)

---

## Table of Contents

- [1. Executive Summary](#1-executive-summary)
- [2. System Context](#2-system-context)
- [3. Architecture Overview](#3-architecture-overview)
- [4. Component Design](#4-component-design)
  - [4.1 Rust Backend (API Gateway)](#41-rust-backend-api-gateway)
  - [4.2 Python Report Service](#42-python-report-service)
  - [4.3 Next.js Frontend](#43-nextjs-frontend)
  - [4.4 PostgreSQL Database](#44-postgresql-database)
  - [4.5 Azure Blob Storage / Azurite](#45-azure-blob-storage--azurite)
- [5. Domain Model](#5-domain-model)
  - [5.1 Entity Hierarchy](#51-entity-hierarchy)
  - [5.2 Assessment Lifecycle](#52-assessment-lifecycle)
  - [5.3 Scoring Engine](#53-scoring-engine)
  - [5.4 Gap Prioritization](#54-gap-prioritization)
  - [5.5 Accelerator Recommendation Logic](#55-accelerator-recommendation-logic)
- [6. Security Design](#6-security-design)
- [7. Data Architecture](#7-data-architecture)
- [8. Integration Architecture](#8-integration-architecture)
- [9. Deployment Architecture](#9-deployment-architecture)
- [10. Cross-Cutting Concerns](#10-cross-cutting-concerns)
- [11. Risk Register](#11-risk-register)
- [12. Related Documents](#12-related-documents)

---

## 1. Executive Summary

The AI Maturity Assessment Platform automates the AI-Native Software Delivery Maturity Assessment — a 6-session, 12-hour engagement that evaluates organizations across 3 Pillars, 28 Capabilities, 5 Maturity Levels (L0-L4), and 7 Strategic Motions (S1-S7).

**What it replaces:** Manual facilitation, Excel-based scoring, hand-crafted PowerPoint/Word reports.

**What it delivers:**
- Interactive assessment forms for 171 questions with evidence upload
- Automated scoring engine (three-tier SUMPRODUCT + PE Readiness + Gap Prioritization)
- Multi-area assessments with consolidated cross-area views
- Auto-generated reports (PDF, DOCX, PPTX) in 3 languages
- Research-enriched advisory features (Gartner ODM, Defend/Extend/Upend, Golden Path)

**Scale:** ~50-200 active customers, ~2,000 assessments, 50 concurrent users (Azure). Single-user demo mode (Docker local).

**Stack:** Rust (Actix Web 4) + Python (FastAPI) + Next.js 15 + PostgreSQL 16 + Azure Blob Storage.

---

## 2. System Context

```mermaid
C4Context
    title System Context — AI Maturity Assessment Platform

    Person(facilitator, "Facilitator", "Microsoft GBB/CSA who conducts the assessment")
    Person(assessmentLead, "Assessment Lead", "Customer-side project contact")
    Person(respondent, "Respondent", "Customer team member answering questions")
    Person(admin, "Admin", "Platform administrator")

    System(platform, "AI Maturity Platform", "Assessment, scoring, reporting, advisory engine")

    System_Ext(entraId, "Microsoft Entra ID", "Authentication & authorization")
    System_Ext(blobStorage, "Azure Blob Storage", "Evidence files & generated reports")
    System_Ext(azureOpenAI, "Azure OpenAI", "AI agent analysis (Sub-Project 3)")
    System_Ext(sendGrid, "SendGrid / Azure Comms", "Email notifications (FR-04)")

    Rel(facilitator, platform, "Creates engagements, reviews scores, generates reports")
    Rel(assessmentLead, platform, "Monitors progress, views results after Session 5")
    Rel(respondent, platform, "Fills assessment forms, uploads evidence")
    Rel(admin, platform, "Manages users, reloads framework")
    Rel(platform, entraId, "JWT token validation")
    Rel(platform, blobStorage, "Upload/download evidence & reports")
    Rel(platform, azureOpenAI, "AI-powered insights (Phase 6)")
    Rel(platform, sendGrid, "Session reminders (Phase 8)")
```

### Actors & Roles

| Actor | Role | Can See Scores | Can Submit | Can Override |
|-------|------|---------------|------------|-------------|
| Admin | Platform administration | Yes | No | No |
| Facilitator | Conducts assessment | Yes | No (observes) | Yes (with justification) |
| Assessment Lead | Customer contact | After Session 5 only | Yes | No |
| Respondent (Customer) | Fills forms | No (until completed) | Yes | No |
| Viewer | Read-only access | Yes | No | No |

---

## 3. Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        Browser["Next.js 15<br/>React 19 + Tailwind CSS 4<br/>MSAL.js Auth<br/>Port 3000"]
    end

    subgraph "API Layer"
        Rust["Rust Backend<br/>Actix Web 4 + async-graphql 7<br/>Sole Public API<br/>Port 3001"]
    end

    subgraph "Internal Services"
        Python["Python Report Service<br/>FastAPI + WeasyPrint<br/>Internal REST Only<br/>Port 3002"]
    end

    subgraph "Data Layer"
        PG["PostgreSQL 16<br/>27 Normalized Tables<br/>Port 5432"]
        Blob["Azure Blob Storage<br/>/ Azurite (local)<br/>Evidence + Reports"]
    end

    subgraph "External Services"
        Entra["Microsoft Entra ID<br/>JWT + JWKS"]
        AI["Azure OpenAI<br/>(Phase 6)"]
    end

    Browser -->|"GraphQL<br/>POST /graphql"| Rust
    Rust -->|"SQL (sqlx)"| PG
    Rust -->|"Internal REST<br/>POST /generate/*"| Python
    Rust -->|"azure_storage_blobs SDK"| Blob
    Python -->|"Write generated PDFs"| Blob
    Rust -->|"JWKS validation"| Entra
    Rust -.->|"Phase 6"| AI

    style Rust fill:#d4a373,stroke:#333,color:#000
    style Python fill:#457b9d,stroke:#333,color:#fff
    style PG fill:#2a9d8f,stroke:#333,color:#fff
    style Blob fill:#264653,stroke:#333,color:#fff
    style Browser fill:#e9c46a,stroke:#333,color:#000
```

### Architecture Principles

| # | Principle | Rationale |
|---|-----------|-----------|
| 1 | Rust = sole public API | Single auth boundary, single GraphQL schema, simpler security |
| 2 | Python = internal only | Never exposed publicly. Receives pre-computed data, returns rendered documents |
| 3 | Normalize now | JSONB → relational for cross-area queries. One transactional migration. |
| 4 | Extend, don't restructure | Files stay flat (~500 lines max). No hexagonal/ports-and-adapters until Sub-Project 4 |
| 5 | Same SDK, different config | Azure Blob + Azurite use identical `azure_storage_blobs` SDK. Switch via connection string. |
| 6 | Framework as static data | `scoring-criteria.json` loaded at startup with `RwLock` for hot-reload. Moves to DB in Sub-Project 4. |

---

## 4. Component Design

### 4.1 Rust Backend (API Gateway)

**Responsibility:** All business logic — assessments, scoring, auth, CRUD, framework data, GraphQL API.

**Module structure** (`app/src/backend-rust/src/`):

| Module | Lines (est.) | Responsibility |
|--------|-------------|---------------|
| `main.rs` | ~60 | Server bootstrap, routes, DI wiring |
| `config.rs` | ~40 | Environment-based configuration (10 env vars) |
| `auth.rs` | ~150 | JWT validation, JWKS cache (1h TTL), 5 role guards |
| `db.rs` | ~500 | All SQL — 27 tables, ~30 functions |
| `models.rs` | ~350 | All structs (20+ output types, 10+ input types) |
| `graphql.rs` | ~400 | 21 queries + 20 mutations |
| `scoring.rs` | ~210 | `calculate_scores()` + `pe_scores()` + `gap_priorities()` + `consolidated_scores()` |
| `framework.rs` | ~240 | JSON loader, `RwLock`-protected, hot-reload, strategies from JSON |
| `storage.rs` | ~60 | Azure Blob / Azurite upload/delete |

**Dependencies:**

```toml
actix-web = "4"
async-graphql = "7"
sqlx = { version = "0.8", features = ["postgres", "chrono", "json", "uuid"] }
azure_storage_blobs = "0.20"
reqwest = "0.12"         # calls Python report service
jsonwebtoken = "9"       # JWT validation
```

### 4.2 Python Report Service

**Responsibility:** Template-based document generation. Zero business logic, zero DB access.

**Location:** `app/src/report-service/`

| Endpoint | Input | Output | FR |
|----------|-------|--------|-----|
| `POST /generate/report` | Assessment data, scores, gaps, language | PDF bytes (base64) | FR-03 |
| `POST /generate/presentation` | Scores, strategies, language | PPTX bytes (base64) | FR-03 |
| `POST /generate/board-report` | Scores, top gaps, strategies | PDF bytes (base64) | FR-16 |
| `GET /health` | — | `{"status": "ok"}` | NFR-05 |

**Libraries:** FastAPI, WeasyPrint (HTML→PDF), python-docx (DOCX), python-pptx (PPTX), Jinja2 (templates).

**Security:** Internal-only, authenticated via `X-Internal-Secret` header.

### 4.3 Next.js Frontend

**Responsibility:** UI for all 5 roles. MSAL auth, GraphQL client, interactive forms, dashboards, charts.

**Key changes from current state:**
- Mount MSAL provider (currently configured but never rendered)
- Delete duplicate type system (`lib/types.ts`)
- Wire all pages to real API (currently 4 of 6 pages use mock data)
- Add 7 new components: GapPrioritization, EvidenceUpload, CapabilityTargets, ConsolidatedHeatmap, PipelineKanban, SessionCalendar, AuthProvider

**Page map:**

```
/ (landing)
├── /dashboard              ← Facilitator: Kanban + Calendar + Metrics
├── /customers              ← CRUD customer list
│   └── /[id]               ← Customer detail + engagements
├── /assessments            ← Assessment list with filters
│   ├── /nominate           ← Create new assessment
│   └── /[id]               ← Assessment detail (tabs: overview, sessions, scores, gaps, evidence, reports)
│       └── /pillar/[id]    ← Capability form for a specific pillar
├── /framework              ← Browse 3 pillars, 28 capabilities, 171 questions
└── /settings               ← User profile
```

### 4.4 PostgreSQL Database

**27 normalized tables** organized into 8 groups:

| Group | Tables | Count |
|-------|--------|-------|
| Core Entities | customers, engagements, assessments | 3 |
| Assessment Workflow | assessment_sessions, assessment_responses | 2 |
| Evidence | assessment_evidence_files, assessment_evidence_links | 2 |
| Scoring | capability_targets, assessment_scores, capability_scores, question_scores, score_overrides | 5 |
| Audit & Compliance | audit_log | 1 |
| Research-Enriched | odm_mappings, industry_benchmarks, strategy_business_cases, assessment_odm_values | 4 |
| Reports & Export | generated_reports, export_jobs, notifications | 3 |
| AI Features | agent_maturity_assessments, agent_capability_scores, assessment_value_metrics, assessment_value_velocity, ai_output_provenance, ai_cost_records, ai_budget_caps | 7 |

**Full schema reference:** See `docs/architecture/database-schema.md`

### 4.5 Azure Blob Storage / Azurite

**Two containers:**
- `evidence` — assessment evidence files (PDF, DOCX, images, CSV). Path: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{uuid}.{ext}`
- `reports` — generated reports (PDF, DOCX, PPTX). Path: `{assessment_id}/{report_type}.{format}`

**Limits:** 25MB per file, 5 files per question, 500MB per assessment.

**Local emulation:** Azurite (`mcr.microsoft.com/azure-storage/azurite`) — same SDK, different connection string.

---

## 5. Domain Model

### 5.1 Entity Hierarchy

```
Customer (organization being assessed)
  └── Engagement (consulting project, has facilitator + dates + language)
       ├── Assessment [scope: organization] (org-wide, 171 questions)
       ├── Assessment [scope: team, "Platform Team"] (same 171 questions)
       ├── Assessment [scope: team, "Mobile Team"] (same 171 questions)
       └── Assessment [scope: department, "Engineering"] (re-assessment after 6 months)
            ├── 6 Sessions (Executive Discovery, P1, P2, P3, Scoring, Roadmap)
            ├── 171 Responses (question_id, selected_level 0-4 in 0.5 steps, evidence)
            ├── 28 Capability Targets (default L3, overridable)
            ├── Score Overrides (audit trail with justification)
            └── Generated Reports (PDF/DOCX/PPTX, 3 languages)
```

### 5.2 Assessment Lifecycle

```mermaid
stateDiagram-v2
    [*] --> draft: createAssessment
    draft --> in_progress: First response submitted
    draft --> [*]: deleteAssessment (draft only)
    in_progress --> scoring: All sessions completed
    scoring --> review: Auto-calculate scores
    review --> completed: Facilitator finalizes
    completed --> archived: After delivery
    completed --> review: Reopen (with justification)
    archived --> [*]

    note right of review
        Session 5: Facilitator + Assessment Lead
        review scores, apply overrides,
        set capability targets
    end note
```

**State transitions and triggers:**

| From | To | Trigger | Auth |
|------|----|---------|------|
| — | `draft` | `createAssessment` mutation | facilitator |
| `draft` | `in_progress` | First `submitResponses` call | respondent |
| `in_progress` | `scoring` | All 6 sessions marked completed/skipped | facilitator |
| `scoring` | `review` | `calculateAssessmentScores` auto-triggers | system |
| `review` | `completed` | `updateAssessmentStatus(id, 'completed')` | facilitator |
| `completed` | `archived` | `updateAssessmentStatus(id, 'archived')` | facilitator |
| `completed` | `review` | `updateAssessmentStatus(id, 'reopened', reason)` | facilitator (audit logged) |
| `draft` | (deleted) | `deleteAssessment` | facilitator (only in draft) |

### 5.3 Scoring Engine

**Three-tier SUMPRODUCT with extensions:**

```
TIER 1: Question → Capability Score
  capability_score = Σ(selected_level[i] × question_weight[i]) / Σ(question_weight[i])
  Question weights: 1.0 (Critical), 0.8 (Important), 0.5 (Complementary), 0.3 (Context)
  Partial scoring: unanswered questions excluded (not counted as 0)

TIER 2: Capability → Pillar Score
  pillar_score = Σ(capability_score[j] × capability_weight[j]) / Σ(capability_weight[j])
  Capability weights: 3 (High Impact, 8 caps) or 2 (Medium Impact, 20 caps)
  Only capabilities with ≥1 answered question participate

TIER 3: All Capabilities → Overall Score
  overall_score = Σ(all_capability_scores × all_capability_weights) / Σ(all_capability_weights)
  NOTE: This is a weighted SUMPRODUCT across all 28 capabilities, NOT a simple mean of pillars.
  (Current code has a bug: uses simple pillar mean — must fix)

MATURITY MAPPING:
  L0 = 0.0–0.4 (Traditional)
  L1 = 0.5–1.4 (AI-Assisted)
  L2 = 1.5–2.4 (AI-Enhanced)
  L3 = 2.5–3.4 (AI-Optimized)
  L4 = 3.5–4.0 (Agentic/Autonomous)
```

**PE Readiness Score** (parallel calculation):
```
Same SUMPRODUCT formula, but filtered to questions where pe=true in scoring-criteria.json.
Produces independent score (0-4) with per-pillar breakdown.
Used for Platform Engineering readiness assessment and accelerator recommendations.
```

**Multi-Area Consolidated Score:**
```
For each capability across N area assessments:
  consolidated_score = Σ(area_score[k] × developer_count[k]) / Σ(developer_count[k])
Weighted by number of developers per area.
```

### 5.4 Gap Prioritization

```
priority_score = capability_weight × (target_level - current_score)

P0 — Critical:  priority_score ≥ 6.0  (e.g., weight=3, gap=2.0+)
P1 — High:      priority_score 4.0–5.9
P2 — Medium:    priority_score 2.0–3.9
P3 — Low:       priority_score < 2.0

Capabilities where current ≥ target are excluded (no gap).
Facilitator can manually override priority (both calculated and manual are preserved).
```

**Gap → Horizons mapping:**
```
P0 (Critical) → Horizon 1: Modernize (0–6 months)
P1 (High)     → Horizon 2: Platformize (6–12 months)
P2-P3         → Horizon 3: Transform (12–24 months)
```

### 5.5 Accelerator Recommendation Logic

Based on PE Readiness Score and specific capability scores:

```
IF C3.2 (Platform Engineering & IDP) score ≥ 2.0 AND evidence of existing portal:
  → Recommend INTEGRATIONS to Agentic DevOps Platform
  → Do NOT recommend Three Horizons or Open Horizons as IDP

IF C3.2 < 2.0 AND client has Developer Hub or Backstage (partial):
  → Recommend integrating existing portal to Agentic DevOps Platform

IF C3.2 < 1.5 AND no structured IDP:
  → Present BOTH accelerators side by side:
    ├── Three Horizons (Developer Hub — Azure-native, managed)
    └── Open Horizons (Backstage — open-source, flexible)
  → Client chooses. Both accelerate maturity across all 3 pillars.
```

---

## 6. Security Design

### Authentication

| Environment | Provider | Token Type | Cache |
|-------------|----------|-----------|-------|
| Azure (prod) | Microsoft Entra ID | JWT (RS256) | JWKS cached 1h |
| Docker (local) | Dev-mode bypass | Hardcoded admin user | N/A |
| Docker (with IdP) | Keycloak (optional) | JWT (RS256) | JWKS cached 1h |

### Authorization (RBAC)

```mermaid
graph LR
    subgraph "Guard Functions"
        RI["require_internal<br/>admin, facilitator, viewer"]
        RE["require_editor<br/>admin, facilitator"]
        RR["require_respondent<br/>admin, facilitator,<br/>assessment_lead, customer"]
        RAL["require_assessment_lead<br/>admin, facilitator,<br/>assessment_lead"]
        RSV["require_score_visible<br/>Blocks customer +<br/>assessment_lead if<br/>session < 5"]
    end

    subgraph "Operations"
        Read["Read customers,<br/>assessments, framework"]
        Write["Create/update/delete<br/>entities"]
        Respond["Submit responses,<br/>upload evidence"]
        Reports["Generate reports,<br/>view progress"]
        Scores["View scores,<br/>gaps, PE readiness"]
    end

    RI --> Read
    RE --> Write
    RR --> Respond
    RAL --> Reports
    RSV --> Scores
```

### Data Security

- **PII fields:** `contact_name`, `contact_email`, `account_team` — never logged at INFO level
- **Evidence files:** Filenames sanitized (strip path separators). Served via presigned URLs (1h TTL).
- **Rate limiting:** 100 req/min (API), 10 uploads/min, 5 reports/min
- **GDPR/LGPD:** Soft-delete with 90-day anonymization. Right-to-deletion endpoint anonimizes PII, retains aggregate scores.

---

## 7. Data Architecture

### Migration Strategy

```
CURRENT STATE (2 tables):
  customers (TEXT PKs, 12 columns)
  assessments (TEXT PKs, JSONB blobs for sessions/responses/scores)

TARGET STATE (27 tables):
  Migration 003: Single transactional migration
    Phase A: CREATE 25 new tables (UUID PKs)
    Phase B: ALTER assessments (add engagement_id, scope, framework_version, etc.)
    Phase C: ETL — JSONB → normalized rows (sessions, responses, scores)
    Phase D: DROP JSONB columns
    Phase E: CREATE indexes
    Phase F: ALTER customers.id TEXT → UUID

  All in BEGIN/COMMIT — full rollback on any failure.
```

### Data Volume Projections

| Entity | Projected Count | Row Size (avg) | Total |
|--------|----------------|----------------|-------|
| Customers | 500 | 1 KB | 500 KB |
| Engagements | 1,000 | 500 B | 500 KB |
| Assessments | 2,000 | 500 B | 1 MB |
| Responses | 342,000 (2,000 × 171) | 200 B | 65 MB |
| Evidence files | 50,000 | 5 MB avg | 250 GB (Blob) |
| Capability scores | 56,000 (2,000 × 28) | 100 B | 5.3 MB |
| Audit log | 500,000 (2yr) | 500 B | 238 MB |
| **Total DB** | | | **~400 MB** |
| **Total Blob** | | | **~250 GB** |

---

## 8. Integration Architecture

```
┌─────────────────────────────────────────────┐
│              EXTERNAL SYSTEMS                │
├─────────────────────────────────────────────┤
│                                             │
│  Microsoft Entra ID ──── JWT/JWKS ──────┐   │
│                                         │   │
│  Azure Blob Storage ──── SDK ────────┐  │   │
│                                      │  │   │
│  Azure OpenAI (Phase 6) ── REST ──┐  │  │   │
│                                   │  │  │   │
│  SendGrid (Phase 8) ── REST ──┐   │  │  │   │
│                               │   │  │  │   │
└───────────────────────────────┼───┼──┼──┼───┘
                                │   │  │  │
┌───────────────────────────────┼───┼──┼──┼───┐
│          RUST BACKEND         │   │  │  │   │
│                               ▼   ▼  ▼  ▼   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ GraphQL  │  │ Scoring  │  │ Auth     │  │
│  │ API      │  │ Engine   │  │ (JWKS    │  │
│  │ (public) │  │ (pure fn)│  │  cache)  │  │
│  └────┬─────┘  └──────────┘  └──────────┘  │
│       │                                      │
│       ├──── sqlx ──── PostgreSQL             │
│       ├──── reqwest ─── Python Report Svc    │
│       └──── azure SDK ── Blob Storage        │
└─────────────────────────────────────────────┘
```

**Internal service contract (Rust ↔ Python):**

```json
// POST http://report-service:3002/generate/report
{
  "assessment_id": "uuid",
  "customer_name": "Contoso",
  "language": "pt-br",
  "scores": { /* AssessmentScores */ },
  "gaps": [ /* Vec<GapItem> */ ],
  "overrides": [ /* Vec<ScoreOverride> */ ],
  "strategies": [ /* Vec<Strategy> */ ],
  "targets": [ /* Vec<CapabilityTarget> */ ]
}
// Response: { "format": "pdf", "data_b64": "base64...", "filename": "..." }
```

---

## 9. Deployment Architecture

### Azure (Production)

```mermaid
graph TB
    subgraph "Azure Container Apps Environment"
        FE["Frontend<br/>Next.js<br/>(public ingress)"]
        BE["Backend<br/>Rust/Actix<br/>(public ingress)"]
        RS["Report Service<br/>Python/FastAPI<br/>(internal ingress)"]
    end

    subgraph "Azure Data Services"
        PG["PostgreSQL<br/>Flexible Server<br/>Standard_B1ms"]
        BLOB["Blob Storage<br/>evidence + reports"]
        KV["Key Vault<br/>secrets"]
    end

    subgraph "Azure Identity & Monitoring"
        ENTRA["Entra ID"]
        AI["Application Insights<br/>+ Log Analytics"]
    end

    FE -->|"GraphQL"| BE
    BE -->|"sqlx"| PG
    BE -->|"reqwest"| RS
    BE -->|"SDK"| BLOB
    RS -->|"SDK"| BLOB
    BE -->|"JWKS"| ENTRA
    BE -->|"telemetry"| AI

    style FE fill:#e9c46a,stroke:#333
    style BE fill:#d4a373,stroke:#333
    style RS fill:#457b9d,stroke:#333,color:#fff
    style PG fill:#2a9d8f,stroke:#333,color:#fff
    style BLOB fill:#264653,stroke:#333,color:#fff
```

**Deploy:** `azd auth login && azd up` (defined in `.infra/main.bicep`)

### Docker Local (Demo/Dev)

```yaml
# 5 services, single network
services:
  postgres:     # PostgreSQL 16-alpine, port 5432
  azurite:      # Blob emulator, port 10000
  backend:      # Rust, port 3001, depends_on: postgres + azurite
  report-service: # Python, port 3002
  frontend:     # Next.js, port 3000, depends_on: backend
```

**Deploy:** `docker compose up -d`

---

## 10. Cross-Cutting Concerns

### Observability (NFR-05)

| Concern | Azure | Docker Local |
|---------|-------|-------------|
| Logging | Application Insights + Log Analytics | stdout/stderr |
| Metrics | App Insights (latency, error rate, pool util) | Manual inspection |
| Tracing | Request correlation via `request_id` | Same header, console output |
| Alerting | Error >5% 5min, p95 >500ms 10min, CPU >80% | None |
| Health | `GET /health` (DB + Blob + Python + Framework) | Same endpoint |

### Localization (NFR-07)

- **UI:** 3 languages (en, es, pt-br) via Next.js i18n
- **Framework content:** Questions and capability descriptions in all 3 languages (in `scoring-criteria.json`)
- **Reports:** Generated in language set on `engagements.language`
- **Date/Number formatting:** Locale-aware (`1,234.56` en vs `1.234,56` pt-br)

### Testing Strategy (NFR-09)

| Layer | Tool | Coverage Target |
|-------|------|-----------------|
| Scoring engine (Rust) | `cargo test` | >80% |
| GraphQL resolvers | Integration tests with real DB (sqlx test containers) | All critical paths |
| E2E | Playwright | Full flow: create → assess → score → report |
| Contract | graphql-codegen | Frontend types match backend schema |
| Load | k6 | NFR-01 targets (50ms p95 queries, 200ms p95 scoring) |

### CI/CD (NFR-10)

```
PR → GitHub Actions:
  ├── cargo clippy + cargo test
  ├── npm run lint + npm run typecheck
  ├── Integration tests (test containers)
  └── Docker build (all 3 images)

Merge to main → staging (Azure, auto-deploy via azd)
Manual approval → production (Azure)
```

---

## 11. Risk Register

| # | Risk | Impact | Likelihood | Mitigation |
|---|------|--------|-----------|------------|
| R1 | `scoring-criteria.json` has only 3/28 complete capabilities | Scoring unreliable for 25 caps | HIGH | Track via gap G-01 in remediation plan. Prioritize completing high-weight capabilities first. |
| R2 | Overall score formula bug (simple mean vs SUMPRODUCT) | Incorrect scores in production | HIGH | Fix in Phase 1 (Foundation). Unit test to prevent regression. |
| R3 | JWKS fetched on every request (~100-300ms) | Performance degradation | MEDIUM | Add JWKS cache with 1h TTL in Phase 1. |
| R4 | Strategy mappings diverge between code and docs | Incorrect recommendations | MEDIUM | Move strategies from `framework.rs` hardcode to `scoring-criteria.json` in Phase 2. |
| R5 | Frontend MSAL never mounted | No real auth in production | HIGH | Fix in Phase 1 (mount AuthProvider in layout.tsx). |
| R6 | Migration 003 fails mid-transaction | Data loss | LOW | Wrapped in `BEGIN/COMMIT`. Test against copy of prod data first. |
| R7 | Python report service latency (PDF generation) | User waits >10s | MEDIUM | Async generation with status polling. NFR-01 target: <10s. |
| R8 | Azurite differences from Azure Blob | Works locally, fails in prod | LOW | Integration tests run against both. Same SDK guarantees API parity. |

---

## 12. Related Documents

| Document | Path | Content |
|----------|------|---------|
| **SDD (authoritative spec)** | `AI_Maturity_Platform_Complete_SDD_v2.0.0_2026-04-03.md` | 20 FRs, 15 NFRs, schema, phasing, validation findings |
| **System Architecture Diagrams** | `docs/architecture/system-architecture.md` | 8 Mermaid diagrams |
| **GraphQL API Reference** | `docs/architecture/api-reference.md` | All queries, mutations, types, auth guards |
| **Database Schema Reference** | `docs/architecture/database-schema.md` | 27 tables, ER diagram, migration SQL |
| **Scoring Criteria** | `docs/framework/scoring-criteria.json` | 171 questions, 28 capabilities, weights, PE flags |
| **Strategy Matrix** | `docs/framework/7-strategies/03-strategy-matrix.md` | S1-S7 capability mappings |
| **Gap Remediation Plan** | `planning/se-characterization-gaps-remediation-plan.md` | 15 gaps in scoring criteria, 7 workstreams |
| **Phase 3 Clarification Answers** | `Phase3_Clarification_Answers_v1.0.0_2026-04-03.md` | Original 16 architecture decisions |
