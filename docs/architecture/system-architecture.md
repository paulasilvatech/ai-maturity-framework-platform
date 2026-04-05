# AI Maturity Assessment Platform — Architecture Diagrams

> 8 Mermaid diagrams covering the complete platform architecture for Sub-Project 1 (Client Platform Core).

## Table of Contents

1. [System Topology (C4 Container)](#1-system-topology)
2. [Assessment Lifecycle State Machine](#2-assessment-lifecycle)
3. [Scoring Engine Flow](#3-scoring-engine-flow)
4. [Entity Relationship Diagram](#4-entity-relationship-diagram)
5. [Authentication & RBAC](#5-authentication--rbac)
6. [Deployment Topology](#6-deployment-topology)
7. [Frontend Page Map](#7-frontend-page-map)
8. [Implementation Phases (Gantt)](#8-implementation-phases)

---

## 1. System Topology

C4 Container-level view of all runtime components and their communication paths.

```mermaid
graph TB
    subgraph "Clients"
        Browser["Browser<br/>Next.js 15 + MSAL.js<br/>Port 3000"]
    end

    subgraph "API Layer"
        Rust["Rust Backend<br/>Actix Web 4<br/>async-graphql 7<br/>Port 3001<br/><b>Sole Public API</b>"]
    end

    subgraph "Internal Services"
        Report["Python Report Service<br/>FastAPI + WeasyPrint<br/>Port 3002<br/><i>Internal Only</i>"]
        AIAgent["Python AI Agent Service<br/>LangChain + Azure OpenAI<br/>Port 3003<br/><i>Phase 6</i>"]
    end

    subgraph "Data Stores"
        PG["PostgreSQL 16<br/>27 Tables<br/>Port 5432"]
        Blob["Azure Blob Storage<br/>/ Azurite<br/>Evidence + Reports"]
    end

    subgraph "External"
        Entra["Microsoft Entra ID<br/>JWT + JWKS"]
    end

    Browser -->|"GraphQL<br/>POST /graphql"| Rust
    Rust -->|"sqlx<br/>connection pool"| PG
    Rust -->|"reqwest<br/>POST /generate/*"| Report
    Rust -.->|"reqwest<br/>Phase 6"| AIAgent
    Rust -->|"azure_storage_blobs SDK"| Blob
    Report -->|"Write PDFs"| Blob
    Rust -->|"JWKS validation<br/>(cached 1h)"| Entra
    Browser -.->|"MSAL token<br/>via sessionStorage"| Entra

    style Rust fill:#d4a373,stroke:#333,color:#000
    style Report fill:#457b9d,stroke:#333,color:#fff
    style AIAgent fill:#457b9d,stroke:#333,color:#fff,stroke-dasharray: 5 5
    style PG fill:#2a9d8f,stroke:#333,color:#fff
    style Blob fill:#264653,stroke:#333,color:#fff
    style Browser fill:#e9c46a,stroke:#333,color:#000
```

**Key points:**
- The browser **never** communicates with Python services directly
- Rust is the **sole public API** — all GraphQL queries and mutations
- Python services are **stateless** — they receive data in the request body, return rendered documents
- The same `azure_storage_blobs` SDK works for both Azure Blob and Azurite (local emulator)

---

## 2. Assessment Lifecycle

State machine for `assessments.status` (FR-01).

```mermaid
stateDiagram-v2
    [*] --> draft: createAssessment()
    draft --> in_progress: First submitResponses()
    draft --> [*]: deleteAssessment()<br/>(draft only)

    in_progress --> scoring: All 6 sessions<br/>completed/skipped

    scoring --> review: Auto-calculate<br/>triggers

    review --> completed: Facilitator<br/>finalizes

    completed --> archived: After delivery

    completed --> review: Reopen<br/>(with justification)

    archived --> [*]

    note right of draft
        Can be deleted.
        No responses yet.
    end note

    note right of review
        Session 5: Joint review
        Score overrides happen here
        Capability targets set
    end note

    note right of completed
        Reports generated
        Scores final
        Client can download
    end note
```

| Transition | Trigger | Auth Required |
|-----------|---------|--------------|
| → `draft` | `createAssessment` mutation | facilitator |
| `draft` → `in_progress` | First `submitResponses` call | respondent |
| `in_progress` → `scoring` | All sessions completed/skipped | facilitator |
| `scoring` → `review` | `calculateAssessmentScores` (auto) | system |
| `review` → `completed` | `updateAssessmentStatus('completed')` | facilitator |
| `completed` → `archived` | `updateAssessmentStatus('archived')` | facilitator |
| `completed` → `review` | `updateAssessmentStatus('reopened', reason)` | facilitator + audit log |
| `draft` → deleted | `deleteAssessment` | facilitator |

---

## 3. Scoring Engine Flow

Three-tier SUMPRODUCT with PE Readiness and Gap Prioritization.

```mermaid
flowchart TB
    subgraph "Input"
        Q["171 Questions<br/>(scoring-criteria.json)"]
        R["Assessment Responses<br/>(selected_level: 0-4 in 0.5 steps)"]
        T["Capability Targets<br/>(default: L3)"]
    end

    subgraph "Tier 1: Question → Capability"
        CS["28 Capability Scores<br/>= Σ(level × q_weight) / Σ(q_weight)<br/>Weights: 1.0 / 0.8 / 0.5 / 0.3"]
    end

    subgraph "Tier 2: Capability → Pillar"
        PS["3 Pillar Scores<br/>= Σ(cap_score × cap_weight) / Σ(cap_weight)<br/>Weights: 3 (high) or 2 (medium)"]
    end

    subgraph "Tier 3: Overall"
        OS["Overall Score<br/>= Σ(all_cap_scores × all_cap_weights) / Σ(all_cap_weights)<br/><b>Weighted SUMPRODUCT across all 28 capabilities</b>"]
    end

    subgraph "Parallel: PE Readiness"
        PE["PE Readiness Score<br/>Same formula, filtered to pe=true questions only<br/>Independent score (0-4) per pillar"]
    end

    subgraph "Gap Analysis"
        GAP["Gap Prioritization<br/>priority = cap_weight × (target - current)<br/>P0 ≥ 6.0 | P1 ≥ 4.0 | P2 ≥ 2.0 | P3 < 2.0"]
    end

    subgraph "Maturity Mapping"
        ML["L0: 0.0-0.4 Traditional<br/>L1: 0.5-1.4 AI-Assisted<br/>L2: 1.5-2.4 AI-Enhanced<br/>L3: 2.5-3.4 AI-Optimized<br/>L4: 3.5-4.0 Agentic"]
    end

    Q --> CS
    R --> CS
    CS --> PS
    PS --> OS
    R --> PE
    CS --> GAP
    T --> GAP
    OS --> ML
    PE --> ML

    style CS fill:#e76f51,color:#fff
    style PS fill:#f4a261,color:#000
    style OS fill:#e9c46a,color:#000
    style PE fill:#2a9d8f,color:#fff
    style GAP fill:#264653,color:#fff
```

---

## 4. Entity Relationship Diagram

All 27 tables organized by domain.

```mermaid
erDiagram
    customers ||--o{ engagements : "has"
    engagements ||--o{ assessments : "contains"
    assessments ||--o{ assessment_sessions : "has 6"
    assessments ||--o{ assessment_responses : "has 171 max"
    assessment_responses ||--o{ assessment_evidence_files : "has 0-5"
    assessment_responses ||--o{ assessment_evidence_links : "has 0-N"
    assessments ||--o{ capability_targets : "has 28 max"
    assessments ||--o{ assessment_scores : "has 3 max"
    assessments ||--o{ capability_scores : "has 28 max"
    assessments ||--o{ question_scores : "has 171 max"
    assessments ||--o{ score_overrides : "has 0-N"
    assessments ||--o{ generated_reports : "has 0-N"
    assessments ||--o{ strategy_business_cases : "has 0-7"
    assessments ||--o{ assessment_value_metrics : "has 0-N"
    assessments ||--o{ assessment_value_velocity : "has 0-1"
    assessments ||--o{ assessment_odm_values : "has 0-N"
    assessments ||--o{ agent_maturity_assessments : "has 0-1"
    agent_maturity_assessments ||--o{ agent_capability_scores : "has 6"
    assessments ||--o{ ai_output_provenance : "has 0-N"
    engagements ||--o{ ai_cost_records : "tracks"
    engagements ||--o| ai_budget_caps : "has cap"
    assessments ||--o{ notifications : "triggers"
    assessment_sessions ||--o{ notifications : "triggers"
    assessments ||--o{ export_jobs : "exports"

    customers {
        uuid id PK
        text name
        text industry
        text region
        text contact_email
        bool is_anonymized
    }

    engagements {
        uuid id PK
        uuid customer_id FK
        text facilitator_id
        text language
        text status
    }

    assessments {
        uuid id PK
        uuid engagement_id FK
        uuid customer_id FK
        text status
        text scope
        text scope_name
        float overall_score
        float pe_readiness_score
        text readiness_quadrant
    }

    assessment_responses {
        uuid id PK
        uuid assessment_id FK
        text question_id
        float selected_level
        float original_level
        text adjusted_by
    }

    capability_scores {
        uuid id PK
        uuid assessment_id FK
        text capability_id
        float score
        text level
        float gap_to_target
        text gap_priority
    }

    audit_log {
        uuid id PK
        text entity_type
        uuid entity_id
        text action
        text actor_email
        jsonb details
    }
```

---

## 5. Authentication & RBAC

```mermaid
flowchart TB
    subgraph "Token Validation"
        REQ["HTTP Request<br/>Authorization: Bearer token"]
        DEV{"APP_ENV =<br/>development?"}
        MOCK["Return mock admin user"]
        JWKS["Validate JWT<br/>(JWKS cached 1h)"]
        USER["AuthUser<br/>{oid, email, name, roles}"]
    end

    subgraph "Guard Functions"
        RI["require_internal<br/>admin | facilitator | viewer"]
        RE["require_editor<br/>admin | facilitator"]
        RR["require_respondent<br/>admin | facilitator | assessment_lead | customer"]
        RAL["require_assessment_lead<br/>admin | facilitator | assessment_lead"]
        RSV{"require_score_visible<br/>Is role customer<br/>or assessment_lead?"}
        S5{"Session ≥ 5?"}
        ALLOW["Allow"]
        DENY["403 Forbidden<br/>Scores locked until Session 5"]
    end

    REQ --> DEV
    DEV -->|Yes| MOCK
    DEV -->|No| JWKS
    MOCK --> USER
    JWKS --> USER

    USER --> RI
    USER --> RE
    USER --> RR
    USER --> RAL
    USER --> RSV

    RSV -->|No: admin/facilitator/viewer| ALLOW
    RSV -->|Yes: customer/assessment_lead| S5
    S5 -->|Yes| ALLOW
    S5 -->|No| DENY

    style DENY fill:#e63946,color:#fff
    style ALLOW fill:#2a9d8f,color:#fff
```

### Permission Matrix

| Operation | admin | facilitator | assessment_lead | customer | viewer |
|-----------|:-----:|:-----------:|:---------------:|:--------:|:------:|
| List/read customers | x | x | | | x |
| Create/update/delete entities | x | x | | | |
| Submit responses | x | x | x | x | |
| Upload evidence | x | x | x | x | |
| View scores (any time) | x | x | | | x |
| View scores (after S5) | x | x | x | | x |
| Override scores | x | x | | | |
| Generate reports | x | x | x | | |
| View all respondent progress | x | x | x | | |
| Reload framework | x | | | | |

---

## 6. Deployment Topology

### Azure Production

```mermaid
graph TB
    subgraph "Azure Container Apps Environment"
        FE["Frontend<br/>Next.js<br/>Public Ingress"]
        BE["Backend<br/>Rust/Actix<br/>Public Ingress"]
        RS["Report Service<br/>Python/FastAPI<br/>Internal Ingress"]
    end

    subgraph "Azure Data"
        PG["PostgreSQL<br/>Flexible Server<br/>B1ms, 32GB"]
        BLOB["Storage Account<br/>Blob containers:<br/>evidence, reports"]
        KV["Key Vault<br/>Connection strings<br/>+ secrets"]
    end

    subgraph "Azure Identity & Monitoring"
        ENTRA["Entra ID<br/>JWT/JWKS"]
        AI_MON["Application Insights<br/>+ Log Analytics"]
    end

    FE --> BE
    BE --> PG
    BE --> RS
    BE --> BLOB
    RS --> BLOB
    BE --> ENTRA
    BE -.-> AI_MON
    FE -.-> AI_MON
```

**Deploy:** `azd auth login && azd up`

### Docker Local

```mermaid
graph TB
    subgraph "docker-compose.yml (5 services)"
        PG["postgres:16-alpine<br/>:5432"]
        AZ["azurite<br/>:10000"]
        BE["backend (Rust)<br/>:3001"]
        RS["report-service (Python)<br/>:3002"]
        FE["frontend (Next.js)<br/>:3000"]
    end

    FE --> BE
    BE --> PG
    BE --> AZ
    BE --> RS
    RS --> AZ
    PG -.->|healthcheck| BE
    BE -.->|healthcheck| FE

    style AZ fill:#457b9d,stroke:#333,color:#fff
```

**Deploy:** `docker compose up -d`

---

## 7. Frontend Page Map

```mermaid
flowchart TB
    ROOT["/ (root layout)"]

    subgraph "Landing (no sidebar)"
        LAND["/ — Landing Page<br/>Hero, pillars, maturity levels, CTA"]
    end

    subgraph "App (sidebar + header + footer)"
        DASH["/dashboard<br/>Kanban + Calendar + Metrics"]
        CUST["/customers<br/>Customer list + CRUD"]
        CUST_ID["/customers/[id]<br/>Detail + engagements"]
        ASSESS["/assessments<br/>Assessment list + filters"]
        NOM["/assessments/nominate<br/>Create new assessment"]
        ASSESS_ID["/assessments/[id]<br/>Detail: overview, sessions,<br/>scores, gaps, evidence, reports"]
        PILLAR["/assessments/[id]/pillar/[pillarId]<br/>Capability form (questions)"]
        FW["/framework<br/>Browse 3P, 28C, 171Q"]
        SET["/settings<br/>User profile"]
    end

    ROOT --> LAND
    ROOT --> DASH
    DASH --> CUST
    CUST --> CUST_ID
    DASH --> ASSESS
    ASSESS --> NOM
    ASSESS --> ASSESS_ID
    ASSESS_ID --> PILLAR
    DASH --> FW
    DASH --> SET

    style DASH fill:#e9c46a,stroke:#333,color:#000
    style ASSESS_ID fill:#d4a373,stroke:#333,color:#000
    style PILLAR fill:#e76f51,stroke:#333,color:#fff
```

---

## 8. Implementation Phases

```mermaid
gantt
    title AI Maturity Platform — Implementation Phases (26 weeks)
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Phase 1: Foundation
    Schema normalization (27 tables)     :p1a, 2026-04-07, 2w
    Assessment lifecycle + Audit log     :p1b, after p1a, 1w
    Auth fixes (JWKS cache, new roles)   :p1c, after p1a, 1w
    CI/CD pipeline (GitHub Actions)      :p1d, 2026-04-07, 1w

    section Phase 2: Core Assessment
    Engagement layer + hierarchy         :p2a, after p1b, 1w
    Half-points + Capability targets     :p2b, after p2a, 1w
    PE Readiness + Gap prioritization    :p2c, after p2b, 1w

    section Phase 3: Multi-Area
    Consolidated view + heatmap          :p3a, after p2c, 2w

    section Phase 4: Dashboards
    Facilitator dashboard (Kanban)       :p4a, after p3a, 1w
    Client dashboard + Search/filters    :p4b, after p4a, 2w

    section Phase 5: Reports & ODM
    Python Report Service                :p5a, after p4b, 2w
    ODM + Business Cases + C-Suite       :p5b, after p5a, 2w

    section Phase 6: AI Features
    AI Agent Service + Golden Path       :p6a, after p5b, 2w
    Agent maturity + Guardrails          :p6b, after p6a, 2w

    section Phase 7: Advanced
    Benchmarks + Velocity + Board        :p7a, after p6b, 3w

    section Phase 8: Polish
    Comparison + Notifications + Export  :p8a, after p7a, 2w
    Accessibility (WCAG 2.1 AA)          :p8b, after p8a, 1w
```

**Timeline summary:**
- **Weeks 1-4:** Foundation (schema, lifecycle, auth, CI/CD)
- **Weeks 5-9:** Core + Multi-Area (scoring extensions, engagements, consolidated view)
- **Weeks 10-12:** Dashboards (facilitator + client, search)
- **Weeks 13-16:** Reports & ODM (Python service, business cases)
- **Weeks 17-20:** AI Features (agents, Golden Path, guardrails)
- **Weeks 21-23:** Advanced (benchmarks, velocity, Board reports)
- **Weeks 24-26:** Polish (comparison, notifications, export, a11y)

**Phases 1-4 deliver a fully functional assessment platform (12 weeks). Phases 5-8 add research-enriched advisory capabilities (14 weeks).**
