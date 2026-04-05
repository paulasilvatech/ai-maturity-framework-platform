# AI Maturity Framework — Application Architecture

> **Version:** 1.0  
> **Date:** February 2026  
> **Status:** Initial  

---

## Table of Contents

1. [Overview](#1-overview)
2. [System Architecture](#2-system-architecture)
3. [Tech Stack](#3-tech-stack)
4. [Data Model](#4-data-model)
5. [Authentication & Authorization](#5-authentication--authorization)
6. [API Design](#6-api-design)
7. [Scoring Engine](#7-scoring-engine)
8. [Frontend Structure](#8-frontend-structure)
9. [Deployment](#9-deployment)

---

## 1. Overview

The AI Maturity Tracker is an internal Microsoft application that supports the AI Maturity Framework assessment process. It provides:

- **Customer Management** — Track organizations undergoing maturity assessments.
- **Assessment Tracking** — Monitor progress through the 6-session discovery model.
- **Automated Scoring** — Calculate maturity scores per pillar and capability using the SUMPRODUCT formula.
- **Role-Based Access** — Microsoft internal users see full framework details; customers see only their own assessment data.

### What This App Does NOT Do

- It does **not** automate the assessment process — customers still fill in information manually.
- It does **not** replace the session facilitator — it supports and tracks their work.
- It does **not** expose internal strategies (S1–S7), pipeline data, or scoring weights to customers.

---

## 2. System Architecture

```mermaid
flowchart TD
    subgraph FE["Frontend — Next.js 15 App Router"]
        direction LR
        DASH["Dashboard<br/>(Internal)"]
        CUST["Customers<br/>Management"]
        ASSESS["Assessments<br/>& Scoring"]
        FWREF["Framework<br/>Reference<br/>(Internal)"]
        PORTAL["Customer<br/>Portal<br/>(External)"]
    end

    MSAL["MSAL Auth<br/>(Entra ID)"]

    subgraph BE["Backend — Rust + Actix Web"]
        direction LR
        AUTH["Auth<br/>Middleware"]
        ROUTES["Routes<br/>(REST API)"]
        SCORE["Scoring<br/>Engine"]
        FWLOAD["Framework<br/>Data Loader"]
        DA["Data<br/>Access"]
    end

    subgraph STORE["Storage"]
        JSON[("JSON File Store<br/>scoring-criteria<br/>+ assessments")]
    end

    FE --- MSAL
    MSAL -->|REST API| BE
    BE --- STORE

    style FE fill:#87CEEB,stroke:#5BA3CC,color:#000
    style BE fill:#90EE90,stroke:#5EAA5E,color:#000
    style STORE fill:#CCCCCC,stroke:#999999,color:#000
    style MSAL fill:#FFFFFF,stroke:#999999,color:#000

    style DASH fill:#FFFFFF,stroke:#5BA3CC,color:#000
    style CUST fill:#FFFFFF,stroke:#5BA3CC,color:#000
    style ASSESS fill:#FFFFFF,stroke:#5BA3CC,color:#000
    style FWREF fill:#FFFFFF,stroke:#5BA3CC,color:#000
    style PORTAL fill:#FF3333,stroke:#CC0000,color:#FFF

    style AUTH fill:#FFFFFF,stroke:#5EAA5E,color:#000
    style ROUTES fill:#FFFFFF,stroke:#5EAA5E,color:#000
    style SCORE fill:#FFFFFF,stroke:#5EAA5E,color:#000
    style FWLOAD fill:#FFFFFF,stroke:#5EAA5E,color:#000
    style DA fill:#FFFFFF,stroke:#5EAA5E,color:#000

    style JSON fill:#FFFFFF,stroke:#999999,color:#000
```

### Design Decisions

| Decision | Rationale |
|----------|-----------|
| PostgreSQL normalized storage | Customer and assessment records are stored in relational tables with consistent query patterns and JSONB fields for evolving response payloads. |
| Singleton DB pool (`sqlx::PgPool`) | Reusing one async connection pool avoids repeated connection overhead and supports concurrent GraphQL operations efficiently. |
| Structured query + app tracing | SQL execution is observable with backend tracing, enabling latency troubleshooting for slow reads/writes. |
| `scoring-criteria.json` loaded at startup | Keeps framework scoring logic aligned with repository source-of-truth at runtime. |
| Rust backend (Actix + async-graphql) | Strong typing and performance-focused runtime while preserving the existing GraphQL contract consumed by the frontend. |
| Next.js 15 frontend | App Router SSR, TypeScript-first, React Server Components. |
| Microsoft Entra ID | Required for internal-only access control. |

---

## 3. Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 15, React 19, TypeScript | UI with App Router, SSR |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **Charts** | Recharts | Radar charts, bar charts for scoring |
| **Auth (FE)** | MSAL React (@azure/msal-react) | Microsoft Entra ID login |
| **Backend** | Rust, Actix Web, async-graphql | GraphQL API server |
| **Auth (BE)** | jsonwebtoken + JWKS verification | Token validation |
| **Storage** | PostgreSQL (`sqlx`) | Assessment data persistence and querying |
| **Framework Data** | `scoring-criteria.json` | Copied into `dist/data/` at build time; loaded at startup |

---

## 4. Data Model

```mermaid
erDiagram
    Customer ||--o{ Assessment : "has"
    Assessment ||--|{ SessionProgress : "tracks"
    Assessment ||--o{ AssessmentResponse : "collects"
    Assessment ||--o{ PillarScore : "calculates"
    PillarScore ||--|{ CapabilityScore : "contains"
    CapabilityScore ||--|{ QuestionScore : "details"

    Customer {
        string id PK
        string name
        string industry
        string region
        string contactName
        string contactEmail
        string[] accountTeam
    }

    Assessment {
        string id PK
        string customerId FK
        string status
        string currentSession
        number overallScore
        string overallLevel
    }

    SessionProgress {
        string sessionId PK
        string name
        string status
        string scheduledDate
        string completedDate
    }

    AssessmentResponse {
        string id PK
        string assessmentId FK
        number pillar
        string capabilityId
        string questionId
        string value
    }

    PillarScore {
        number pillar PK
        string name
        number score
        string level
        number completionPct
    }

    CapabilityScore {
        string id PK
        string name
        number weight
        number score
        string level
    }

    QuestionScore {
        string id PK
        number score
        number weight
        string level
    }
```

### 4.1 Customer

```typescript
interface Customer {
  id: string;                    // UUID
  name: string;                  // Organization name
  industry: string;              // Industry vertical
  region: string;                // Geographic region
  accountManager: string;        // Microsoft account owner
  tshirtSize: 'S' | 'M' | 'L' | 'XL';  // Framework T-shirt sizing
  totalDevelopers: number;
  createdAt: string;             // ISO date
  updatedAt: string;
}
```

### 4.2 Assessment

```typescript
interface Assessment {
  id: string;                    // UUID
  customerId: string;            // FK to Customer
  version: string;               // Framework version (e.g., "2.3")
  status: 'draft' | 'in-progress' | 'completed' | 'archived';
  currentSession: number;        // 1-6 (which session is next)
  sessions: SessionProgress[];   // Progress per session
  responses: AssessmentResponse[]; // Customer answers
  scores: PillarScore[];         // Calculated scores
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}
```

### 4.3 Session Progress

```typescript
interface SessionProgress {
  session: number;               // 1-6
  name: string;                  // "Executive Discovery", "P1", etc.
  status: 'not-started' | 'scheduled' | 'in-progress' | 'completed';
  scheduledDate?: string;
  completedDate?: string;
  notes?: string;
}
```

### 4.4 Assessment Response (Customer Answers)

```typescript
interface AssessmentResponse {
  questionId: string;            // e.g., "P1-C1-Q1"
  pillar: number;                // 1, 2, or 3
  capability: string;            // e.g., "C1"
  selectedLevel: number;         // 0-4 (L0-L4)
  evidence?: string;             // Customer-provided evidence
  notes?: string;                // Facilitator notes (internal only)
  answeredAt: string;
}
```

### 4.5 Scoring

```typescript
interface PillarScore {
  pillar: number;                // 1, 2, or 3
  pillarName: string;
  overallScore: number;          // Weighted average (0.0-4.0)
  maturityLevel: string;         // L0-L4 name
  capabilities: CapabilityScore[];
}

interface CapabilityScore {
  id: string;                    // e.g., "C1"
  name: string;
  weight: number;                // 2 or 3
  score: number;                 // Weighted average of question scores (0.0-4.0)
  maturityLevel: string;         // L0-L4 name
  questionScores: QuestionScore[];
}

interface QuestionScore {
  questionId: string;
  weight: number;                // 1.0, 0.8, 0.5, 0.3
  selectedLevel: number;         // 0-4
  weightedScore: number;         // weight * selectedLevel
}
```

---

## 5. Authentication & Authorization

### 5.1 Roles

| Role | Access Level | Description |
|------|-------------|-------------|
| **admin** | Full access | Manage framework, customers, all assessments |
| **facilitator** | Read/write | Conduct assessments, view scoring, manage customers |
| **viewer** | Read-only internal | View assessments and scores (internal Microsoft) |
| **customer** | Limited external | View own assessment progress and scores only |

### 5.2 Access Control Matrix

| Resource | admin | facilitator | viewer | customer |
|----------|-------|-------------|--------|----------|
| Framework reference (strategies, weights) | ✅ | ✅ | ✅ | ❌ |
| Customer list | ✅ | ✅ | ✅ | ❌ |
| Create/edit customer | ✅ | ✅ | ❌ | ❌ |
| All assessments | ✅ | ✅ | ✅ | ❌ |
| Own assessment (scores, progress) | — | — | — | ✅ |
| Internal notes on assessment | ✅ | ✅ | ✅ | ❌ |
| Scoring weights & formulas | ✅ | ✅ | ✅ | ❌ |
| Strategy recommendations | ✅ | ✅ | ✅ | ❌ |
| Submit assessment responses | ✅ | ✅ | ❌ | ✅ |

### 5.3 Auth Flow

```mermaid
sequenceDiagram
    participant U as User / Browser
    participant FE as Next.js Frontend
    participant MSAL as Microsoft Entra ID
    participant BE as Rust Backend
    participant JWKS as JWKS Endpoint

    U->>FE: Navigate to app
    FE->>MSAL: Redirect to login
    MSAL-->>U: Sign-in prompt
    U->>MSAL: Credentials
    MSAL-->>FE: ID token + Access token
    FE->>BE: API request (Bearer token)
    BE->>JWKS: Fetch signing keys (cached)
    JWKS-->>BE: Public keys
    BE->>BE: Validate JWT + extract roles

    alt Internal role (admin / facilitator / viewer)
        BE-->>FE: Full data (including notes, weights, strategies)
    else Customer role
        BE-->>FE: Filtered data (own assessment, no internal info)
    end

    FE-->>U: Render UI
```

### 5.4 Implementation

- **Microsoft Entra ID** (formerly Azure AD) for authentication.
- **App roles** defined in the Entra ID app registration.
- **JWT token validation** on the backend via JWKS verification.
- **Customer access** via a separate Entra ID B2C tenant or guest accounts with the `customer` role.
- **Dev mode** bypasses auth and injects a mock admin user for local development.

---

## 6. API Design

### 6.1 Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| **Customers** |
| GET | `/api/customers` | internal | List all customers |
| POST | `/api/customers` | admin, facilitator | Create customer |
| GET | `/api/customers/:id` | internal | Get customer details |
| PUT | `/api/customers/:id` | admin, facilitator | Update customer |
| DELETE | `/api/customers/:id` | admin | Delete customer |
| **Assessments** |
| GET | `/api/assessments` | internal | List all assessments |
| POST | `/api/assessments` | admin, facilitator | Create assessment for customer |
| GET | `/api/assessments/:id` | internal, customer (own) | Get assessment details |
| PUT | `/api/assessments/:id` | admin, facilitator | Update assessment metadata |
| PATCH | `/api/assessments/:id/session` | admin, facilitator | Update session progress |
| **Responses** |
| POST | `/api/assessments/:id/responses` | admin, facilitator, customer | Submit assessment responses |
| GET | `/api/assessments/:id/responses` | internal, customer (own) | Get responses |
| **Scoring** |
| GET | `/api/assessments/:id/scores` | internal, customer (own, limited) | Get calculated scores |
| POST | `/api/assessments/:id/scores/calculate` | admin, facilitator | Trigger score recalculation |
| **Framework** |
| GET | `/api/framework/pillars` | internal | Get pillars and capabilities |
| GET | `/api/framework/pillars/:id` | internal | Get pillar details with questions |
| GET | `/api/framework/strategies` | internal | Get 7 strategies reference |
| GET | `/api/framework/maturity-levels` | all | Get maturity level definitions |

### 6.2 Response Format

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2026-02-23T10:00:00Z",
    "version": "1.0"
  }
}
```

---

## 7. Scoring Engine

### 7.1 Calculation Pipeline

```mermaid
flowchart LR
    R["Assessment<br/>Responses"] --> Q["Question<br/>Scores"]
    Q --> C["Capability<br/>Scores"]
    C --> P["Pillar<br/>Scores"]
    P --> O["Overall<br/>Score"]
    O --> M["Maturity<br/>Level"]

    Q ---|"weight × value"| C
    C ---|"SUMPRODUCT / SUM"| P
    P ---|"SUMPRODUCT / SUM"| O
    O ---|"threshold map"| M

    style R fill:#CCCCCC,stroke:#999999,color:#000
    style Q fill:#FFFFFF,stroke:#999999,color:#000
    style C fill:#87CEEB,stroke:#5BA3CC,color:#000
    style P fill:#87CEEB,stroke:#5BA3CC,color:#000
    style O fill:#90EE90,stroke:#5EAA5E,color:#000
    style M fill:#90EE90,stroke:#5EAA5E,color:#000
```

### 7.2 Formula

The scoring engine implements the official framework formula:

```
Capability Score = SUMPRODUCT(question_scores × question_weights) / SUM(question_weights)
Pillar Score     = SUMPRODUCT(capability_scores × capability_weights) / SUM(capability_weights)
Overall Score    = SUMPRODUCT(pillar_scores × pillar_weights) / SUM(pillar_weights)
```

Where:
- `question_score` = selected level (0–4)
- `question_weight` = 1.0, 0.8, 0.5, or 0.3
- `capability_weight` = 2 (medium) or 3 (high)

### 7.3 Maturity Level Mapping

```mermaid
block-beta
    columns 5
    L0["L0\nTraditional\n0.0 – 0.4"]
    L1["L1\nAI-Assisted\n0.5 – 1.4"]
    L2["L2\nAI-Enhanced\n1.5 – 2.4"]
    L3["L3\nAI-Optimized\n2.5 – 3.4"]
    L4["L4\nAgentic\n3.5 – 4.0"]

    style L0 fill:#CCCCCC,stroke:#999999,color:#000
    style L1 fill:#FFFFFF,stroke:#87CEEB,color:#000
    style L2 fill:#87CEEB,stroke:#5BA3CC,color:#000
    style L3 fill:#90EE90,stroke:#5EAA5E,color:#000
    style L4 fill:#FF3333,stroke:#CC0000,color:#FFF
```

| Score Range | Level | Name |
|-------------|-------|------|
| 0.0 – 0.4 | L0 | Traditional |
| 0.5 – 1.4 | L1 | AI-Assisted |
| 1.5 – 2.4 | L2 | AI-Enhanced |
| 2.5 – 3.4 | L3 | AI-Optimized |
| 3.5 – 4.0 | L4 | Agentic/Autonomous |

### 7.4 Partial Scoring

- Scores are calculated even when not all questions are answered.
- Unanswered questions are excluded from the SUMPRODUCT (not counted as 0).
- The UI shows a "completion %" alongside the score to indicate confidence.

---

## 8. Frontend Structure

### 8.1 Pages

| Route | Page | Access | Description |
|-------|------|--------|-------------|
| `/` | Dashboard | internal | Overview: active assessments, recent scores, pipeline |
| `/customers` | Customer List | internal | Browse and manage customers |
| `/customers/[id]` | Customer Detail | internal | Customer profile + their assessments |
| `/assessments` | Assessment List | internal | All assessments with filters |
| `/assessments/[id]` | Assessment Detail | internal | Full assessment with session tracker, responses, scores |
| `/assessments/[id]/pillar/[n]` | Pillar Assessment | internal + customer | Answer questions for a specific pillar |
| `/framework` | Framework Reference | internal | Pillars, capabilities, strategies (read-only reference) |
| `/portal` | Customer Portal | customer | Customer-facing view of their assessment |

### 8.2 Key Components

| Component | Purpose |
|-----------|---------|
| `SessionTracker` | Visual progress bar showing sessions 1-6 status |
| `PillarCard` | Summary card for a pillar with score, level, and progress |
| `CapabilityForm` | Question-by-question form for a capability with level selection |
| `ScoreRadar` | Radar chart showing capability scores within a pillar |
| `MaturityBadge` | Color-coded badge showing L0-L4 with level name |
| `ProgressBar` | Shows assessment completion percentage |

---

## 9. Deployment

### 9.1 Running Locally

PostgreSQL can run locally via Docker for development, while Azure infrastructure can still provide managed services via `azd`. The `postprovision` hook (`scripts/postprovision.ps1` / `.sh`) writes environment settings into `app/src/backend-rust/.env`.

#### Prerequisites

- Node.js 20 LTS
- Azure CLI (`az`)
- Azure Developer CLI (`azd`) — [install](https://learn.microsoft.com/azure/developer/azure-developer-cli/install-azd)
- An Azure subscription

#### Step 1 — Provision Azure infrastructure

```bash
# Authenticate
az login
azd auth login

# Create a new environment and provision all resources.
# This creates: App Service plan, two App Services,
# Log Analytics workspace, and Application Insights.
azd provision
```

When `azd provision` completes the `postprovision` hook runs automatically and writes `app/src/backend-rust/.env` with provisioned environment variables.

> **Optional** — pass Entra ID values before provisioning to enable real auth:
> ```bash
> azd env set AZURE_AD_TENANT_ID  <your-tenant-id>
> azd env set AZURE_AD_CLIENT_ID  <your-backend-app-reg-client-id>
> azd provision
> ```
> Without these, `NODE_ENV=development` bypasses JWT validation and injects a mock admin user.

#### Step 2 — Start PostgreSQL and the backend

```bash
cd app/src/backend-rust
docker compose up -d postgres
cargo run       # http://localhost:3001
                # GraphiQL/Sandbox: http://localhost:3001/graphql
```

#### Step 3 — Configure and start the frontend

```bash
cd app/src/frontend
cp .env.example .env.local
# No changes needed — NEXT_PUBLIC_DEV_MODE=true skips MSAL auth
npm install
npm run dev     # http://localhost:3000
```

#### Regenerating `.env` after re-provisioning

If you reprovision and the connection string changes, re-run the hook manually:

```bash
# Windows
pwsh scripts/postprovision.ps1

# Linux / macOS
sh scripts/postprovision.sh
```

### 9.2 Azure (Full Deploy)

```mermaid
flowchart TD
    USERS["Users<br/>(Browser)"] --> AFD["Azure Front Door<br/>(CDN + WAF)"]
    AFD --> SWA["Azure Static Web Apps<br/>Next.js Frontend"]
    AFD --> APP["Azure App Service<br/>Rust GraphQL API"]
    APP --> PG[("Azure Database for PostgreSQL")]
    APP --> ENTRA["Microsoft<br/>Entra ID"]
    SWA --> ENTRA

    style USERS fill:#FFFFFF,stroke:#999999,color:#000
    style AFD fill:#CCCCCC,stroke:#999999,color:#000
    style SWA fill:#87CEEB,stroke:#5BA3CC,color:#000
    style APP fill:#90EE90,stroke:#5EAA5E,color:#000
    style PG fill:#FFFFFF,stroke:#5BA3CC,color:#000
    style ENTRA fill:#FF3333,stroke:#CC0000,color:#FFF
```

| Component | Azure Service | Notes |
|-----------|--------------|-------|
| Frontend | Azure Static Web Apps | Next.js SSR support |
| Backend | Azure App Service | Rust GraphQL API |
| Database | Azure Database for PostgreSQL | Assessment and customer persistence |
| Auth | Microsoft Entra ID | App registration |
| CDN | Azure Front Door | Global distribution |
