# Backend Migration Plan: TypeScript/Cosmos DB → Rust/PostgreSQL

> **Version:** 1.0  
> **Date:** February 2026  
> **Status:** Draft  
> **Estimated Duration:** 10–14 weeks (2 developers)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Current State](#2-current-state)
3. [Target State](#3-target-state)
4. [Migration Scope & Boundaries](#4-migration-scope--boundaries)
5. [Technology Choices](#5-technology-choices)
6. [Database Migration](#6-database-migration)
7. [Backend Rewrite](#7-backend-rewrite)
8. [Authentication Migration](#8-authentication-migration)
9. [Frontend Integration Changes](#9-frontend-integration-changes)
10. [Infrastructure & Deployment Changes](#10-infrastructure--deployment-changes)
11. [Migration Phases](#11-migration-phases)
12. [Risk Assessment & Mitigations](#12-risk-assessment--mitigations)
13. [Testing Strategy](#13-testing-strategy)
14. [Rollback Plan](#14-rollback-plan)
15. [Appendix: File-by-File Mapping](#appendix-file-by-file-mapping)

---

## 1. Executive Summary

This plan migrates the AI Maturity Framework backend from **Express.js 5 (TypeScript) + Azure Cosmos DB NoSQL** to **Rust (Actix Web) + Azure Database for PostgreSQL Flexible Server**.

### Why Migrate?

| Dimension | Current (TypeScript/Cosmos DB) | Target (Rust/PostgreSQL) |
|-----------|-------------------------------|--------------------------|
| **Runtime performance** | V8 JIT, single-threaded event loop | Native compiled, multi-threaded, zero-cost abstractions |
| **Memory footprint** | ~80–150 MB per Node.js instance | ~5–20 MB per binary |
| **Type safety** | TypeScript (compile-time only, erased at runtime) | Rust ownership model (compile-time + runtime guarantees) |
| **Data model fit** | Document-oriented (flexible but unstructured) | Relational (structured, strong referential integrity, ACID) |
| **Query flexibility** | Limited joins, cross-partition scans for assessments-by-id | Full SQL: JOINs, aggregates, window functions, CTEs |
| **Cost model** | RU-based (unpredictable at scale) | vCore-based (predictable) |
| **Operational complexity** | Partition key design, cross-partition query tuning | Standard relational DB administration |

### What Does NOT Change

- **Frontend** — Next.js 15 / React 19 / Tailwind CSS 4 remain unchanged.
- **GraphQL API contract** — All queries, mutations, types, and response shapes stay identical.
- **Authentication** — Microsoft Entra ID with JWKS-based JWT validation.
- **Scoring engine logic** — SUMPRODUCT formula and maturity level thresholds are reimplemented in Rust with identical behavior.
- **Framework data** — `scoring-criteria.json` continues to be the source of truth, loaded at startup.

---

## 2. Current State

### 2.1 Backend Architecture

```
app/src/backend/
├── package.json          # Express.js 5, @azure/cosmos ^4.3, GraphQL, JWT
├── tsconfig.json         # TypeScript 5.7, ES2022, NodeNext modules
└── src/
    ├── index.ts          # Entry: Express + GraphQL endpoint + Cosmos init
    ├── config/index.ts   # Env-var config (Cosmos connection string, Entra ID, etc.)
    ├── graphql/schema.ts # 583-line GraphQL schema + resolvers (primary API)
    ├── middleware/auth.ts # Entra ID JWT validation via JWKS
    ├── routes/           # Legacy REST routes (NOT MOUNTED — use JSON file store)
    │   ├── assessments.ts
    │   ├── customers.ts
    │   └── framework.ts
    ├── services/
    │   ├── cosmos-store.ts     # Cosmos DB client (singleton, retry, diagnostics)
    │   ├── framework-data.ts   # scoring-criteria.json loader + capability reference
    │   ├── scoring-engine.ts   # SUMPRODUCT calculation + maturity level mapping
    │   └── store.ts            # Local JSON file store (dev fallback, legacy)
    └── types/index.ts    # All shared interfaces + DTOs
```

### 2.2 Key Data Characteristics

| Container | Partition Key | Typical Record Size | Estimated Volume |
|-----------|--------------|---------------------|------------------|
| `customers` | `/id` | ~1 KB | < 500 records |
| `assessments` | `/customerId` | ~10–50 KB (with embedded responses/scores) | < 2,000 records |

### 2.3 Active API Surface (GraphQL Only)

**Queries (9):** `health`, `customers`, `customer(id)`, `assessments`, `assessment(id)`, `assessmentScores(id)`, `frameworkPillars`, `frameworkStrategies`, `maturityLevels`

**Mutations (4):** `createCustomer`, `createAssessment`, `updateAssessmentSession`, `calculateAssessmentScores`

### 2.4 Cosmos DB Patterns in Use

| Pattern | Location | Migration Impact |
|---------|----------|-----------------|
| Singleton `CosmosClient` | `cosmos-store.ts` | Replace with connection pool (`sqlx::PgPool`) |
| Point read by id + partition key | `findById(customers)` | `SELECT * FROM customers WHERE id = $1` |
| Cross-partition query by id | `findAssessmentById` | `SELECT * FROM assessments WHERE id = $1` (standard query) |
| Partition-scoped query | `readAssessmentsByCustomer` | `SELECT * FROM assessments WHERE customer_id = $1` |
| Upsert (insert or replace) | `upsert` | `INSERT ... ON CONFLICT (id) DO UPDATE` |
| Delete by id + partition key | `remove` | `DELETE FROM ... WHERE id = $1` |
| Retry on 429 with back-off | Retry policy | Not needed; PostgreSQL uses connection pooling |
| Diagnostic logging for slow queries | > 200 ms threshold | PostgreSQL `log_min_duration_statement` + app-level tracing |

---

## 3. Target State

### 3.1 Target Architecture

```mermaid
flowchart TD
    subgraph FE["Frontend — Next.js 15 App Router (unchanged)"]
        DASH["Dashboard"] 
        PORTAL["Customer Portal"]
    end

    MSAL["MSAL Auth<br/>(Entra ID)"]

    subgraph BE["Backend — Rust (Actix Web)"]
        direction LR
        AUTH["Auth<br/>Middleware"]
        GQL["GraphQL<br/>(async-graphql)"]
        SCORE["Scoring<br/>Engine"]
        FWLOAD["Framework<br/>Data Loader"]
        DA["Data Access<br/>(sqlx)"]
    end

    subgraph STORE["Storage"]
        PG[("Azure PostgreSQL<br/>Flexible Server")]
    end

    FE --- MSAL
    MSAL -->|GraphQL over HTTP| BE
    BE --- STORE
```

### 3.2 New Project Structure

```
app/src/backend-rust/     # Rust workspace root
├── Cargo.toml            # Workspace manifest
├── Cargo.lock
├── .env                  # Local dev env vars (auto-generated by postprovision)
├── migrations/           # sqlx migrations
│   ├── 001_create_customers.sql
│   ├── 002_create_assessments.sql
│   ├── 003_create_sessions.sql
│   ├── 004_create_responses.sql
│   └── 005_create_scores.sql
└── src/
    ├── main.rs           # Entry: Actix Web server + GraphQL endpoint
    ├── config.rs         # Env-var configuration (dotenvy)
    ├── db/
    │   ├── mod.rs        # PgPool initialization
    │   ├── customers.rs  # Customer CRUD queries
    │   ├── assessments.rs# Assessment CRUD queries
    │   └── migrations.rs # Migration runner
    ├── graphql/
    │   ├── mod.rs        # Schema builder
    │   ├── query.rs      # All query resolvers
    │   └── mutation.rs   # All mutation resolvers
    ├── auth/
    │   ├── mod.rs        # JWT validation middleware
    │   └── jwks.rs       # JWKS key fetching + caching
    ├── scoring/
    │   ├── engine.rs     # SUMPRODUCT calculation
    │   └── framework.rs  # scoring-criteria.json loader
    ├── models/
    │   ├── mod.rs
    │   ├── customer.rs   # Customer struct + sqlx FromRow
    │   ├── assessment.rs # Assessment struct + related types
    │   └── framework.rs  # Framework data types (deserialized from JSON)
    └── errors.rs         # Unified error types → GraphQL errors
```

---

## 4. Migration Scope & Boundaries

### In Scope

| Item | Description |
|------|-------------|
| **Cosmos DB → PostgreSQL** | Schema design, data migration, all queries |
| **TypeScript → Rust** | Full backend rewrite (entry, config, auth, GraphQL, scoring, data access) |
| **azure.yaml** | Update `language: js` → Docker container for Rust binary |
| **postprovision scripts** | Write PostgreSQL connection string instead of Cosmos DB |
| **.infra/ (Bicep/Terraform)** | Replace Cosmos DB module with PostgreSQL Flexible Server |
| **Legacy REST routes** | Dropped entirely (already unmounted) |
| **Legacy JSON file store** | Dropped entirely (replaced by PostgreSQL for all environments) |

### Out of Scope

| Item | Reason |
|------|--------|
| Frontend changes | API contract (GraphQL schema) stays identical |
| Auth provider changes | Still Microsoft Entra ID; only the JWT validation library changes |
| Scoring formula changes | Identical SUMPRODUCT logic reimplemented in Rust |
| Framework data model changes | `scoring-criteria.json` schema is unchanged |
| CI/CD pipeline changes | Handled as follow-up (build step changes from `npm` to `cargo`) |

---

## 5. Technology Choices

### 5.1 Rust Crate Selection

| Purpose | Crate | Rationale |
|---------|-------|-----------|
| Web framework | [`actix-web`](https://crates.io/crates/actix-web) 4.x | Production-proven, high performance, async, excellent middleware support |
| GraphQL | [`async-graphql`](https://crates.io/crates/async-graphql) 7.x | #1 Rust GraphQL library; derive macros reduce boilerplate; built-in playground |
| GraphQL integration | [`async-graphql-actix-web`](https://crates.io/crates/async-graphql-actix-web) | Actix Web integration for async-graphql |
| PostgreSQL driver | [`sqlx`](https://crates.io/crates/sqlx) 0.8.x | Compile-time query checking, async, pure Rust, built-in migrations |
| JWT validation | [`jsonwebtoken`](https://crates.io/crates/jsonwebtoken) 9.x | Decode + validate Entra ID JWTs |
| JWKS fetching | [`reqwest`](https://crates.io/crates/reqwest) | HTTP client for JWKS endpoint |
| Configuration | [`dotenvy`](https://crates.io/crates/dotenvy) | `.env` file loading (replaces `dotenv` npm package) |
| Serialization | [`serde`](https://crates.io/crates/serde) + [`serde_json`](https://crates.io/crates/serde_json) | JSON serialization/deserialization |
| UUID generation | [`uuid`](https://crates.io/crates/uuid) | v4 UUID generation (same as current `uuid` npm package) |
| Logging | [`tracing`](https://crates.io/crates/tracing) + [`tracing-subscriber`](https://crates.io/crates/tracing-subscriber) | Structured logging with span support |
| Date/time | [`chrono`](https://crates.io/crates/chrono) | ISO 8601 date handling |
| CORS | [`actix-cors`](https://crates.io/crates/actix-cors) | CORS middleware (replaces `cors` npm package) |

### 5.2 Rust Toolchain Requirements

- **Rust stable** (1.77+)
- **cargo** (included with rustup)
- **sqlx-cli** for running migrations: `cargo install sqlx-cli --features postgres`

---

## 6. Database Migration

### 6.1 Schema Design

The Cosmos DB document model embeds `sessions`, `responses`, and `scores` inside each `Assessment` document. PostgreSQL normalizes these into separate tables with foreign keys.

```sql
-- 001_create_customers.sql
CREATE TABLE customers (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT NOT NULL,
    industry    TEXT NOT NULL DEFAULT '',
    region      TEXT NOT NULL DEFAULT '',
    account_manager TEXT NOT NULL DEFAULT '',
    tshirt_size TEXT NOT NULL DEFAULT 'M'
        CHECK (tshirt_size IN ('S', 'M', 'L', 'XL')),
    total_developers INTEGER NOT NULL DEFAULT 0,
    contact_name  TEXT,
    contact_email TEXT,
    account_team  TEXT[] DEFAULT '{}',
    notes       TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_customers_name ON customers (name);
CREATE INDEX idx_customers_region ON customers (region);

-- 002_create_assessments.sql
CREATE TABLE assessments (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    version     TEXT NOT NULL DEFAULT '2.3',
    status      TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'in-progress', 'completed', 'archived')),
    current_session INTEGER NOT NULL DEFAULT 1 CHECK (current_session BETWEEN 1 AND 6),
    overall_score   DOUBLE PRECISION,
    overall_level   TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE INDEX idx_assessments_customer ON assessments (customer_id);
CREATE INDEX idx_assessments_status ON assessments (status);

-- 003_create_sessions.sql
CREATE TABLE session_progress (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id   UUID NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    session         INTEGER NOT NULL CHECK (session BETWEEN 1 AND 6),
    name            TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'not-started'
        CHECK (status IN ('not-started', 'scheduled', 'in-progress', 'completed')),
    scheduled_date  TIMESTAMPTZ,
    completed_date  TIMESTAMPTZ,
    notes           TEXT,
    UNIQUE (assessment_id, session)
);

CREATE INDEX idx_sessions_assessment ON session_progress (assessment_id);

-- 004_create_responses.sql
CREATE TABLE assessment_responses (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id   UUID NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    question_id     TEXT NOT NULL,       -- e.g., "P1-C1-Q1"
    pillar          INTEGER NOT NULL CHECK (pillar BETWEEN 1 AND 3),
    capability      TEXT NOT NULL,       -- e.g., "C1"
    selected_level  INTEGER NOT NULL CHECK (selected_level BETWEEN 0 AND 4),
    evidence        TEXT,
    notes           TEXT,
    answered_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (assessment_id, question_id)  -- one answer per question per assessment
);

CREATE INDEX idx_responses_assessment ON assessment_responses (assessment_id);
CREATE INDEX idx_responses_pillar ON assessment_responses (assessment_id, pillar);

-- 005_create_scores.sql
CREATE TABLE pillar_scores (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id   UUID NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    pillar          INTEGER NOT NULL CHECK (pillar BETWEEN 1 AND 3),
    pillar_name     TEXT NOT NULL,
    overall_score   DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    maturity_level  TEXT NOT NULL DEFAULT 'L0',
    maturity_name   TEXT NOT NULL DEFAULT 'Traditional',
    completion_pct  DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    UNIQUE (assessment_id, pillar)
);

CREATE TABLE capability_scores (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pillar_score_id UUID NOT NULL REFERENCES pillar_scores(id) ON DELETE CASCADE,
    capability_id   TEXT NOT NULL,       -- e.g., "C1"
    name            TEXT NOT NULL,
    weight          INTEGER NOT NULL DEFAULT 2,
    score           DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    maturity_level  TEXT NOT NULL DEFAULT 'L0',
    maturity_name   TEXT NOT NULL DEFAULT 'Traditional',
    answered_questions INTEGER NOT NULL DEFAULT 0,
    total_questions    INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX idx_cap_scores_pillar ON capability_scores (pillar_score_id);

CREATE TABLE question_scores (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    capability_score_id UUID NOT NULL REFERENCES capability_scores(id) ON DELETE CASCADE,
    question_id         TEXT NOT NULL,
    weight              DOUBLE PRECISION NOT NULL,
    selected_level      INTEGER NOT NULL,
    weighted_score      DOUBLE PRECISION NOT NULL
);

CREATE INDEX idx_q_scores_capability ON question_scores (capability_score_id);
```

### 6.2 Data Model Mapping (Cosmos DB → PostgreSQL)

| Cosmos DB Concept | PostgreSQL Equivalent |
|-------------------|-----------------------|
| `customers` container (partition key `/id`) | `customers` table (PK `id UUID`) |
| `assessments` container (partition key `/customerId`) | `assessments` table (FK `customer_id` + index) |
| Embedded `sessions[]` array | `session_progress` table (FK `assessment_id`) |
| Embedded `responses[]` array | `assessment_responses` table (FK `assessment_id`) |
| Embedded `scores[]` array | `pillar_scores` → `capability_scores` → `question_scores` (normalized) |
| Point read `item(id, id).read()` | `SELECT ... WHERE id = $1` |
| Cross-partition query `WHERE c.id = @id` | `SELECT ... WHERE id = $1` (standard indexed query) |
| Partition-scoped `WHERE c.customerId = @cid` | `SELECT ... WHERE customer_id = $1` (indexed) |
| Upsert | `INSERT ... ON CONFLICT (id) DO UPDATE SET ...` |
| `createIfNotExists` (auto-create containers) | `sqlx migrate run` (applied at startup or CI) |

### 6.3 Data Migration Script

For existing Cosmos DB data (if any), a one-time migration script extracts documents and inserts into PostgreSQL:

```rust
// migration tool: tools/cosmos-to-postgres/src/main.rs
// 1. Connect to Cosmos DB, read all customers
// 2. Insert into PostgreSQL customers table
// 3. Read all assessments from Cosmos DB
// 4. For each assessment:
//    a. Insert assessment row
//    b. Insert session_progress rows (from embedded sessions[])
//    c. Insert assessment_responses rows (from embedded responses[])
//    d. Insert pillar_scores + capability_scores + question_scores (from embedded scores[])
```

Alternatively, export Cosmos DB data as JSON and use a Python/Node.js script to transform and load:

```bash
# Export from Cosmos DB
az cosmosdb sql container ... --query "SELECT * FROM c" > customers.json
az cosmosdb sql container ... --query "SELECT * FROM c" > assessments.json

# Transform and load (Python)
python tools/migrate_cosmos_to_pg.py --customers customers.json --assessments assessments.json
```

> **Note:** Given the low volume (< 500 customers, < 2,000 assessments), a manual export/import is feasible and a full automated pipeline is optional.

---

## 7. Backend Rewrite

### 7.1 Module-by-Module Mapping

| Current (TypeScript) | Target (Rust) | Notes |
|----------------------|---------------|-------|
| `src/index.ts` | `src/main.rs` | Actix Web server, PgPool init, GraphQL endpoint mount |
| `src/config/index.ts` | `src/config.rs` | `dotenvy` + struct with typed fields |
| `src/graphql/schema.ts` | `src/graphql/{mod,query,mutation}.rs` | `async-graphql` derive macros; same schema shape |
| `src/middleware/auth.ts` | `src/auth/{mod,jwks}.rs` | Actix middleware extractor for `AuthUser` |
| `src/services/cosmos-store.ts` | `src/db/{mod,customers,assessments}.rs` | `sqlx` queries with `PgPool` |
| `src/services/scoring-engine.ts` | `src/scoring/engine.rs` | Pure Rust math, identical formula |
| `src/services/framework-data.ts` | `src/scoring/framework.rs` | `serde_json` deserialization, `once_cell` caching |
| `src/services/store.ts` | **(deleted)** | Legacy JSON file store, not needed |
| `src/routes/*.ts` | **(deleted)** | Legacy REST routes, not mounted in current app |
| `src/types/index.ts` | `src/models/*.rs` | Rust structs with `serde` + `sqlx::FromRow` derives |

### 7.2 Key Implementation Details

#### Entry Point (`main.rs`)

```rust
use actix_web::{web, App, HttpServer, middleware};
use actix_cors::Cors;
use async_graphql_actix_web::{GraphQLRequest, GraphQLResponse};
use sqlx::postgres::PgPoolOptions;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    dotenvy::dotenv().ok();
    tracing_subscriber::init();

    let config = Config::from_env();
    let pool = PgPoolOptions::new()
        .max_connections(20)
        .connect(&config.database_url)
        .await
        .expect("Failed to connect to PostgreSQL");

    // Run migrations
    sqlx::migrate!("./migrations").run(&pool).await.unwrap();

    // Load framework data
    let framework = load_framework_data(&config.framework_data_path);

    // Build GraphQL schema
    let schema = build_schema(pool.clone(), framework);

    HttpServer::new(move || {
        App::new()
            .wrap(Cors::permissive()) // Configure per config.frontend_url
            .wrap(middleware::Logger::default())
            .app_data(web::Data::new(schema.clone()))
            .route("/health", web::get().to(health))
            .route("/graphql", web::post().to(graphql_handler))
            .route("/graphql", web::get().to(graphql_playground))
    })
    .bind(("0.0.0.0", config.port))?
    .run()
    .await
}
```

#### GraphQL Schema (async-graphql)

The existing GraphQL type names, field names, and query/mutation signatures are preserved exactly to maintain frontend compatibility:

```rust
use async_graphql::*;

#[derive(SimpleObject)]
struct Customer {
    id: String,
    name: String,
    industry: String,
    region: String,
    account_manager: String,
    tshirt_size: String,
    total_developers: i32,
    contact_name: Option<String>,
    contact_email: Option<String>,
    account_team: Vec<String>,
    notes: Option<String>,
    created_at: String,
    updated_at: String,
}

struct QueryRoot;

#[Object]
impl QueryRoot {
    async fn health(&self, ctx: &Context<'_>) -> Health { /* ... */ }
    async fn customers(&self, ctx: &Context<'_>) -> Result<Vec<Customer>> { /* ... */ }
    async fn customer(&self, ctx: &Context<'_>, id: String) -> Result<Option<Customer>> { /* ... */ }
    // ... all 9 queries
}

struct MutationRoot;

#[Object]
impl MutationRoot {
    async fn create_customer(&self, ctx: &Context<'_>, input: CreateCustomerInput) -> Result<Customer> { /* ... */ }
    // ... all 4 mutations
}
```

#### Scoring Engine (Pure Rust)

```rust
/// Identical to the TypeScript implementation:
/// Capability Score = SUMPRODUCT(q_scores × q_weights) / SUM(q_weights)
pub fn calculate_capability_score(responses: &[Response], questions: &[Question]) -> f64 {
    let (sum_product, sum_weights) = responses.iter()
        .filter_map(|r| {
            questions.iter().find(|q| q.id == r.question_id).map(|q| {
                (r.selected_level as f64 * q.weight, q.weight)
            })
        })
        .fold((0.0, 0.0), |(sp, sw), (p, w)| (sp + p, sw + w));

    if sum_weights == 0.0 { 0.0 } else { sum_product / sum_weights }
}
```

#### Authentication Middleware

```rust
use actix_web::{FromRequest, HttpRequest, dev::Payload};
use jsonwebtoken::{decode, DecodingKey, Validation, Algorithm};

pub struct AuthUser {
    pub oid: String,
    pub email: String,
    pub name: String,
    pub roles: Vec<String>,
}

impl FromRequest for AuthUser {
    // In dev mode: return mock admin user
    // In production: extract Bearer token, fetch JWKS, validate JWT, extract claims
}
```

### 7.3 Dropped Components

| Component | Reason |
|-----------|--------|
| `services/store.ts` (JSON file store) | Legacy fallback; PostgreSQL serves all environments |
| `routes/assessments.ts` (REST) | Never mounted; GraphQL is the sole API |
| `routes/customers.ts` (REST) | Never mounted |
| `routes/framework.ts` (REST) | Never mounted |
| Duplicate `STRATEGIES` array | Consolidated into a single `framework.rs` constant |
| `@azure/cosmos` SDK | Replaced by `sqlx` with PostgreSQL |
| `express-graphql` | Replaced by `async-graphql-actix-web` |
| `helmet` | Actix Web has built-in security headers + `actix-web-security-headers` |
| `morgan` | Replaced by `actix-web::middleware::Logger` + `tracing` |

---

## 8. Authentication Migration

| Aspect | Current (TypeScript) | Target (Rust) |
|--------|----------------------|---------------|
| JWT library | `jsonwebtoken` (npm) | `jsonwebtoken` (crate) |
| JWKS fetch | `jwks-rsa` (npm) | `reqwest` + manual key caching |
| JWKS URI | `https://login.microsoftonline.com/{tenant}/discovery/v2.0/keys` | Same URI |
| Dev bypass | `NODE_ENV=development` → mock admin | `APP_ENV=development` → mock admin |
| Role extraction | `token.roles` claim → `AuthUser.roles` | Same JWT claim structure |
| Middleware pattern | Express middleware + `req.user` | Actix extractor `web::ReqData<AuthUser>` |

**No changes to Entra ID app registration, redirect URIs, or frontend MSAL configuration.**

---

## 9. Frontend Integration Changes

### 9.1 Changes Required

| File | Change | Reason |
|------|--------|--------|
| `frontend/.env.example` | Update `NEXT_PUBLIC_API_URL` port if changed | Backend port may change (3001 → 8080) |
| `frontend/next.config.ts` | Update rewrite destination port | Same |
| `frontend/src/lib/api.ts` | **No change** | GraphQL endpoint path `/graphql` stays the same |
| `frontend/src/lib/auth.ts` | **No change** | MSAL config is unchanged |

### 9.2 API Contract Compatibility

The frontend communicates exclusively via GraphQL (`POST /graphql`). As long as the Rust backend exposes the **identical GraphQL schema** (same type names, field names, query/mutation signatures, and response envelope), the frontend requires **zero code changes** beyond the API URL port.

**Verification approach:** Export the current GraphQL SDL from the TypeScript backend and use it as the reference schema that the Rust `async-graphql` implementation must match exactly.

```bash
# Extract current schema (run against TypeScript backend)
curl -s http://localhost:3001/graphql -H 'Content-Type: application/json' \
  -d '{"query":"{ __schema { types { name fields { name type { name kind ofType { name } } } } } }"}' \
  > schema-reference.json
```

---

## 10. Infrastructure & Deployment Changes

### 10.1 azure.yaml Changes

```yaml
# BEFORE
services:
  backend:
    project: app/src/backend
    language: js
    host: appservice

# AFTER
services:
  backend:
        project: app/src/backend-rust
        language: docker
        host: appservice
    docker:
            path: app/src/backend-rust/Dockerfile
```

### 10.2 Dockerfile for Rust Backend

```dockerfile
# Build stage
FROM rust:1.77-bookworm AS builder
WORKDIR /app
COPY Cargo.toml Cargo.lock ./
COPY src/ ./src/
COPY migrations/ ./migrations/
RUN cargo build --release

# Runtime stage
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=builder /app/target/release/ai-maturity-backend /usr/local/bin/
COPY --from=builder /app/migrations/ /app/migrations/
COPY src/data/scoring-criteria.json /app/data/scoring-criteria.json
EXPOSE 8080
CMD ["ai-maturity-backend"]
```

### 10.3 Infrastructure Changes (.infra/)

| Resource | Action |
|----------|--------|
| Azure Cosmos DB account | **Remove** — delete Bicep/Terraform module |
| Azure Database for PostgreSQL Flexible Server | **Add** — new Bicep/Terraform module |
| App Service (backend) | **Replace** with Container Apps (or keep App Service with custom container) |
| App Service (frontend) | **No change** |
| Application Insights | **No change** |
| Log Analytics | **No change** |

**PostgreSQL Flexible Server configuration:**

| Setting | Value |
|---------|-------|
| SKU | Burstable B1ms (dev) / General Purpose D2s_v3 (prod) |
| Storage | 32 GB (expandable) |
| PostgreSQL version | 16 |
| High availability | Zone-redundant (production) |
| Authentication | Microsoft Entra ID (passwordless) + connection string fallback |
| Firewall | Allow Azure services + dev IP |
| SSL | Required |

### 10.4 postprovision Script Changes

Update `scripts/postprovision.ps1` and `scripts/postprovision.sh` to write **PostgreSQL** connection string instead of Cosmos DB:

```powershell
# BEFORE
$cosmosConnectionString = Get-AzdValue 'COSMOS_DB_CONNECTION_STRING'

# AFTER
$pgHost     = Get-AzdValue 'POSTGRES_HOST'
$pgDatabase = Get-AzdValue 'POSTGRES_DATABASE'
$pgUser     = Get-AzdValue 'POSTGRES_USER'
$pgPassword = Get-AzdValue 'POSTGRES_PASSWORD'
$databaseUrl = "postgresql://${pgUser}:${pgPassword}@${pgHost}:5432/${pgDatabase}?sslmode=require"
```

New `.env` template:

```env
# Server
PORT=8080
APP_ENV=development

# Microsoft Entra ID
AZURE_AD_TENANT_ID=...
AZURE_AD_CLIENT_ID=...

# CORS
FRONTEND_URL=http://localhost:3000

# PostgreSQL
DATABASE_URL=postgresql://user:pass@localhost:5432/ai_maturity_db?sslmode=prefer

# Application Insights
APPLICATIONINSIGHTS_CONNECTION_STRING=...
```

---

## 11. Migration Phases

### Phase 0: Preparation (Week 1)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Export current GraphQL SDL as reference | Dev | `schema-reference.graphql` |
| Set up Rust project scaffold (`cargo init`) | Dev | Compiling empty project |
| Set up local PostgreSQL (Docker) | Dev | `docker-compose.yml` with PostgreSQL 16 |
| Write SQL migration files | Dev | `migrations/001–005_*.sql` |
| Create integration test suite against current TypeScript backend | QA | Test scripts that validate all 13 GraphQL operations |

### Phase 1: Data Layer (Weeks 2–3)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Implement `config.rs` | Dev | Env-var loading with validation |
| Implement `db/mod.rs` (PgPool) | Dev | Connection pool initialization |
| Implement `models/*.rs` | Dev | All domain structs with `serde` + `sqlx::FromRow` |
| Implement `db/customers.rs` | Dev | CRUD operations for customers |
| Implement `db/assessments.rs` | Dev | CRUD + scoped queries for assessments, sessions, responses, scores |
| Unit tests for all DB operations | Dev | Green test suite against local PostgreSQL |

### Phase 2: Business Logic (Weeks 4–5)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Implement `scoring/framework.rs` | Dev | `scoring-criteria.json` loader with caching |
| Implement `scoring/engine.rs` | Dev | SUMPRODUCT calculation, maturity level mapping |
| Port `CAPABILITY_REFERENCE` constant | Dev | All 28 capabilities with weights |
| Port `STRATEGIES` constant | Dev | All 7 strategies data |
| Unit tests for scoring engine | Dev | Parity tests vs TypeScript implementation |

### Phase 3: API Layer (Weeks 6–8)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Implement `auth/mod.rs` + `auth/jwks.rs` | Dev | JWT validation middleware with dev bypass |
| Implement `graphql/query.rs` (9 queries) | Dev | All queries matching reference SDL |
| Implement `graphql/mutation.rs` (4 mutations) | Dev | All mutations matching reference SDL |
| Implement `main.rs` (Actix Web server) | Dev | Server starts, health endpoint works |
| SDL comparison test | Dev | Verify schema matches reference exactly |
| Run integration test suite against Rust backend | QA | All 13 operations pass |

### Phase 4: Infrastructure (Weeks 9–10)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Write Dockerfile | Dev | Multi-stage build, < 50 MB image |
| Add PostgreSQL Flexible Server Bicep module | Infra | IaC for database provisioning |
| Remove Cosmos DB Bicep module | Infra | Clean deletion |
| Update `azure.yaml` | Infra | Container Apps host for backend |
| Update `postprovision` scripts | Infra | PostgreSQL connection string generation |
| Provision staging environment | Infra | `azd provision` succeeds |

### Phase 5: Data Migration & Validation (Weeks 11–12)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Write data migration script (Cosmos → PostgreSQL) | Dev | Script that transforms and loads existing data |
| Execute data migration on staging | Dev | All records verified in PostgreSQL |
| End-to-end testing on staging | QA | Frontend + Rust backend + PostgreSQL fully functional |
| Performance benchmarks | Dev | Response times comparable or better than TypeScript |
| Security review | Security | JWT validation, SQL injection prevention, TLS |

### Phase 6: Cutover (Weeks 13–14)

| Task | Owner | Deliverable |
|------|-------|-------------|
| Production PostgreSQL provisioning | Infra | Database ready |
| Production data migration | Dev | Data migrated and verified |
| DNS/traffic switch to new backend | Infra | Frontend points to Rust backend |
| Monitor for 48 hours | Ops | No errors, latency within bounds |
| Decommission Cosmos DB account | Infra | Resource deleted (after backup retention period) |
| Update `architecture.md` documentation | Dev | Reflects new stack |
| Archive TypeScript backend code | Dev | Tagged release, then removed from `main` |

---

## 12. Risk Assessment & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| **GraphQL schema drift** — Rust schema doesn't exactly match TypeScript | Frontend breaks | Medium | Export SDL reference; automated comparison test in CI |
| **Rust learning curve** — Team unfamiliar with Rust | Timeline slip | Medium | Pair with experienced Rust developer; focus on idiomatic patterns |
| **Data loss during migration** | Assessment data lost | Low | Export + backup before migration; verify record counts post-migration |
| **Auth regression** — JWT validation behaves differently | Users locked out | Low | Extensive auth integration tests; dev-bypass parity |
| **Performance regression** — Query patterns less efficient | Higher latency | Very Low | PostgreSQL is faster for this workload; benchmark early |
| **sqlx compile-time checks** — Require live DB during build | CI complexity | Medium | Use `sqlx prepare` to generate offline query metadata |
| **Cosmos DB → PostgreSQL data type mismatches** | Data corruption | Low | Explicit type mapping in migration script; validate each field |

---

## 13. Testing Strategy

### 13.1 Test Levels

| Level | Tool | Scope |
|-------|------|-------|
| **Unit tests** | `cargo test` | Scoring engine, framework data loader, model serialization |
| **Integration tests** | `cargo test` + test PostgreSQL | DB operations, full query/mutation resolvers |
| **Schema parity** | SDL comparison script | Verify GraphQL schema matches TypeScript reference |
| **E2E tests** | Playwright or existing frontend tests | Full stack: frontend → Rust backend → PostgreSQL |
| **Performance** | `wrk` / `k6` | Compare response times vs TypeScript baseline |

### 13.2 Scoring Engine Parity Tests

The scoring engine is the most critical business logic. Create a test fixture with known inputs and expected outputs from the TypeScript implementation:

```rust
#[test]
fn test_scoring_parity_with_typescript() {
    let test_cases = load_test_fixtures("tests/fixtures/scoring-parity.json");
    for case in test_cases {
        let result = calculate_scores(&case.responses, &case.framework);
        assert_eq!(result.overall_score, case.expected.overall_score);
        assert_eq!(result.overall_level, case.expected.overall_level);
    }
}
```

### 13.3 GraphQL Schema Parity Test

```bash
# 1. Start Rust backend
# 2. Introspect schema
# 3. Compare with reference
diff <(gql-schema-sort schema-reference.graphql) <(gql-schema-sort schema-rust.graphql)
```

---

## 14. Rollback Plan

| Trigger | Action | RTO |
|---------|--------|-----|
| Critical bug in Rust backend within first 48 hours | Switch traffic back to TypeScript backend (kept running but idle) | < 15 minutes |
| Data integrity issue discovered | Restore PostgreSQL from backup; revert to Cosmos DB if needed | < 1 hour |
| Performance degradation | Scale Container Apps instances; if unresolvable, revert to TypeScript | < 30 minutes |

**Rollback prerequisites:**
- Keep TypeScript backend deployable for 2 weeks after cutover
- Keep Cosmos DB account alive (soft-deleted state) for 30 days
- Maintain DNS/traffic routing ability to switch between backends
- Maintain data sync between PostgreSQL and Cosmos DB during transition window (if bi-directional sync is needed, limit to read-only on Cosmos DB side)

---

## Appendix: File-by-File Mapping

| Current File | Action | Target File | Notes |
|-------------|--------|-------------|-------|
| `package.json` | **Replace** | `Cargo.toml` | Rust dependencies |
| `tsconfig.json` | **Delete** | — | Not needed in Rust |
| `src/index.ts` | **Replace** | `src/main.rs` | Actix Web entry point |
| `src/config/index.ts` | **Replace** | `src/config.rs` | `dotenvy` + typed struct |
| `src/graphql/schema.ts` | **Split** | `src/graphql/{mod,query,mutation}.rs` | async-graphql derive macros |
| `src/middleware/auth.ts` | **Replace** | `src/auth/{mod,jwks}.rs` | Actix extractor pattern |
| `src/routes/assessments.ts` | **Delete** | — | Unmounted legacy REST |
| `src/routes/customers.ts` | **Delete** | — | Unmounted legacy REST |
| `src/routes/framework.ts` | **Delete** | — | Unmounted legacy REST |
| `src/services/cosmos-store.ts` | **Replace** | `src/db/{mod,customers,assessments}.rs` | sqlx + PgPool |
| `src/services/framework-data.ts` | **Replace** | `src/scoring/framework.rs` | serde_json + once_cell |
| `src/services/scoring-engine.ts` | **Replace** | `src/scoring/engine.rs` | Identical formula in Rust |
| `src/services/store.ts` | **Delete** | — | Legacy JSON file store |
| `src/types/index.ts` | **Replace** | `src/models/*.rs` | Rust structs |
| `azure.yaml` | **Modify** | `azure.yaml` | `language: rust`, `host: containerapp` |
| `scripts/postprovision.ps1` | **Modify** | `scripts/postprovision.ps1` | PostgreSQL connection string |
| `scripts/postprovision.sh` | **Modify** | `scripts/postprovision.sh` | PostgreSQL connection string |
| `.infra/` (Cosmos DB module) | **Replace** | `.infra/` (PostgreSQL module) | Bicep/Terraform |
| `app/docs/architecture.md` | **Update** | `app/docs/architecture.md` | Reflect new stack |

---

*End of migration plan.*
