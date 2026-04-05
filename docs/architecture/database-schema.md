# AI Maturity Assessment Platform -- Database Schema Reference

> Complete schema documentation for all 27 tables in the AI Maturity Assessment Platform.
> Derived from SDD v2.2.0 (Sections 5 and 10.3), validated against live codebase migrations.

**Version:** 1.0.0
**Date:** 2026-04-03
**Source:** `AI_Maturity_Platform_Complete_SDD_v2.0.0_2026-04-03.md`

---

## Table of Contents

- [1. Overview](#1-overview)
  - [1.1 Data Type Conventions](#11-data-type-conventions)
  - [1.2 Table Groups](#12-table-groups)
- [2. ER Diagram](#2-er-diagram)
- [3. Core Entities](#3-core-entities)
  - [3.1 customers](#31-customers)
  - [3.2 engagements](#32-engagements)
  - [3.3 assessments](#33-assessments)
- [4. Assessment Workflow](#4-assessment-workflow)
  - [4.1 assessment_sessions](#41-assessment_sessions)
  - [4.2 assessment_responses](#42-assessment_responses)
- [5. Evidence](#5-evidence)
  - [5.1 assessment_evidence_files](#51-assessment_evidence_files)
  - [5.2 assessment_evidence_links](#52-assessment_evidence_links)
- [6. Scoring](#6-scoring)
  - [6.1 capability_targets](#61-capability_targets)
  - [6.2 assessment_scores](#62-assessment_scores)
  - [6.3 capability_scores](#63-capability_scores)
  - [6.4 question_scores](#64-question_scores)
  - [6.5 score_overrides](#65-score_overrides)
- [7. Audit and Compliance](#7-audit-and-compliance)
  - [7.1 audit_log](#71-audit_log)
- [8. Research-Enriched](#8-research-enriched)
  - [8.1 odm_mappings](#81-odm_mappings)
  - [8.2 industry_benchmarks](#82-industry_benchmarks)
  - [8.3 strategy_business_cases](#83-strategy_business_cases)
- [9. Reports and Export](#9-reports-and-export)
  - [9.1 generated_reports](#91-generated_reports)
  - [9.2 export_jobs](#92-export_jobs)
- [10. Notifications](#10-notifications)
  - [10.1 notifications](#101-notifications)
- [11. AI Features](#11-ai-features)
  - [11.1 agent_maturity_assessments](#111-agent_maturity_assessments)
  - [11.2 agent_capability_scores](#112-agent_capability_scores)
  - [11.3 assessment_value_metrics](#113-assessment_value_metrics)
  - [11.4 assessment_value_velocity](#114-assessment_value_velocity)
  - [11.5 assessment_odm_values](#115-assessment_odm_values)
- [12. AI Infrastructure](#12-ai-infrastructure)
  - [12.1 ai_output_provenance](#121-ai_output_provenance)
  - [12.2 ai_cost_records](#122-ai_cost_records)
  - [12.3 ai_budget_caps](#123-ai_budget_caps)
- [13. Complete Index Catalog](#13-complete-index-catalog)
- [14. Migration Strategy](#14-migration-strategy)
  - [14.1 Current State](#141-current-state)
  - [14.2 Migration Plan](#142-migration-plan)
  - [14.3 JSONB ETL Detail](#143-jsonb-etl-detail)
  - [14.4 Column Type Changes](#144-column-type-changes)

---

## 1. Overview

The database layer uses PostgreSQL 16 with the following deployment targets:

| Environment | Service | Credentials |
|-------------|---------|-------------|
| Local (Docker) | PostgreSQL 16 container | `postgres:postgres@localhost:5432/ai_maturity_db` |
| Azure (Production) | Azure Database for PostgreSQL Flexible Server | Managed via Azure Key Vault |

Migrations are managed by sqlx and run automatically on backend startup. All migrations are forward-only; rollbacks are implemented as new forward migrations.

### 1.1 Data Type Conventions

| Convention | Type | Usage |
|------------|------|-------|
| Primary keys | `UUID DEFAULT gen_random_uuid()` | All tables use UUID v4. Current codebase uses `TEXT` -- migration 003 converts to native UUID. |
| Timestamps | `TIMESTAMPTZ DEFAULT NOW()` | All date/time columns. Stored in UTC, converted to local time in the frontend. |
| Scores | `DOUBLE PRECISION` | All numeric scores (0.0--4.0 range). Supports half-point increments (0, 0.5, 1.0, ..., 4.0). |
| Monetary values | `NUMERIC(10,N)` | AI cost tracking uses NUMERIC for exact precision. |
| Free text | `TEXT` | No VARCHAR limits -- PostgreSQL treats TEXT identically to VARCHAR. |
| Enumerated values | `TEXT` with `CHECK` constraints | Status fields, types, and categories. Enforced at the database level. |
| Semi-structured data | `JSONB` | Used only for `audit_log.details` (arbitrary key-value payload). All other JSONB columns are being normalized. |

### 1.2 Table Groups

| Group | Tables | Count |
|-------|--------|-------|
| Core Entities | customers, engagements, assessments | 3 |
| Assessment Workflow | assessment_sessions, assessment_responses | 2 |
| Evidence | assessment_evidence_files, assessment_evidence_links | 2 |
| Scoring | capability_targets, assessment_scores, capability_scores, question_scores, score_overrides | 5 |
| Audit and Compliance | audit_log | 1 |
| Research-Enriched | odm_mappings, industry_benchmarks, strategy_business_cases | 3 |
| Reports and Export | generated_reports, export_jobs | 2 |
| Notifications | notifications | 1 |
| AI Features | agent_maturity_assessments, agent_capability_scores, assessment_value_metrics, assessment_value_velocity, assessment_odm_values | 5 |
| AI Infrastructure | ai_output_provenance, ai_cost_records, ai_budget_caps | 3 |
| **Total** | | **27** |

---

## 2. ER Diagram

```mermaid
erDiagram
    customers {
        UUID id PK
        TEXT name
        TEXT industry
        TEXT region
        TEXT size
        TEXT tshirt_size
        TEXT contact_name
        TEXT contact_email
        TEXT account_manager
        JSONB account_team
        TEXT notes
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        TIMESTAMPTZ deleted_at
        TIMESTAMPTZ anonymized_at
        BOOLEAN is_anonymized
    }

    engagements {
        UUID id PK
        UUID customer_id FK
        TEXT facilitator_id
        TEXT status
        TEXT language
        TIMESTAMPTZ started_at
        TIMESTAMPTZ target_completion
        TEXT notes
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    assessments {
        UUID id PK
        UUID engagement_id FK
        UUID customer_id FK
        UUID baseline_assessment_id FK
        TEXT framework_version
        TEXT version
        TEXT status
        TEXT scope
        TEXT scope_name
        INT total_developers
        INT current_session
        INT assessment_sequence
        DOUBLE_PRECISION overall_score
        TEXT overall_level
        DOUBLE_PRECISION pe_readiness_score
        TEXT pe_readiness_level
        DOUBLE_PRECISION ai_readiness_score
        DOUBLE_PRECISION human_readiness_score
        TEXT readiness_quadrant
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        TIMESTAMPTZ completed_at
        TIMESTAMPTZ reopened_at
        TEXT reopened_by
        TEXT reopened_justification
    }

    assessment_sessions {
        UUID id PK
        UUID assessment_id FK
        INT session_number
        TEXT name
        TEXT status
        TIMESTAMPTZ scheduled_date
        TIMESTAMPTZ completed_date
        TEXT notes
    }

    assessment_responses {
        UUID id PK
        UUID assessment_id FK
        TEXT question_id
        INT pillar
        TEXT capability
        DOUBLE_PRECISION selected_level
        DOUBLE_PRECISION original_level
        TEXT evidence_text
        TEXT adjustment_reason
        TEXT adjusted_by
        TEXT answered_by
        TIMESTAMPTZ answered_at
    }

    assessment_evidence_files {
        UUID id PK
        UUID response_id FK
        TEXT filename
        TEXT content_type
        BIGINT size_bytes
        TEXT blob_path
        TEXT uploaded_by
        TIMESTAMPTZ uploaded_at
    }

    assessment_evidence_links {
        UUID id PK
        UUID response_id FK
        TEXT url
        TEXT title
        TEXT added_by
        TIMESTAMPTZ added_at
    }

    capability_targets {
        UUID id PK
        UUID assessment_id FK
        TEXT capability_id
        DOUBLE_PRECISION target_level
        TEXT source
        TEXT set_by
    }

    assessment_scores {
        UUID id PK
        UUID assessment_id FK
        INT pillar
        DOUBLE_PRECISION score
        TEXT level
        TIMESTAMPTZ calculated_at
    }

    capability_scores {
        UUID id PK
        UUID assessment_id FK
        TEXT capability_id
        DOUBLE_PRECISION score
        TEXT level
        DOUBLE_PRECISION gap_to_target
        TEXT gap_priority
        TIMESTAMPTZ calculated_at
    }

    question_scores {
        UUID id PK
        UUID assessment_id FK
        TEXT question_id
        DOUBLE_PRECISION weight
        DOUBLE_PRECISION selected_level
        DOUBLE_PRECISION weighted_score
        TIMESTAMPTZ calculated_at
    }

    score_overrides {
        UUID id PK
        UUID assessment_id FK
        TEXT question_id
        DOUBLE_PRECISION original_level
        DOUBLE_PRECISION adjusted_level
        TEXT reason
        TEXT adjusted_by
        TIMESTAMPTZ adjusted_at
    }

    audit_log {
        UUID id PK
        TEXT entity_type
        UUID entity_id
        TEXT action
        TEXT actor_email
        TEXT actor_role
        JSONB details
        TIMESTAMPTZ created_at
    }

    odm_mappings {
        UUID id PK
        TEXT capability_id
        TEXT metric_type
        TEXT metric_name
        TEXT business_outcome
        TEXT unit
        TEXT source
        TIMESTAMPTZ created_at
    }

    industry_benchmarks {
        UUID id PK
        TEXT metric_name
        TEXT industry
        DOUBLE_PRECISION percentile_25
        DOUBLE_PRECISION percentile_50
        DOUBLE_PRECISION percentile_75
        TEXT source
        INT source_year
        TIMESTAMPTZ updated_at
    }

    strategy_business_cases {
        UUID id PK
        UUID assessment_id FK
        TEXT strategy_id
        TEXT case_type
        TEXT estimated_roi
        TEXT rationale
        TEXT classified_by
        TIMESTAMPTZ classified_at
    }

    generated_reports {
        UUID id PK
        UUID assessment_id FK
        TEXT report_type
        TEXT format
        TEXT language
        TEXT blob_path
        TEXT status
        TEXT board_tone
        TEXT detail_level
        TEXT generated_by
        TIMESTAMPTZ generated_at
        TEXT error_message
        TIMESTAMPTZ created_at
    }

    export_jobs {
        UUID id PK
        TEXT requested_by
        TEXT export_type
        TEXT scope_entity_type
        UUID scope_entity_id
        TEXT format
        TEXT status
        TEXT blob_path
        TEXT error_message
        TIMESTAMPTZ requested_at
        TIMESTAMPTZ completed_at
    }

    notifications {
        UUID id PK
        UUID assessment_id FK
        UUID session_id FK
        TEXT recipient_email
        TEXT notification_type
        TEXT status
        TIMESTAMPTZ scheduled_for
        TIMESTAMPTZ sent_at
        TEXT error_message
        TIMESTAMPTZ created_at
    }

    agent_maturity_assessments {
        UUID id PK
        UUID assessment_id FK
        BOOLEAN is_enabled
        TEXT sweet_spot_result
        TIMESTAMPTZ assessed_at
        TEXT assessed_by
    }

    agent_capability_scores {
        UUID id PK
        UUID agent_assessment_id FK
        TEXT capability
        TEXT level
        INT level_numeric
        TEXT notes
    }

    assessment_value_metrics {
        UUID id PK
        UUID assessment_id FK
        TEXT metric_category
        TEXT metric_name
        DOUBLE_PRECISION metric_value
        TEXT metric_unit
        DOUBLE_PRECISION time_saved_hours_weekly
        DOUBLE_PRECISION value_created_hours_weekly
        TEXT data_source
        TIMESTAMPTZ recorded_at
    }

    assessment_value_velocity {
        UUID id PK
        UUID assessment_id FK
        UUID baseline_assessment_id FK
        TEXT adoption_phase
        DOUBLE_PRECISION score_improvement
        DOUBLE_PRECISION business_impact_factor
        DOUBLE_PRECISION time_elapsed_months
        DOUBLE_PRECISION velocity_score
        TEXT velocity_pattern
        TIMESTAMPTZ calculated_at
    }

    assessment_odm_values {
        UUID id PK
        UUID assessment_id FK
        UUID odm_mapping_id FK
        TEXT measured_value
        TEXT measured_unit
        TEXT data_source
        TIMESTAMPTZ recorded_at
    }

    ai_output_provenance {
        UUID id PK
        UUID assessment_id FK
        TEXT output_type
        TEXT model_id
        TEXT prompt_hash
        DOUBLE_PRECISION confidence_score
        TEXT human_review_status
        TEXT reviewed_by
        TIMESTAMPTZ reviewed_at
        BOOLEAN output_included_in_report
        INT token_count_input
        INT token_count_output
        TIMESTAMPTZ created_at
    }

    ai_cost_records {
        UUID id PK
        UUID engagement_id FK
        UUID assessment_id FK
        UUID provenance_id FK
        TEXT feature_name
        TEXT model_id
        INT tokens_input
        INT tokens_output
        NUMERIC estimated_cost_usd
        TIMESTAMPTZ invocation_timestamp
    }

    ai_budget_caps {
        UUID id PK
        UUID engagement_id FK
        NUMERIC monthly_cap_usd
        INT alert_threshold_pct
        TEXT cap_set_by
        TIMESTAMPTZ cap_set_at
    }

    customers ||--o{ engagements : "has"
    customers ||--o{ assessments : "denormalized FK"
    engagements ||--o{ assessments : "contains"
    assessments ||--o{ assessment_sessions : "has"
    assessments ||--o{ assessment_responses : "has"
    assessments ||--o{ capability_targets : "has"
    assessments ||--o{ assessment_scores : "has"
    assessments ||--o{ capability_scores : "has"
    assessments ||--o{ question_scores : "has"
    assessments ||--o{ score_overrides : "has"
    assessments ||--o{ strategy_business_cases : "has"
    assessments ||--o{ generated_reports : "has"
    assessments ||--o{ notifications : "has"
    assessments ||--o{ agent_maturity_assessments : "has"
    assessments ||--o{ assessment_value_metrics : "has"
    assessments ||--o{ assessment_value_velocity : "has"
    assessments ||--o{ assessment_odm_values : "has"
    assessments ||--o{ ai_output_provenance : "has"
    assessments ||--o{ ai_cost_records : "has"
    assessments ||--o| assessments : "baseline self-ref"
    assessment_responses ||--o{ assessment_evidence_files : "has"
    assessment_responses ||--o{ assessment_evidence_links : "has"
    assessment_sessions ||--o{ notifications : "session ref"
    agent_maturity_assessments ||--o{ agent_capability_scores : "has"
    odm_mappings ||--o{ assessment_odm_values : "referenced by"
    engagements ||--o{ ai_cost_records : "has"
    engagements ||--|| ai_budget_caps : "has"
    ai_output_provenance ||--o{ ai_cost_records : "has"
```

---

## 3. Core Entities

### 3.1 customers

The root entity in the data hierarchy. Represents an organization being assessed.

**Supports:** FR-07 (Facilitator Dashboard), FR-09 (Search and Filters), NFR-06 (GDPR/LGPD)

```sql
CREATE TABLE customers (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    industry        TEXT,
    region          TEXT,
    size            TEXT,                          -- 'small', 'medium', 'large', 'enterprise'
    tshirt_size     TEXT NOT NULL DEFAULT 'M',     -- Legacy: 'S', 'M', 'L', 'XL' (kept for Sub-Project 4 compatibility)
    contact_name    TEXT,
    contact_email   TEXT,
    account_manager TEXT,
    account_team    JSONB NOT NULL DEFAULT '[]'::jsonb,  -- Legacy: array of team member objects
    total_developers INTEGER NOT NULL DEFAULT 0,
    notes           TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- NFR-06: GDPR/LGPD soft-delete support
    deleted_at      TIMESTAMPTZ,
    anonymized_at   TIMESTAMPTZ,
    is_anonymized   BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_customers_pending_anonymization
    ON customers(deleted_at)
    WHERE deleted_at IS NOT NULL AND anonymized_at IS NULL;
```

**Relationships:**
- Referenced by `engagements.customer_id`
- Referenced by `assessments.customer_id` (denormalized FK, see Conflict C3 resolution)

**Design Decisions:**
- `tshirt_size` and `account_team` are legacy columns from the original schema (migration 001). They are kept for backward compatibility with the Admin Platform (Sub-Project 4). The new `size` column uses a normalized vocabulary.
- `deleted_at` / `anonymized_at` / `is_anonymized` support GDPR/LGPD compliance. A background job anonymizes PII 90 days after soft-delete while retaining aggregate scores.
- `contact_name` and `contact_email` are PII fields and must never be logged at INFO level (NFR-05).

**Example Queries:**

```sql
-- List all active customers with their engagement count
SELECT c.id, c.name, c.industry, c.region, COUNT(e.id) AS engagement_count
FROM customers c
LEFT JOIN engagements e ON e.customer_id = c.id
WHERE c.deleted_at IS NULL
GROUP BY c.id
ORDER BY c.name;

-- Find customers pending anonymization (90+ days after deletion)
SELECT id, name, deleted_at
FROM customers
WHERE deleted_at IS NOT NULL
  AND anonymized_at IS NULL
  AND deleted_at < NOW() - INTERVAL '90 days';
```

---

### 3.2 engagements

Represents a consulting engagement with a customer. Introduced in the three-tier hierarchy: Customer -> Engagement -> Assessment(s).

**Supports:** FR-01 (Lifecycle), FR-02 (Consolidated View), NFR-07 (Localization)

```sql
CREATE TABLE engagements (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id       UUID NOT NULL REFERENCES customers(id),
    facilitator_id    TEXT NOT NULL,
    status            TEXT DEFAULT 'active',       -- 'active', 'completed', 'cancelled'
    language          TEXT DEFAULT 'en',            -- 'en', 'es', 'pt-br' (NFR-07)
    started_at        TIMESTAMPTZ,
    target_completion TIMESTAMPTZ,
    notes             TEXT,
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_engagements_customer ON engagements(customer_id);
```

**Relationships:**
- FK to `customers.id`
- Referenced by `assessments.engagement_id`
- Referenced by `ai_cost_records.engagement_id`
- Referenced by `ai_budget_caps.engagement_id`

**Design Decisions:**
- `facilitator_id` stores the Entra ID OID of the assigned facilitator. This is TEXT (not UUID) because it comes from the external IdP.
- `language` controls the language for all generated reports within this engagement. Set once at engagement creation.
- This table does not exist in the current codebase (Gap G2). It will be created in migration 003 (Phase 2).

**Example Queries:**

```sql
-- Active engagements for a facilitator with customer details
SELECT e.id, c.name AS customer_name, e.status, e.started_at,
       COUNT(a.id) AS assessment_count
FROM engagements e
JOIN customers c ON c.id = e.customer_id
LEFT JOIN assessments a ON a.engagement_id = e.id
WHERE e.facilitator_id = $1 AND e.status = 'active'
GROUP BY e.id, c.name
ORDER BY e.started_at DESC;

-- Engagements approaching target completion
SELECT e.id, c.name, e.target_completion,
       e.target_completion - NOW() AS days_remaining
FROM engagements e
JOIN customers c ON c.id = e.customer_id
WHERE e.status = 'active'
  AND e.target_completion < NOW() + INTERVAL '14 days';
```

---

### 3.3 assessments

The central entity of the platform. Represents a single maturity assessment for an organization, team, or department.

**Supports:** FR-01 (Lifecycle), FR-02 (Consolidated View), FR-05 (Comparison), FR-13 (AI/Human Readiness), FR-07 (Dashboard), FR-08 (Client Dashboard)

```sql
CREATE TABLE assessments (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id           UUID REFERENCES engagements(id),
    customer_id             UUID REFERENCES customers(id),         -- Denormalized FK (C3)
    baseline_assessment_id  UUID REFERENCES assessments(id),       -- FR-05: self-referential for comparison
    framework_version       TEXT NOT NULL,                         -- Pinned at creation (F16)
    version                 TEXT DEFAULT '1.0',
    status                  TEXT DEFAULT 'draft',
    scope                   TEXT DEFAULT 'organization',           -- 'organization', 'team', 'department'
    scope_name              TEXT,                                  -- e.g., 'Platform Team'
    total_developers        INT,                                   -- Weight for multi-area consolidation
    current_session         INT DEFAULT 1,
    assessment_sequence     INT DEFAULT 1,                         -- 1 = baseline, 2+ = re-assessment
    overall_score           DOUBLE PRECISION,
    overall_level           TEXT,
    pe_readiness_score      DOUBLE PRECISION,                     -- B5: PE Readiness filtered score
    pe_readiness_level      TEXT,
    -- FR-13: AI Readiness x Human Readiness
    ai_readiness_score      DOUBLE PRECISION,
    human_readiness_score   DOUBLE PRECISION,
    readiness_quadrant      TEXT
        CHECK (readiness_quadrant IN ('ideal', 'tech_first', 'people_first', 'starting')),
    -- Lifecycle timestamps
    created_at              TIMESTAMPTZ DEFAULT NOW(),
    updated_at              TIMESTAMPTZ DEFAULT NOW(),
    completed_at            TIMESTAMPTZ,
    reopened_at             TIMESTAMPTZ,
    reopened_by             TEXT,
    reopened_justification  TEXT,
    -- Status constraint
    CONSTRAINT chk_assessment_status
        CHECK (status IN ('draft', 'in_progress', 'scoring', 'review', 'completed', 'archived', 'reopened'))
);

CREATE INDEX idx_assessments_engagement ON assessments(engagement_id);
CREATE INDEX idx_assessments_status ON assessments(status);
```

**Relationships:**
- FK to `engagements.id`
- FK to `customers.id` (denormalized for query convenience)
- Self-referential FK `baseline_assessment_id` for re-assessment comparison
- Referenced by 15+ child tables (sessions, responses, scores, reports, etc.)

**Design Decisions:**
- `customer_id` is intentionally denormalized (Conflict C3 resolution). It avoids joining through `engagements` for simple customer-to-assessment queries, which are the most common access pattern.
- `framework_version` is pinned at creation time to ensure an ongoing assessment never changes mid-stream when the framework is updated (F16).
- `overall_score` is computed via `SUMPRODUCT(all_cap_scores * all_cap_weights) / SUM(all_cap_weights)` -- NOT a simple mean of pillar scores (Conflict C5 bug fix).
- The `reopened` state allows a completed assessment to be corrected. Requires `reopened_justification` and creates an audit log entry.
- `readiness_quadrant` uses a CHECK constraint matching Gartner's Golden Path 2x2 matrix. Only 11% of organizations land in `ideal`.

**Example Queries:**

```sql
-- Assessment lifecycle: pipeline view for facilitator dashboard (FR-07)
SELECT status, COUNT(*) AS count
FROM assessments a
JOIN engagements e ON e.id = a.engagement_id
WHERE e.facilitator_id = $1
GROUP BY status;

-- Stalled assessments (>30 days in in_progress)
SELECT a.id, c.name, a.updated_at,
       NOW() - a.updated_at AS days_stalled
FROM assessments a
JOIN customers c ON c.id = a.customer_id
WHERE a.status = 'in_progress'
  AND a.updated_at < NOW() - INTERVAL '30 days';

-- Multi-area consolidated scores (FR-02)
SELECT a.scope_name, a.total_developers, a.overall_score, a.overall_level
FROM assessments a
WHERE a.engagement_id = $1
ORDER BY a.scope_name;

-- Re-assessment comparison (FR-05)
SELECT curr.id, curr.overall_score AS current_score,
       base.overall_score AS baseline_score,
       curr.overall_score - base.overall_score AS delta
FROM assessments curr
JOIN assessments base ON base.id = curr.baseline_assessment_id
WHERE curr.engagement_id = $1 AND curr.assessment_sequence > 1;
```

---

## 4. Assessment Workflow

### 4.1 assessment_sessions

Tracks the 6 structured sessions of an assessment. Each session maps to specific pillars and capabilities in the framework.

**Supports:** FR-01 (Lifecycle), FR-04 (Scheduling), FR-07 (Calendar View)

```sql
CREATE TABLE assessment_sessions (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id    UUID NOT NULL REFERENCES assessments(id),
    session_number   INT NOT NULL,
    name             TEXT NOT NULL,
    status           TEXT DEFAULT 'not-started',
        -- 'not-started', 'scheduled', 'in-progress', 'completed', 'skipped'
    scheduled_date   TIMESTAMPTZ,                  -- FR-04
    completed_date   TIMESTAMPTZ,
    notes            TEXT,
    UNIQUE(assessment_id, session_number)
);
```

**Relationships:**
- FK to `assessments.id`
- Referenced by `notifications.session_id`

**Design Decisions:**
- `UNIQUE(assessment_id, session_number)` enforces exactly one entry per session per assessment.
- Sessions are numbered 1--6. Session 5 is the review/override session, Session 6 covers strategy recommendations.
- A session can be `skipped` if the facilitator determines the corresponding capabilities are not relevant.

**Example Queries:**

```sql
-- Session progress for an assessment
SELECT session_number, name, status, scheduled_date
FROM assessment_sessions
WHERE assessment_id = $1
ORDER BY session_number;

-- Calendar view: upcoming sessions in the next 30 days (FR-07)
SELECT s.id, s.session_number, s.name, s.scheduled_date,
       a.id AS assessment_id, c.name AS customer_name
FROM assessment_sessions s
JOIN assessments a ON a.id = s.assessment_id
JOIN customers c ON c.id = a.customer_id
WHERE s.status IN ('not-started', 'scheduled')
  AND s.scheduled_date BETWEEN NOW() AND NOW() + INTERVAL '30 days'
ORDER BY s.scheduled_date;
```

---

### 4.2 assessment_responses

Stores individual answers to framework questions. One row per question per assessment.

**Supports:** FR-01 (Lifecycle), FR-02 (Multi-Area), FR-09 (Search), B4 (Half-Points), C9 (Score Override)

```sql
CREATE TABLE assessment_responses (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id     UUID NOT NULL REFERENCES assessments(id),
    question_id       TEXT NOT NULL,
    pillar            INT NOT NULL,
    capability        TEXT NOT NULL,
    selected_level    DOUBLE PRECISION NOT NULL,   -- f64 for half-points: 0, 0.5, 1.0, ..., 4.0
    original_level    DOUBLE PRECISION,            -- Preserved when overridden (C9)
    evidence_text     TEXT,
    adjustment_reason TEXT,
    adjusted_by       TEXT,
    answered_by       TEXT,
    answered_at       TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

CREATE INDEX idx_responses_assessment ON assessment_responses(assessment_id);
CREATE INDEX idx_responses_capability ON assessment_responses(capability);
CREATE INDEX idx_responses_pillar ON assessment_responses(pillar);
```

**Relationships:**
- FK to `assessments.id`
- Referenced by `assessment_evidence_files.response_id`
- Referenced by `assessment_evidence_links.response_id`

**Design Decisions:**
- `selected_level` is `DOUBLE PRECISION` (not INT) to support half-point scoring (B4). Valid values: 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0.
- Override tracking is embedded in this table: when a facilitator overrides a score, `original_level` preserves the respondent's answer, `selected_level` is updated to the override value, and `adjustment_reason` / `adjusted_by` record the audit trail.
- `UNIQUE(assessment_id, question_id)` enforces one response per question per assessment. Updates use `ON CONFLICT DO UPDATE`.
- `pillar` and `capability` are denormalized from the framework data for efficient filtering without joining the framework JSON.

**Example Queries:**

```sql
-- All responses for an assessment, grouped by capability
SELECT capability, pillar,
       COUNT(*) AS questions_answered,
       AVG(selected_level) AS avg_score
FROM assessment_responses
WHERE assessment_id = $1
GROUP BY capability, pillar
ORDER BY pillar, capability;

-- Find overridden responses (audit review)
SELECT question_id, original_level, selected_level,
       adjustment_reason, adjusted_by
FROM assessment_responses
WHERE assessment_id = $1
  AND original_level IS NOT NULL;

-- Analytical filter: capabilities where any question scored below L2 (FR-09)
SELECT DISTINCT capability
FROM assessment_responses
WHERE assessment_id = $1
  AND selected_level < 1.5;
```

---

## 5. Evidence

### 5.1 assessment_evidence_files

Tracks uploaded evidence files attached to individual responses.

**Supports:** D11 (Evidence Upload), D12 (Evidence Granularity)

```sql
CREATE TABLE assessment_evidence_files (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    response_id  UUID NOT NULL REFERENCES assessment_responses(id),
    filename     TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes   BIGINT NOT NULL,
    blob_path    TEXT NOT NULL,
    uploaded_by  TEXT NOT NULL,
    uploaded_at  TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `assessment_responses.id`

**Design Decisions:**
- Evidence is per-question (not per-capability), as specified in D12.
- `blob_path` follows the convention: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{filename}`.
- Storage backend: Azure Blob Storage (production) / Azurite (local Docker).
- Limits enforced at application level: 25MB per file, 5 files per question, 500MB total per assessment.
- Accepted types: PDF, DOCX, XLSX, PPTX, PNG, JPG, GIF, CSV, JSON.
- Filenames are sanitized on upload to prevent path traversal attacks (NFR-04).

**Example Queries:**

```sql
-- Total evidence storage for an assessment
SELECT SUM(f.size_bytes) AS total_bytes,
       COUNT(*) AS file_count
FROM assessment_evidence_files f
JOIN assessment_responses r ON r.id = f.response_id
WHERE r.assessment_id = $1;

-- List evidence files for a specific question
SELECT f.filename, f.content_type, f.size_bytes, f.uploaded_by, f.uploaded_at
FROM assessment_evidence_files f
JOIN assessment_responses r ON r.id = f.response_id
WHERE r.assessment_id = $1 AND r.question_id = $2;
```

---

### 5.2 assessment_evidence_links

Tracks external URL references attached to individual responses.

**Supports:** D11 (Evidence Upload), D12 (Evidence Granularity)

```sql
CREATE TABLE assessment_evidence_links (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    response_id UUID NOT NULL REFERENCES assessment_responses(id),
    url         TEXT NOT NULL,
    title       TEXT,
    added_by    TEXT NOT NULL,
    added_at    TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `assessment_responses.id`

**Design Decisions:**
- Separate from files because URLs have no storage cost, no size limits, and different display behavior.
- `title` is optional; the frontend can extract it via OpenGraph metadata if desired.

**Example Queries:**

```sql
-- All evidence links for an assessment
SELECT r.question_id, l.url, l.title, l.added_by
FROM assessment_evidence_links l
JOIN assessment_responses r ON r.id = l.response_id
WHERE r.assessment_id = $1
ORDER BY r.question_id;
```

---

## 6. Scoring

### 6.1 capability_targets

Stores the target maturity level for each capability within an assessment.

**Supports:** B6 (Gap Prioritization), B7 (Target Levels)

```sql
CREATE TABLE capability_targets (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    capability_id  TEXT NOT NULL,
    target_level   DOUBLE PRECISION NOT NULL DEFAULT 3.0,
    source         TEXT DEFAULT 'default',     -- 'default', 'manual', 'strategy'
    set_by         TEXT,
    UNIQUE(assessment_id, capability_id)
);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- Default target is L3 for all 28 capabilities.
- `source` tracks how the target was set: `default` (system default), `manual` (facilitator override), or `strategy` (auto-suggested by activated strategies S1--S7).
- Gap priority is calculated as: `priority_score = capability_weight * (target_level - current_score)`. Thresholds: P0 >= 6.0, P1 = 4.0--5.9, P2 = 2.0--3.9, P3 < 2.0.

**Example Queries:**

```sql
-- Targets with current scores and gap priorities
SELECT ct.capability_id, ct.target_level, ct.source,
       cs.score AS current_score,
       ct.target_level - cs.score AS gap,
       cs.gap_priority
FROM capability_targets ct
LEFT JOIN capability_scores cs
    ON cs.assessment_id = ct.assessment_id
    AND cs.capability_id = ct.capability_id
WHERE ct.assessment_id = $1
ORDER BY cs.gap_priority, ct.capability_id;
```

---

### 6.2 assessment_scores

Stores pillar-level aggregated scores. One row per pillar per assessment (3 rows per assessment).

**Supports:** FR-02 (Consolidated View), FR-07 (Dashboard), FR-08 (Client Dashboard)

```sql
CREATE TABLE assessment_scores (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    pillar         INT NOT NULL,
    score          DOUBLE PRECISION NOT NULL,
    level          TEXT NOT NULL,
    calculated_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, pillar)
);

CREATE INDEX idx_scores_assessment ON assessment_scores(assessment_id);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- Pillar values: 1 (AI-Native Software Delivery), 2 (AI-Augmented Culture and Talent), 3 (AI Governance and Security).
- `level` is derived from `score` using thresholds: L0 < 0.5, L1 >= 0.5, L2 >= 1.5, L3 >= 2.5, L4 >= 3.5.
- Scores are recalculated on every response submission or override, so `calculated_at` reflects the latest computation.
- Uses `ON CONFLICT DO UPDATE` for idempotent writes.

**Example Queries:**

```sql
-- Pillar scores for a single assessment
SELECT pillar, score, level, calculated_at
FROM assessment_scores
WHERE assessment_id = $1
ORDER BY pillar;

-- Average pillar scores across all completed assessments (FR-07 global metrics)
SELECT pillar, AVG(score) AS avg_score,
       COUNT(*) AS assessment_count
FROM assessment_scores s
JOIN assessments a ON a.id = s.assessment_id
WHERE a.status = 'completed'
GROUP BY pillar;
```

---

### 6.3 capability_scores

Stores capability-level scores with gap analysis. One row per capability per assessment (up to 28 rows per assessment).

**Supports:** FR-02 (Consolidated View), B6 (Gap Prioritization), FR-07 (Dashboard)

```sql
CREATE TABLE capability_scores (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    capability_id  TEXT NOT NULL,
    score          DOUBLE PRECISION NOT NULL,
    level          TEXT NOT NULL,
    gap_to_target  DOUBLE PRECISION,
    gap_priority   TEXT,                         -- 'P0', 'P1', 'P2', 'P3' (B6)
    calculated_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, capability_id)
);

CREATE INDEX idx_capability_scores_assessment ON capability_scores(assessment_id);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- `capability_id` uses dot-notation (e.g., `1.1`, `1.3`, `2.9`) matching `scoring-criteria.json` IDs, per Conflict C7 resolution.
- `gap_to_target` = `target_level - score`. Negative values indicate exceeding the target.
- `gap_priority` is computed from `capability_weight * gap_to_target` using thresholds defined in B6.
- The cross-area heatmap (FR-02) is built by querying this table across all assessments in an engagement.

**Example Queries:**

```sql
-- Gap analysis: P0 and P1 priorities (urgent gaps)
SELECT capability_id, score, level, gap_to_target, gap_priority
FROM capability_scores
WHERE assessment_id = $1
  AND gap_priority IN ('P0', 'P1')
ORDER BY gap_priority, gap_to_target DESC;

-- Cross-area heatmap data (FR-02)
SELECT a.scope_name, cs.capability_id, cs.score, cs.level
FROM capability_scores cs
JOIN assessments a ON a.id = cs.assessment_id
WHERE a.engagement_id = $1
ORDER BY cs.capability_id, a.scope_name;

-- Dispersion analysis: capabilities with >1.5 level gap across areas
SELECT cs.capability_id,
       MAX(cs.score) - MIN(cs.score) AS dispersion,
       MAX(cs.score) AS max_score,
       MIN(cs.score) AS min_score
FROM capability_scores cs
JOIN assessments a ON a.id = cs.assessment_id
WHERE a.engagement_id = $1
GROUP BY cs.capability_id
HAVING MAX(cs.score) - MIN(cs.score) > 1.5;
```

---

### 6.4 question_scores

Stores individual question-level scoring details. Used for full transparency of the SUMPRODUCT calculation.

**Supports:** FR-06 (Audit Trail), Scoring Engine Transparency

```sql
CREATE TABLE question_scores (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    question_id    TEXT NOT NULL,
    weight         DOUBLE PRECISION NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL,
    weighted_score DOUBLE PRECISION NOT NULL,
    calculated_at  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- `weight` values: 1.0, 0.8, 0.5, or 0.3 depending on question importance.
- `weighted_score` = `selected_level * weight`. The capability score is `SUM(weighted_score) / SUM(weight)` for all questions in that capability.
- This table provides full auditability of the SUMPRODUCT formula at the most granular level.

**Example Queries:**

```sql
-- Detailed score breakdown for a capability
SELECT qs.question_id, qs.weight, qs.selected_level, qs.weighted_score
FROM question_scores qs
JOIN assessment_responses ar ON ar.assessment_id = qs.assessment_id
    AND ar.question_id = qs.question_id
WHERE qs.assessment_id = $1
  AND ar.capability = $2
ORDER BY qs.question_id;

-- Verify SUMPRODUCT calculation for a capability
SELECT ar.capability,
       SUM(qs.weighted_score) / SUM(qs.weight) AS calculated_score
FROM question_scores qs
JOIN assessment_responses ar ON ar.assessment_id = qs.assessment_id
    AND ar.question_id = qs.question_id
WHERE qs.assessment_id = $1
GROUP BY ar.capability;
```

---

### 6.5 score_overrides

Immutable audit trail for score overrides during the review session (Session 5).

**Supports:** C9 (Score Override Flow), FR-06 (Audit Trail)

```sql
CREATE TABLE score_overrides (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    question_id    TEXT NOT NULL,
    original_level DOUBLE PRECISION NOT NULL,
    adjusted_level DOUBLE PRECISION NOT NULL,
    reason         TEXT NOT NULL,
    adjusted_by    TEXT NOT NULL,
    adjusted_at    TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- This table is append-only (immutable). Rows are never updated or deleted.
- When a score is overridden, the flow is: (1) insert into `score_overrides`, (2) update `assessment_responses.selected_level` with the new value, (3) recalculate all scores.
- Both the original and adjusted scores are preserved for full transparency. A question can be overridden multiple times; each override creates a new row.
- `reason` is mandatory -- overrides without justification are rejected by the mutation.
- `adjusted_by` stores the facilitator's email from the JWT token.

**Example Queries:**

```sql
-- Override history for an assessment
SELECT question_id, original_level, adjusted_level,
       reason, adjusted_by, adjusted_at
FROM score_overrides
WHERE assessment_id = $1
ORDER BY adjusted_at;

-- Count of overrides per assessment (for dashboard metrics)
SELECT a.id, c.name, COUNT(so.id) AS override_count
FROM assessments a
JOIN customers c ON c.id = a.customer_id
LEFT JOIN score_overrides so ON so.assessment_id = a.id
WHERE a.status = 'completed'
GROUP BY a.id, c.name
ORDER BY override_count DESC;
```

---

## 7. Audit and Compliance

### 7.1 audit_log

Immutable log of all significant actions in the platform. Required for enterprise compliance.

**Supports:** FR-06 (Audit Trail), NFR-04 (Security), NFR-06 (Data Retention)

```sql
CREATE TABLE audit_log (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type  TEXT NOT NULL,       -- 'assessment', 'response', 'customer', 'engagement'
    entity_id    UUID NOT NULL,
    action       TEXT NOT NULL,       -- 'created', 'updated', 'deleted', 'score_override',
                                      --  'status_change', 'reopened', 'report_generated',
                                      --  'framework_reloaded'
    actor_email  TEXT NOT NULL,
    actor_role   TEXT NOT NULL,
    details      JSONB,              -- Payload with old/new values
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_entity ON audit_log(entity_type, entity_id);
CREATE INDEX idx_audit_actor ON audit_log(actor_email);
CREATE INDEX idx_audit_created ON audit_log(created_at);
```

**Relationships:**
- `entity_id` is a logical FK to any table's primary key (polymorphic reference).

**Design Decisions:**
- This is the only table that retains `JSONB` for `details`, because the payload varies by action type (e.g., old/new status for status changes, original/adjusted scores for overrides).
- Append-only: rows are never updated or deleted.
- Retained for 2 years per compliance requirements (NFR-06).
- `actor_email` and `actor_role` are denormalized from the JWT token at write time, so audit entries remain meaningful even if the user's role changes later.

**Example Queries:**

```sql
-- Activity log for an assessment
SELECT action, actor_email, actor_role, details, created_at
FROM audit_log
WHERE entity_type = 'assessment' AND entity_id = $1
ORDER BY created_at DESC;

-- All score overrides across the platform (compliance report)
SELECT al.entity_id AS assessment_id, al.actor_email,
       al.details->>'question_id' AS question_id,
       al.details->>'original_level' AS original,
       al.details->>'adjusted_level' AS adjusted,
       al.created_at
FROM audit_log al
WHERE al.action = 'score_override'
ORDER BY al.created_at DESC;

-- User activity report
SELECT action, COUNT(*) AS count, MAX(created_at) AS last_activity
FROM audit_log
WHERE actor_email = $1
GROUP BY action;
```

---

## 8. Research-Enriched

### 8.1 odm_mappings

Framework-level reference data mapping capabilities to Gartner's Outcome-Driven Metrics. Populated at deployment, not per-assessment.

**Supports:** FR-11 (ODM Integration)

```sql
CREATE TABLE odm_mappings (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    capability_id    TEXT NOT NULL,
    metric_type      TEXT NOT NULL,     -- 'operational', 'business', 'leading', 'lagging'
    metric_name      TEXT NOT NULL,
    business_outcome TEXT,
    unit             TEXT,              -- 'percentage', 'count', 'days', 'currency'
    source           TEXT,              -- Citation
    created_at       TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- Referenced by `assessment_odm_values.odm_mapping_id`

**Design Decisions:**
- This is reference data, seeded during deployment. Not tied to individual assessments.
- `metric_type` follows the Gartner ODM framework: operational metrics are "below the line" (e.g., deployment frequency), business metrics are "above the line" (e.g., time-to-market reduction).
- `source` holds the Gartner report citation for full attribution.

**Example Queries:**

```sql
-- ODM mappings for a specific capability
SELECT metric_type, metric_name, business_outcome, unit
FROM odm_mappings
WHERE capability_id = '1.2'
ORDER BY metric_type;

-- All business-level metrics (for executive report generation)
SELECT capability_id, metric_name, business_outcome
FROM odm_mappings
WHERE metric_type = 'business'
ORDER BY capability_id;
```

---

### 8.2 industry_benchmarks

Reference data containing industry benchmark percentiles from Gartner/IDC research.

**Supports:** FR-17 (Industry Benchmarks)

```sql
CREATE TABLE industry_benchmarks (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_name    TEXT NOT NULL,
    industry       TEXT,                     -- NULL = all industries
    percentile_25  DOUBLE PRECISION,
    percentile_50  DOUBLE PRECISION,
    percentile_75  DOUBLE PRECISION,
    source         TEXT NOT NULL,
    source_year    INT NOT NULL,
    updated_at     TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- No foreign keys. Standalone reference table.

**Design Decisions:**
- `industry` is NULL for benchmarks that apply across all industries (e.g., "45% of AI projects deliver measurable value").
- Percentiles allow the platform to show where a customer stands: "Your deployment frequency places you in the 75th percentile for Financial Services."
- `source_year` enables filtering out stale benchmarks. AI benchmarks evolve rapidly.

**Example Queries:**

```sql
-- Benchmarks relevant to a customer's industry
SELECT metric_name, percentile_25, percentile_50, percentile_75, source
FROM industry_benchmarks
WHERE (industry = $1 OR industry IS NULL)
  AND source_year >= EXTRACT(YEAR FROM NOW()) - 2
ORDER BY metric_name;
```

---

### 8.3 strategy_business_cases

Per-assessment classification of strategy recommendations using Gartner's Defend/Extend/Upend model.

**Supports:** FR-12 (Business Case Classification)

```sql
CREATE TABLE strategy_business_cases (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    strategy_id    TEXT NOT NULL,              -- 'S1' through 'S7'
    case_type      TEXT NOT NULL,              -- 'defend', 'extend', 'upend'
    estimated_roi  TEXT,
    rationale      TEXT,
    classified_by  TEXT,
    classified_at  TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- Each strategy (S1--S7) gets one classification per assessment.
- The platform alerts when >50% of strategies fall into `defend`, as Gartner shows this correlates with underinvestment. Ideal portfolio: 10% Defend, 80% Extend, 10% Upend.
- `estimated_roi` is TEXT (not numeric) because it may contain ranges like "134% over 18 months" or qualitative descriptions.

**Example Queries:**

```sql
-- Business case portfolio distribution for an assessment
SELECT case_type, COUNT(*) AS strategy_count,
       ROUND(COUNT(*)::numeric / 7 * 100, 1) AS percentage
FROM strategy_business_cases
WHERE assessment_id = $1
GROUP BY case_type;

-- Detect the "Defend trap" (>50% Defend)
SELECT assessment_id, COUNT(*) AS defend_count
FROM strategy_business_cases
WHERE case_type = 'defend'
GROUP BY assessment_id
HAVING COUNT(*) > 3;
```

---

## 9. Reports and Export

### 9.1 generated_reports

Tracks report generation jobs and their output artifacts.

**Supports:** FR-03 (Report Generation), FR-08 (Client Dashboard), FR-16 (Board Reports)

```sql
CREATE TABLE generated_reports (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id  UUID NOT NULL REFERENCES assessments(id),
    report_type    TEXT NOT NULL,
        -- 'score_justification', 'gap_analysis', 'roadmap',
        -- 'executive_summary', 'board_report', 'progress'
    format         TEXT NOT NULL,               -- 'pdf', 'docx', 'pptx'
    language       TEXT NOT NULL,               -- 'en', 'es', 'pt-br'
    blob_path      TEXT,
    status         TEXT NOT NULL DEFAULT 'pending',
        -- 'pending', 'generating', 'completed', 'failed'
    board_tone     TEXT,                        -- FR-16: 'standard', 'diplomatic'
    detail_level   TEXT,                        -- FR-16: 'summary', 'detailed'
    generated_by   TEXT,
    generated_at   TIMESTAMPTZ,
    error_message  TEXT,
    created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_generated_reports_assessment ON generated_reports(assessment_id);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- Report generation is asynchronous. The Rust backend inserts a `pending` row, calls the Python Report Service, then updates to `completed` or `failed`.
- `board_tone` and `detail_level` are specific to FR-16 (Board Reports) and NULL for other report types.
- `blob_path` points to the generated file in Azure Blob Storage / Azurite.
- Reports are generated in the engagement's configured language (NFR-07).
- The Python Report Service renders Jinja2 templates and converts to PDF via WeasyPrint.

**Example Queries:**

```sql
-- Available reports for client dashboard download (FR-08)
SELECT report_type, format, language, blob_path, generated_at
FROM generated_reports
WHERE assessment_id = $1 AND status = 'completed'
ORDER BY generated_at DESC;

-- Failed report jobs (for monitoring)
SELECT gr.id, a.id AS assessment_id, c.name,
       gr.report_type, gr.error_message, gr.created_at
FROM generated_reports gr
JOIN assessments a ON a.id = gr.assessment_id
JOIN customers c ON c.id = a.customer_id
WHERE gr.status = 'failed'
ORDER BY gr.created_at DESC;
```

---

### 9.2 export_jobs

Tracks asynchronous data export requests.

**Supports:** FR-10 (Data Export)

```sql
CREATE TABLE export_jobs (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requested_by      TEXT NOT NULL,
    export_type       TEXT NOT NULL,
        -- 'assessment_json', 'scores_csv', 'responses_csv',
        -- 'bulk_customer', 'bulk_engagement'
    scope_entity_type TEXT,                    -- 'assessment', 'customer', 'engagement'
    scope_entity_id   UUID,
    format            TEXT NOT NULL,           -- 'json', 'csv'
    status            TEXT NOT NULL DEFAULT 'pending',
        -- 'pending', 'processing', 'completed', 'failed'
    blob_path         TEXT,
    error_message     TEXT,
    requested_at      TIMESTAMPTZ DEFAULT NOW(),
    completed_at      TIMESTAMPTZ
);
```

**Relationships:**
- `scope_entity_id` is a polymorphic FK to `assessments.id`, `customers.id`, or `engagements.id` depending on `scope_entity_type`.

**Design Decisions:**
- Export is asynchronous because bulk exports (e.g., all assessments for a customer) can be large.
- `scope_entity_type` + `scope_entity_id` provide a flexible scope mechanism without requiring separate FK columns.
- Output is stored in Blob Storage and served via presigned URL.

**Example Queries:**

```sql
-- User's export history
SELECT export_type, format, status, requested_at, completed_at
FROM export_jobs
WHERE requested_by = $1
ORDER BY requested_at DESC
LIMIT 20;
```

---

## 10. Notifications

### 10.1 notifications

Queue for email notifications related to assessment sessions.

**Supports:** FR-04 (Session Scheduling and Notifications)

```sql
CREATE TABLE notifications (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id     UUID REFERENCES assessments(id),
    session_id        UUID REFERENCES assessment_sessions(id),
    recipient_email   TEXT NOT NULL,
    notification_type TEXT NOT NULL,
        -- 'session_reminder_24h', 'session_completed', 'all_responses_submitted'
    status            TEXT NOT NULL DEFAULT 'pending',
        -- 'pending', 'sent', 'failed'
    scheduled_for     TIMESTAMPTZ NOT NULL,
    sent_at           TIMESTAMPTZ,
    error_message     TEXT,
    created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_pending
    ON notifications(scheduled_for)
    WHERE status = 'pending';
```

**Relationships:**
- FK to `assessments.id`
- FK to `assessment_sessions.id`

**Design Decisions:**
- A background worker polls for pending notifications where `scheduled_for <= NOW()`.
- The partial index `idx_notifications_pending` ensures efficient polling by only indexing rows with `status = 'pending'`.
- Delivery via SendGrid or Azure Communication Services (configured per environment).
- `session_reminder_24h` notifications are auto-created when a session's `scheduled_date` is set.

**Example Queries:**

```sql
-- Pending notifications ready to send
SELECT id, recipient_email, notification_type, assessment_id
FROM notifications
WHERE status = 'pending' AND scheduled_for <= NOW()
ORDER BY scheduled_for
LIMIT 50;

-- Notification delivery stats
SELECT notification_type, status, COUNT(*)
FROM notifications
GROUP BY notification_type, status;
```

---

## 11. AI Features

### 11.1 agent_maturity_assessments

Optional sub-assessment module for evaluating agentic AI maturity using Gartner's AI Agent Assessment Framework.

**Supports:** FR-14 (Agent Maturity Sub-Assessment)

```sql
CREATE TABLE agent_maturity_assessments (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id    UUID NOT NULL REFERENCES assessments(id),
    is_enabled       BOOLEAN DEFAULT FALSE,
    sweet_spot_result TEXT,
        -- 'viable', 'overkill', 'not_ready', 'costs_prohibitive',
        -- 'needs_human_touch', 'reliability_concern', 'realtime_constraint'
    assessed_at      TIMESTAMPTZ DEFAULT NOW(),
    assessed_by      TEXT
);
```

**Relationships:**
- FK to `assessments.id`
- Referenced by `agent_capability_scores.agent_assessment_id`

**Design Decisions:**
- This is an optional module, enabled per assessment. When `is_enabled = FALSE`, the agent maturity tab is hidden in the UI.
- `sweet_spot_result` captures Gartner's "AI Agent Sweet Spot" determination: where traditional automation is insufficient but current agent technology is viable. The non-`viable` values represent the 6 reasons NOT to use agents.

**Example Queries:**

```sql
-- Agent maturity assessment results with capability breakdown
SELECT ama.sweet_spot_result,
       acs.capability, acs.level, acs.level_numeric
FROM agent_maturity_assessments ama
JOIN agent_capability_scores acs ON acs.agent_assessment_id = ama.id
WHERE ama.assessment_id = $1
ORDER BY acs.capability;
```

---

### 11.2 agent_capability_scores

Scores for the 6 agent capabilities across 5 maturity levels.

**Supports:** FR-14 (Agent Maturity Sub-Assessment)

```sql
CREATE TABLE agent_capability_scores (
    id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_assessment_id  UUID NOT NULL REFERENCES agent_maturity_assessments(id),
    capability           TEXT NOT NULL,
        -- 'perception', 'decisioning', 'actioning', 'agency', 'adaptability', 'knowledge'
    level                TEXT NOT NULL,
        -- 'minimal', 'emerging', 'basic', 'intermediate', 'advanced'
    level_numeric        INT NOT NULL CHECK (level_numeric BETWEEN 1 AND 5),
    notes                TEXT,
    UNIQUE(agent_assessment_id, capability)
);
```

**Relationships:**
- FK to `agent_maturity_assessments.id`

**Design Decisions:**
- The 6 capabilities and 5 levels come directly from Gartner's AI Agent Assessment Framework (G00836131).
- `level_numeric` provides a 1--5 scale for calculations while `level` stores the human-readable label.
- `UNIQUE(agent_assessment_id, capability)` ensures exactly one score per capability per agent assessment.

**Example Queries:**

```sql
-- Average agent maturity across all assessments
SELECT acs.capability,
       AVG(acs.level_numeric) AS avg_level,
       COUNT(*) AS assessment_count
FROM agent_capability_scores acs
JOIN agent_maturity_assessments ama ON ama.id = acs.agent_assessment_id
WHERE ama.is_enabled = TRUE
GROUP BY acs.capability
ORDER BY avg_level DESC;
```

---

### 11.3 assessment_value_metrics

Per-assessment metric readings for C-Suite value reporting, distinguishing between time saved and value created.

**Supports:** FR-15 (C-Suite Value Metrics Dashboard)

```sql
CREATE TABLE assessment_value_metrics (
    id                           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id                UUID NOT NULL REFERENCES assessments(id),
    metric_category              TEXT NOT NULL,       -- 'reduce_cost', 'grow_revenue'
    metric_name                  TEXT NOT NULL,
    metric_value                 DOUBLE PRECISION,
    metric_unit                  TEXT,
    time_saved_hours_weekly      DOUBLE PRECISION,
    value_created_hours_weekly   DOUBLE PRECISION,
    data_source                  TEXT,
    recorded_at                  TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, metric_name)
);
```

**Relationships:**
- FK to `assessments.id`

**Design Decisions:**
- Gartner's "productivity paradox" warning drives the separation of `time_saved_hours_weekly` vs `value_created_hours_weekly`. Employees save 5.47 hrs/week from AI tools but only reinvest 1.7 hrs in value-adding work.
- `metric_category` follows Gartner's 10 AI Value Metrics framework: `reduce_cost` (operational efficiency) vs `grow_revenue` (market acceleration).
- `data_source` records where the measurement came from (e.g., "DORA metrics dashboard", "self-reported survey").

**Example Queries:**

```sql
-- C-Suite value dashboard data
SELECT metric_category, metric_name, metric_value, metric_unit,
       time_saved_hours_weekly, value_created_hours_weekly
FROM assessment_value_metrics
WHERE assessment_id = $1
ORDER BY metric_category, metric_name;

-- Productivity paradox check: ratio of value created to time saved
SELECT assessment_id,
       SUM(time_saved_hours_weekly) AS total_saved,
       SUM(value_created_hours_weekly) AS total_value,
       CASE WHEN SUM(time_saved_hours_weekly) > 0
           THEN ROUND((SUM(value_created_hours_weekly) / SUM(time_saved_hours_weekly) * 100)::numeric, 1)
           ELSE 0
       END AS value_capture_pct
FROM assessment_value_metrics
GROUP BY assessment_id;
```

---

### 11.4 assessment_value_velocity

Tracks the speed of AI value creation over time, comparing assessments.

**Supports:** FR-19 (AI Value Velocity Tracking)

```sql
CREATE TABLE assessment_value_velocity (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id           UUID NOT NULL REFERENCES assessments(id),
    baseline_assessment_id  UUID REFERENCES assessments(id),
    adoption_phase          TEXT,
        -- 'experimentation', 'integration', 'transformation', 'innovation'
    score_improvement       DOUBLE PRECISION,
    business_impact_factor  DOUBLE PRECISION,
    time_elapsed_months     DOUBLE PRECISION,
    velocity_score          DOUBLE PRECISION,
    velocity_pattern        TEXT,              -- 'value_drip', 'value_stream'
    calculated_at           TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `assessments.id`
- FK to `assessments.id` (baseline reference)

**Design Decisions:**
- `velocity_score` = `(score_improvement * business_impact_factor) / time_elapsed_months`.
- `velocity_pattern` follows IDC's concept: `value_drip` = slow incremental gains that never compound; `value_stream` = sustained compounding returns.
- `adoption_phase` maps to IDC's four-phase model: Experimentation (0--6mo), Integration (6--12mo), Transformation (12--24mo), Innovation (24+mo).
- Only calculated when a re-assessment exists (i.e., `baseline_assessment_id` is not NULL).

**Example Queries:**

```sql
-- Value velocity for an engagement's re-assessments
SELECT avv.adoption_phase, avv.velocity_score, avv.velocity_pattern,
       avv.score_improvement, avv.time_elapsed_months
FROM assessment_value_velocity avv
JOIN assessments a ON a.id = avv.assessment_id
WHERE a.engagement_id = $1
ORDER BY avv.calculated_at;
```

---

### 11.5 assessment_odm_values

Per-assessment measured values for Outcome-Driven Metrics, linking to the framework-level ODM mappings.

**Supports:** FR-11 (ODM Integration)

```sql
CREATE TABLE assessment_odm_values (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id   UUID NOT NULL REFERENCES assessments(id),
    odm_mapping_id  UUID NOT NULL REFERENCES odm_mappings(id),
    measured_value  TEXT,
    measured_unit   TEXT,
    data_source     TEXT,
    recorded_at     TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, odm_mapping_id)
);
```

**Relationships:**
- FK to `assessments.id`
- FK to `odm_mappings.id`

**Design Decisions:**
- `measured_value` is TEXT (not numeric) because some metrics are qualitative or multi-valued.
- This table bridges the gap between the framework-level ODM definitions (what should be measured) and the assessment-level actual measurements (what was measured).
- `UNIQUE(assessment_id, odm_mapping_id)` ensures one measured value per ODM metric per assessment.

**Example Queries:**

```sql
-- ODM report: metrics with definitions and measured values
SELECT om.capability_id, om.metric_type, om.metric_name,
       om.business_outcome, aov.measured_value, aov.measured_unit,
       aov.data_source
FROM assessment_odm_values aov
JOIN odm_mappings om ON om.id = aov.odm_mapping_id
WHERE aov.assessment_id = $1
ORDER BY om.capability_id, om.metric_type;
```

---

## 12. AI Infrastructure

### 12.1 ai_output_provenance

Tracks provenance of all AI-generated content for transparency and compliance.

**Supports:** NFR-11 (AI Guardrails and Provenance), NFR-15 (Responsible AI)

```sql
CREATE TABLE ai_output_provenance (
    id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id             UUID REFERENCES assessments(id),
    output_type               TEXT NOT NULL,
        -- 'recommendation', 'insight', 'benchmark_comparison', 'board_report_section'
    model_id                  TEXT NOT NULL,
    prompt_hash               TEXT NOT NULL,
    confidence_score          DOUBLE PRECISION,
    human_review_status       TEXT DEFAULT 'pending',
        -- 'pending', 'approved', 'rejected', 'edited'
    reviewed_by               TEXT,
    reviewed_at               TIMESTAMPTZ,
    output_included_in_report BOOLEAN DEFAULT FALSE,
    token_count_input         INT,
    token_count_output        INT,
    created_at                TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_provenance_assessment ON ai_output_provenance(assessment_id);
CREATE INDEX idx_ai_provenance_review
    ON ai_output_provenance(human_review_status)
    WHERE human_review_status = 'pending';
```

**Relationships:**
- FK to `assessments.id`
- Referenced by `ai_cost_records.provenance_id`

**Design Decisions:**
- Gartner research shows LLM agent failure rates of 39.4%--62%. This table ensures all AI outputs are traceable.
- `human_review_status` enforces the human-in-the-loop checkpoint: no AI recommendation reaches a client report without explicit approval.
- `prompt_hash` enables reproducibility analysis without storing potentially sensitive prompts.
- `confidence_score` is model-reported (not always available). Used to flag low-confidence outputs for priority human review.
- The partial index on `human_review_status = 'pending'` optimizes the facilitator's review queue.

**Example Queries:**

```sql
-- Pending AI outputs awaiting human review
SELECT id, output_type, confidence_score, created_at
FROM ai_output_provenance
WHERE assessment_id = $1 AND human_review_status = 'pending'
ORDER BY created_at;

-- AI output approval rate
SELECT human_review_status, COUNT(*) AS count,
       ROUND(COUNT(*)::numeric / SUM(COUNT(*)) OVER () * 100, 1) AS pct
FROM ai_output_provenance
WHERE assessment_id = $1
GROUP BY human_review_status;
```

---

### 12.2 ai_cost_records

Per-invocation cost tracking for all AI features.

**Supports:** NFR-13 (Cost Transparency)

```sql
CREATE TABLE ai_cost_records (
    id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id         UUID REFERENCES engagements(id),
    assessment_id         UUID REFERENCES assessments(id),
    provenance_id         UUID REFERENCES ai_output_provenance(id),
    feature_name          TEXT NOT NULL,
    model_id              TEXT NOT NULL,
    tokens_input          INT NOT NULL,
    tokens_output         INT NOT NULL,
    estimated_cost_usd    NUMERIC(10,6) NOT NULL,
    invocation_timestamp  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_cost_engagement ON ai_cost_records(engagement_id, invocation_timestamp);
```

**Relationships:**
- FK to `engagements.id`
- FK to `assessments.id`
- FK to `ai_output_provenance.id`

**Design Decisions:**
- `estimated_cost_usd` uses `NUMERIC(10,6)` for exact monetary precision (up to $9,999.999999 per invocation).
- `feature_name` identifies which AI feature incurred the cost (e.g., "gap_recommendation", "benchmark_comparison", "board_report_generation").
- The index on `(engagement_id, invocation_timestamp)` supports monthly cost aggregation queries.
- Cost is estimated at invocation time based on the model's pricing. Actual billing may differ slightly.

**Example Queries:**

```sql
-- Monthly AI cost per engagement
SELECT DATE_TRUNC('month', invocation_timestamp) AS month,
       SUM(estimated_cost_usd) AS total_cost,
       SUM(tokens_input) AS total_input_tokens,
       SUM(tokens_output) AS total_output_tokens
FROM ai_cost_records
WHERE engagement_id = $1
GROUP BY DATE_TRUNC('month', invocation_timestamp)
ORDER BY month;

-- Cost by AI feature
SELECT feature_name, COUNT(*) AS invocations,
       SUM(estimated_cost_usd) AS total_cost,
       AVG(estimated_cost_usd) AS avg_cost_per_call
FROM ai_cost_records
WHERE engagement_id = $1
GROUP BY feature_name
ORDER BY total_cost DESC;

-- Budget alert check
SELECT acr.engagement_id,
       SUM(acr.estimated_cost_usd) AS month_spend,
       abc.monthly_cap_usd,
       abc.alert_threshold_pct,
       ROUND((SUM(acr.estimated_cost_usd) / abc.monthly_cap_usd * 100)::numeric, 1) AS usage_pct
FROM ai_cost_records acr
JOIN ai_budget_caps abc ON abc.engagement_id = acr.engagement_id
WHERE acr.invocation_timestamp >= DATE_TRUNC('month', NOW())
GROUP BY acr.engagement_id, abc.monthly_cap_usd, abc.alert_threshold_pct
HAVING SUM(acr.estimated_cost_usd) / abc.monthly_cap_usd * 100 >= abc.alert_threshold_pct;
```

---

### 12.3 ai_budget_caps

Per-engagement monthly spending caps for AI features.

**Supports:** NFR-13 (Cost Transparency)

```sql
CREATE TABLE ai_budget_caps (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id       UUID NOT NULL REFERENCES engagements(id) UNIQUE,
    monthly_cap_usd     NUMERIC(10,2),
    alert_threshold_pct INT DEFAULT 80,
    cap_set_by          TEXT,
    cap_set_at          TIMESTAMPTZ DEFAULT NOW()
);
```

**Relationships:**
- FK to `engagements.id` (one-to-one, enforced by UNIQUE)

**Design Decisions:**
- `UNIQUE` on `engagement_id` ensures exactly one budget cap per engagement.
- `alert_threshold_pct` defaults to 80%, meaning an alert fires when 80% of the monthly cap is consumed.
- `monthly_cap_usd` can be NULL, indicating no cap is set (unlimited spending).
- Budget enforcement is at the application level -- the Rust backend checks the cap before invoking the Python AI Agent Service.

**Example Queries:**

```sql
-- All budget caps with current month spend
SELECT abc.engagement_id, c.name AS customer_name,
       abc.monthly_cap_usd, abc.alert_threshold_pct,
       COALESCE(SUM(acr.estimated_cost_usd), 0) AS month_spend
FROM ai_budget_caps abc
JOIN engagements e ON e.id = abc.engagement_id
JOIN customers c ON c.id = e.customer_id
LEFT JOIN ai_cost_records acr
    ON acr.engagement_id = abc.engagement_id
    AND acr.invocation_timestamp >= DATE_TRUNC('month', NOW())
GROUP BY abc.engagement_id, c.name, abc.monthly_cap_usd, abc.alert_threshold_pct;
```

---

## 13. Complete Index Catalog

All indexes across the 27 tables, organized by access pattern.

| Index Name | Table | Column(s) | Type | Purpose |
|------------|-------|-----------|------|---------|
| `idx_engagements_customer` | engagements | customer_id | B-tree | Join customers to engagements |
| `idx_assessments_engagement` | assessments | engagement_id | B-tree | Join engagements to assessments |
| `idx_assessments_status` | assessments | status | B-tree | Dashboard pipeline grouping |
| `idx_responses_assessment` | assessment_responses | assessment_id | B-tree | Fetch all responses for scoring |
| `idx_responses_capability` | assessment_responses | capability | B-tree | Analytical filter by capability |
| `idx_responses_pillar` | assessment_responses | pillar | B-tree | Analytical filter by pillar |
| `idx_scores_assessment` | assessment_scores | assessment_id | B-tree | Fetch pillar scores |
| `idx_capability_scores_assessment` | capability_scores | assessment_id | B-tree | Fetch capability scores |
| `idx_audit_entity` | audit_log | entity_type, entity_id | B-tree (composite) | Entity activity lookup |
| `idx_audit_actor` | audit_log | actor_email | B-tree | User activity report |
| `idx_audit_created` | audit_log | created_at | B-tree | Time-range audit queries |
| `idx_generated_reports_assessment` | generated_reports | assessment_id | B-tree | Report listing per assessment |
| `idx_notifications_pending` | notifications | scheduled_for | Partial (WHERE status='pending') | Efficient notification polling |
| `idx_ai_provenance_assessment` | ai_output_provenance | assessment_id | B-tree | AI output listing |
| `idx_ai_provenance_review` | ai_output_provenance | human_review_status | Partial (WHERE ='pending') | Review queue |
| `idx_ai_cost_engagement` | ai_cost_records | engagement_id, invocation_timestamp | B-tree (composite) | Monthly cost aggregation |
| `idx_customers_pending_anonymization` | customers | deleted_at | Partial (WHERE deleted_at IS NOT NULL AND anonymized_at IS NULL) | GDPR anonymization job |

**Notes on indexes not listed above:**
- All primary keys automatically create unique B-tree indexes.
- All `UNIQUE` constraints automatically create unique B-tree indexes (e.g., `assessment_responses(assessment_id, question_id)`).
- Foreign key columns without explicit indexes may need indexes added based on query patterns during development.

---

## 14. Migration Strategy

### 14.1 Current State

The current production schema consists of 2 tables with JSONB columns:

**Migration 001: `customers`** (file: `app/src/backend-rust/migrations/001_create_customers.sql`)

```sql
CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,                     -- Will become UUID
    name TEXT NOT NULL,
    industry TEXT NOT NULL DEFAULT '',
    region TEXT NOT NULL DEFAULT '',
    account_manager TEXT NOT NULL DEFAULT '',
    tshirt_size TEXT NOT NULL DEFAULT 'M',
    total_developers INTEGER NOT NULL DEFAULT 0,
    contact_name TEXT,
    contact_email TEXT,
    account_team JSONB NOT NULL DEFAULT '[]'::jsonb,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Migration 002: `assessments`** (file: `app/src/backend-rust/migrations/002_create_assessments.sql`)

```sql
CREATE TABLE IF NOT EXISTS assessments (
    id TEXT PRIMARY KEY,                     -- Will become UUID
    customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    version TEXT NOT NULL DEFAULT '2.3',
    status TEXT NOT NULL DEFAULT 'draft',
    current_session INTEGER NOT NULL DEFAULT 1,
    sessions JSONB NOT NULL DEFAULT '[]'::jsonb,     -- Will normalize to assessment_sessions
    responses JSONB NOT NULL DEFAULT '[]'::jsonb,    -- Will normalize to assessment_responses
    scores JSONB NOT NULL DEFAULT '[]'::jsonb,       -- Will normalize to assessment_scores + capability_scores
    overall_score DOUBLE PRECISION,
    overall_level TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);
```

### 14.2 Migration Plan

Migration 003 (`migrations/003_normalize_and_extend.sql`) is a single transactional migration with 6 phases:

| Phase | Action | Details |
|-------|--------|---------|
| **A** | CREATE new tables | 25 new tables (everything except customers and assessments) |
| **B** | ALTER assessments | Add `engagement_id`, `customer_id` (UUID FK), `scope`, `scope_name`, `total_developers`, `framework_version`, `pe_readiness_score`, `pe_readiness_level`, `ai_readiness_score`, `human_readiness_score`, `readiness_quadrant`, `reopened_at/by/justification`, `baseline_assessment_id`, `assessment_sequence`, status CHECK constraint |
| **C** | ETL JSONB to normalized | Migrate `sessions` JSONB to `assessment_sessions` rows; `responses` JSONB to `assessment_responses` rows; `scores` JSONB to `assessment_scores` + `capability_scores` rows |
| **D** | DROP JSONB columns | Remove `sessions`, `responses`, `scores` columns from assessments |
| **E** | CREATE indexes | All indexes listed in Section 13 |
| **F** | ALTER PK types | Convert `customers.id` from TEXT to UUID (`ALTER COLUMN id TYPE UUID USING id::uuid`); cascades to `assessments.customer_id` |

The entire migration is wrapped in `BEGIN; ... COMMIT;`. If any phase fails, the entire migration rolls back.

### 14.3 JSONB ETL Detail

Phase C extracts data from JSONB arrays into normalized rows:

```sql
-- Sessions JSONB -> assessment_sessions rows
INSERT INTO assessment_sessions (assessment_id, session_number, name, status)
SELECT a.id,
       (s->>'session')::int,
       s->>'name',
       CASE s->>'status'
           WHEN 'not-started' THEN 'not-started'
           WHEN 'completed'   THEN 'completed'
           ELSE s->>'status'
       END
FROM assessments a, jsonb_array_elements(a.sessions) AS s
WHERE jsonb_array_length(a.sessions) > 0;

-- Responses JSONB -> assessment_responses rows
INSERT INTO assessment_responses (
    assessment_id, question_id, pillar, capability, selected_level, evidence_text
)
SELECT a.id,
       r->>'question_id',
       (r->>'pillar')::int,
       r->>'capability',
       (r->>'selected_level')::double precision,
       r->>'evidence_text'
FROM assessments a, jsonb_array_elements(a.responses) AS r
WHERE jsonb_array_length(a.responses) > 0;

-- Scores JSONB -> assessment_scores + capability_scores rows
-- (Structure depends on the current JSONB schema of the scores column)
```

### 14.4 Column Type Changes

These changes resolve conflicts identified during SDD validation:

| Column | Current Type | Target Type | Resolution ID |
|--------|-------------|-------------|---------------|
| `customers.id` | TEXT | UUID | C1 |
| `assessments.id` | TEXT | UUID | C1 |
| `assessments.customer_id` | TEXT | UUID | C1 |
| `selected_level` (Rust models) | i32 | f64 (DOUBLE PRECISION) | C4 |

All new tables use native UUID from the start. The TEXT-to-UUID conversion uses `ALTER COLUMN id TYPE UUID USING id::uuid`, which requires all existing IDs to be valid UUID strings.

---

*This document was generated from SDD v2.2.0 and validated against live codebase migrations 001 and 002. All 27 tables are documented with their complete DDL, relationships, indexes, and example queries.*
