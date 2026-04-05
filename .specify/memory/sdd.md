---
title: "AI Maturity Assessment Platform — Complete Specification Document"
description: "Comprehensive SDD with 20 functional requirements, 15 non-functional requirements, and enrichments from 20 Gartner/IDC research reports"
author: "Paula Silva"
date: "2026-04-03"
version: "2.2.0"
status: "review"
tags: ["SDD", "AI Maturity", "Assessment Platform", "Gartner", "IDC", "Agentic AI", "Requirements"]
---

# AI Maturity Assessment Platform — Complete Specification Document

> Definitive specification for the AI-Native Software Delivery Maturity Assessment Client Platform (Sub-Project 1), enriched with insights from 20 Gartner and IDC research reports on agentic AI, value metrics, and enterprise AI maturity.

## Change Log

| Version | Date       | Author      | Changes |
|---------|------------|-------------|---------|
| 1.0.0   | 2026-04-03 | Paula Silva | Initial Phase 3 answers (16 questions) + FR-01 to FR-10 + NFR-01 to NFR-10 |
| 2.0.0   | 2026-04-03 | Paula Silva | Full enrichment with 20 Gartner/IDC research insights. Added FR-11 to FR-20, NFR-11 to NFR-15. Database schema, implementation phasing, research-to-framework mapping. |
| 2.1.0   | 2026-04-03 | Paula Silva | Added Section 9 (Technical Architecture) — Pragmatic Balanced approach. System topology, module structure, scoring extensions, GraphQL API surface, auth/RBAC, evidence storage, Python report service, frontend architecture, data flows, migration strategy, Docker/Azure deployment, complete file manifest. |
| 2.2.0   | 2026-04-03 | Paula Silva | Added Section 10 (Validation Findings). 9 CONFLICTS resolved (PK types, customers columns, auth roles, strategy mappings, overall score formula bug). 13 GAPS mapped to phases. 12 new tables added for missing FR/NFR coverage (generated_reports, notifications, agent_maturity, value_metrics, value_velocity, ai_provenance, ai_cost, export_jobs, GDPR support). Total schema: 27 tables. |

## Table of Contents

- [AI Maturity Assessment Platform — Complete Specification Document](#ai-maturity-assessment-platform--complete-specification-document)
  - [Change Log](#change-log)
  - [Table of Contents](#table-of-contents)
  - [1. Document Scope \& Research Sources](#1-document-scope--research-sources)
    - [1.1 Research Reports Analyzed](#11-research-reports-analyzed)
  - [2. Architecture Decisions — Phase 3 Clarification Answers](#2-architecture-decisions--phase-3-clarification-answers)
    - [2.1 Hierarchy \& Multi-Tenancy (A1–A3)](#21-hierarchy--multi-tenancy-a1a3)
    - [2.2 Scoring Engine — Gaps Resolved (B4–B7)](#22-scoring-engine--gaps-resolved-b4b7)
    - [2.3 Roles \& Workflow (C8–C10)](#23-roles--workflow-c8c10)
    - [2.4 Evidence \& Storage (D11–D12)](#24-evidence--storage-d11d12)
    - [2.5 Stack \& API Boundaries (E13–E14)](#25-stack--api-boundaries-e13e14)
    - [2.6 Critical Design Decisions (F15–F16)](#26-critical-design-decisions-f15f16)
  - [3. Functional Requirements](#3-functional-requirements)
    - [3.1 Core Platform Requirements (FR-01 to FR-10)](#31-core-platform-requirements-fr-01-to-fr-10)
      - [FR-01: Assessment Lifecycle State Machine](#fr-01-assessment-lifecycle-state-machine)
      - [FR-02: Consolidated View (Multi-Area)](#fr-02-consolidated-view-multi-area)
      - [FR-03: Report Generation](#fr-03-report-generation)
      - [FR-04: Session Scheduling \& Notifications](#fr-04-session-scheduling--notifications)
      - [FR-05: Assessment Comparison (Re-Assessment)](#fr-05-assessment-comparison-re-assessment)
      - [FR-06: Audit Trail](#fr-06-audit-trail)
      - [FR-07: Facilitator Dashboard](#fr-07-facilitator-dashboard)
      - [FR-08: Client Dashboard (Assessment Lead)](#fr-08-client-dashboard-assessment-lead)
      - [FR-09: Search \& Filters](#fr-09-search--filters)
      - [FR-10: Data Export](#fr-10-data-export)
    - [3.2 Research-Enriched Requirements (FR-11 to FR-20)](#32-research-enriched-requirements-fr-11-to-fr-20)
      - [FR-11: Outcome-Driven Metrics (ODM) Integration](#fr-11-outcome-driven-metrics-odm-integration)
      - [FR-12: Business Case Classification (Defend/Extend/Upend)](#fr-12-business-case-classification-defendextendupend)
      - [FR-13: AI Readiness × Human Readiness Dual-Axis Assessment](#fr-13-ai-readiness--human-readiness-dual-axis-assessment)
      - [FR-14: AI Agent Maturity Sub-Assessment](#fr-14-ai-agent-maturity-sub-assessment)
      - [FR-15: C-Suite Value Metrics Dashboard](#fr-15-c-suite-value-metrics-dashboard)
      - [FR-16: Board-Ready Executive Report (BOARD Framework)](#fr-16-board-ready-executive-report-board-framework)
      - [FR-17: Industry Benchmarks \& Comparative Analytics](#fr-17-industry-benchmarks--comparative-analytics)
      - [FR-18: Knowledge Management Maturity Alignment](#fr-18-knowledge-management-maturity-alignment)
      - [FR-19: AI Value Velocity Tracking](#fr-19-ai-value-velocity-tracking)
      - [FR-20: Metric Quality \& Reliability Scoring](#fr-20-metric-quality--reliability-scoring)
    - [3.3 Functional Requirements Summary](#33-functional-requirements-summary)
  - [4. Non-Functional Requirements](#4-non-functional-requirements)
    - [4.1 Core NFRs (NFR-01 to NFR-10)](#41-core-nfrs-nfr-01-to-nfr-10)
      - [NFR-01: Performance](#nfr-01-performance)
      - [NFR-02: Scalability](#nfr-02-scalability)
      - [NFR-03: Availability \& Resilience](#nfr-03-availability--resilience)
      - [NFR-04: Security](#nfr-04-security)
      - [NFR-05: Observability](#nfr-05-observability)
      - [NFR-06: Data Retention \& Compliance](#nfr-06-data-retention--compliance)
      - [NFR-07: Localization (i18n)](#nfr-07-localization-i18n)
      - [NFR-08: Accessibility (a11y)](#nfr-08-accessibility-a11y)
      - [NFR-09: Testability](#nfr-09-testability)
      - [NFR-10: DevOps \& CI/CD](#nfr-10-devops--cicd)
    - [4.2 Research-Enriched NFRs (NFR-11 to NFR-15)](#42-research-enriched-nfrs-nfr-11-to-nfr-15)
      - [NFR-11: AI-Specific Reliability \& Guardrails](#nfr-11-ai-specific-reliability--guardrails)
      - [NFR-12: Assessment Data Interoperability](#nfr-12-assessment-data-interoperability)
      - [NFR-13: Cost Transparency for AI Features](#nfr-13-cost-transparency-for-ai-features)
      - [NFR-14: Change Management Readiness Indicators](#nfr-14-change-management-readiness-indicators)
      - [NFR-15: Responsible AI Compliance Checks](#nfr-15-responsible-ai-compliance-checks)
    - [4.3 Non-Functional Requirements Summary](#43-non-functional-requirements-summary)
  - [5. Normalized Database Schema](#5-normalized-database-schema)
  - [6. Implementation Priority \& Phasing](#6-implementation-priority--phasing)
  - [7. Key Research Insights — Impact on Framework](#7-key-research-insights--impact-on-framework)
  - [8. Glossary](#8-glossary)
  - [9. Technical Architecture](#9-technical-architecture)
    - [9.1 Architecture Approach](#91-architecture-approach)
    - [9.2 System Topology](#92-system-topology)
    - [9.3 Backend Module Structure](#93-backend-module-structure)
    - [9.4 Scoring Engine Extensions](#94-scoring-engine-extensions)
    - [9.5 GraphQL API Surface](#95-graphql-api-surface)
    - [9.6 Authentication \& Authorization](#96-authentication--authorization)
    - [9.7 Evidence Storage](#97-evidence-storage)
    - [9.8 Python Report Service](#98-python-report-service)
    - [9.9 Frontend Architecture](#99-frontend-architecture)
    - [9.10 Data Flows](#910-data-flows)
    - [9.11 Migration Strategy](#911-migration-strategy)
    - [9.12 Docker Compose \& Azure Deployment](#912-docker-compose--azure-deployment)
    - [9.13 Files to Create, Modify, and Delete](#913-files-to-create-modify-and-delete)
  - [10. Validation Findings \& Enrichments](#10-validation-findings--enrichments)
    - [10.1 SDD vs Codebase Consistency](#101-sdd-vs-codebase-consistency)
      - [CONFLICTS (must resolve before implementation)](#conflicts-must-resolve-before-implementation)
      - [GAPS (SDD requires, code doesn't have yet)](#gaps-sdd-requires-code-doesnt-have-yet)
      - [INCOMPLETE (SDD is vague where precision is needed)](#incomplete-sdd-is-vague-where-precision-is-needed)
    - [10.2 Schema vs Requirements Coverage](#102-schema-vs-requirements-coverage)
      - [Full Coverage (no changes needed)](#full-coverage-no-changes-needed)
      - [Partial Coverage (needs enrichment)](#partial-coverage-needs-enrichment)
      - [Missing Coverage (new tables required)](#missing-coverage-new-tables-required)
    - [10.3 Recommended Schema Additions](#103-recommended-schema-additions)
    - [10.4 Validation Summary](#104-validation-summary)
  - [References](#references)

---

## 1. Document Scope & Research Sources

This specification document serves as the definitive reference for the AI Maturity Assessment Client Platform. It answers all Phase 3 clarification questions, defines complete functional and non-functional requirements, and enriches the framework with insights from 20 analyst research reports read in their entirety.

Version 2.0 expands significantly on v1.0 by incorporating research-backed frameworks such as Gartner's **Outcome-Driven Metrics (ODMs)**, the **3 Business Cases of GenAI Value** (Defend/Extend/Upend), the **AI Agent Assessment Framework** (6 capabilities × 5 levels), IDC's **AI Value Creation Speed** model, and the **Golden Path to AI Value** (AI Readiness × Human Readiness). These additions make the platform not just an assessment tool, but an industry-aligned advisory engine.

### 1.1 Research Reports Analyzed

| # | Report Title | Source | Pages | Key Insight for Platform |
|---|-------------|--------|-------|--------------------------|
| 1 | 3 Irreversible Impacts of Agentic AI on Work | Gartner | 12 | Role restructuring metrics for L3-L4 maturity |
| 2 | 5 Agentic AI Capabilities for Autonomy to Adoption | Gartner | 7 | 5 capabilities mapping to assessment questions |
| 3 | 10 AI Value Metrics That Matter to the C-Suite | Gartner | 10 | ROE metrics framework — reduce cost + grow revenue |
| 4 | Agentic AI Benchmarks Across Enterprise and HR | Gartner | 8 | Agent deployment benchmarks by function |
| 5 | AI-Driven Methods for Cost-Efficiency | Gartner | 9 | Cost optimization KPIs for scoring criteria |
| 6 | Assessing GenAI for Modernizing Legacy Code | Gartner | 20 | 80% accuracy / 30% acceptance benchmarks |
| 7 | How to Interpret 2025 AI Index Report Insights | Gartner | 18 | LLM failure rates (39–62%) for risk scoring |
| 8 | How to Present to the Board on AI | Gartner | 9 | BOARD framework for executive reports |
| 9 | IDC Agentic AI Platforms and Strategies | IDC | 1 | Platform strategy classification |
| 10 | IDC 2026: Deeper Maturity in the Agentic Era | IDC | 13 | 53% GenAI SaaS / 17% agentic enterprisewide |
| 11 | IDC Enterprise Applications and Agent Strategies | IDC | 1 | Agent strategy patterns |
| 12 | IDC The Speed of AI Value Creation | IDC | 12 | Only 45% projects deliver measurable value |
| 13 | Knowledge Management Maturity Assessment | Gartner | 3 | 6-pillar KM maturity model alignment |
| 14 | Outcome-Driven Metrics for the Digital Era | Gartner | 20 | ODM framework — above/below the line metrics |
| 15 | Productivity Gains Alone Won't Pay for AI | Gartner | 9 | 5.47 hrs saved but only 1.7 hrs on value work |
| 16 | Select Reliable Metrics to Assess Strategy | Gartner | 15 | OGSIM, 10-18 metrics sweet spot, Metric Review Tree |
| 17 | The 3 Business Cases of GenAI Value | Gartner | 15 | Defend/Extend/Upend — ROE $500 vs ROI 134% |
| 18 | Tool: AI Agent Assessment Framework | Gartner | 3 | 6 capabilities × 5 levels assessment tool |
| 19 | Walking the Golden Path to AI Value | Gartner | 10 | AI Readiness × Human Readiness dual axis |
| 20 | When to Use or Not to Use AI Agents | Gartner | 17 | Agent sweet spot + 6 unsuitability criteria |

---

## 2. Architecture Decisions — Phase 3 Clarification Answers

This section summarizes the 16 definitive architecture decisions organized by domain. These answers guide the entire system design for Sub-Project 1 (Client Platform Core).

### 2.1 Hierarchy & Multi-Tenancy (A1–A3)

**A1: Engagement vs Assessment** — Three-tier model: Customer → Engagement → Assessment(s). An Engagement represents a consulting project (e.g., "AI Maturity Assessment with Contoso Q1 FY26"). An Engagement can contain multiple Assessments: 1 org-wide + N per-team, or baseline + re-assessment.

**A2: Multi-Area Assessments** — Each area answers all 171 questions independently. Consolidated view aggregates scores via weighted average by `total_developers` per area. Cross-area heatmap identifies dispersion gaps > 1.5 levels.

**A3: Multi-Tenancy & Deployment** — Dual deployment: Azure (production multi-tenant) + Docker Compose (local demo/offline). Services abstracted via environment variables.

| Service | Azure (Production) | Docker Local |
|---------|-------------------|--------------|
| Object Storage | Azure Blob Storage | Azurite (same SDK) |
| Database | PostgreSQL Flexible Server | PostgreSQL 16 Docker |
| Auth/IdP | Microsoft Entra ID (JWT) | Dev-mode mock / Keycloak |
| Report Service | Python on Azure Container Apps | Python Docker container |
| AI Agents | Python + Azure OpenAI | Python + local/mock LLM |

### 2.2 Scoring Engine — Gaps Resolved (B4–B7)

**B4: Half-Points (0.5)** — `selected_level` changes from `i32` to `f64` across the entire system. Valid values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4. The SUMPRODUCT formula already operates on f64 internally.

**B5: PE Readiness Score** — Filtered SUMPRODUCT using only questions where `pe: true`. Produces a parallel score (0–4) with independent maturity level and per-pillar breakdown.

**B6: Gap Prioritization (P0–P3)** — Formula: `priority_score = capability_weight × (target_level - current_score)`. Thresholds: P0 ≥ 6.0, P1 = 4.0–5.9, P2 = 2.0–3.9, P3 < 2.0. Manual override preserved with audit trail.

**B7: Target Levels** — Default L3 for all capabilities. Override per capability by facilitator or auto-suggested by activated strategies (S1–S7). Persisted per assessment in `capability_targets` table.

### 2.3 Roles & Workflow (C8–C10)

| Role | Can See Scores | Can Submit Responses | Can Override Scores | Can Configure Framework |
|------|---------------|---------------------|--------------------|-----------------------|
| Admin | Yes | No | No | No (Sub-Project 4 only) |
| Facilitator | Yes | No (observes) | Yes (with justification) | No |
| Assessment Lead | After Session 5 only | Yes | No (reviews with facilitator) | No |
| Customer/Respondent | No (until completed) | Yes | No | No |
| Viewer | Yes (read-only) | No | No | No |

**C9: Score Override Flow** — The review flow in Session 5: auto-calculate → joint review (facilitator + assessment lead) → override with justification → recalculate. Both original and adjusted scores are preserved for full transparency. Each override records: `question_id`, `original_score`, `adjusted_score`, `justification`, `adjusted_by`, `adjusted_at`.

**C10: Admin Role** — Framework customization is exclusive to the Admin Platform (Sub-Project 4). In the Client Platform, the framework is read-only. The only customization allowed is adjusting targets per capability (B7) and score overrides (C9).

### 2.4 Evidence & Storage (D11–D12)

**D11: Evidence Upload** — Accepted types: PDF, DOCX, XLSX, PPTX, PNG, JPG, GIF, CSV, JSON, and external URLs. Limits: 25MB per file, 5 files per question, 500MB total per assessment. Storage: Azure Blob (prod) / Azurite (local). Path: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{filename}`.

**D12: Evidence Granularity** — Per question (not per capability). During assessment, the facilitator validates evidence for each response individually. The evidence model:

```rust
pub struct QuestionEvidence {
    pub text: Option<String>,           // Free text (backward compatible)
    pub files: Vec<EvidenceFile>,       // Uploaded files
    pub links: Vec<EvidenceLink>,       // External URLs
}
```

### 2.5 Stack & API Boundaries (E13–E14)

**E13: Python FastAPI — Role** — Two internal services: (1) Report Generation (PDF/DOCX via python-docx + WeasyPrint), (2) AI Agent Service (LangChain/LangGraph + Azure OpenAI). Python receives calculated data from Rust and transforms into documents or AI analyses. No direct database access.

**E14: API Gateway** — Rust is the sole public GraphQL endpoint. Python services are internal REST only.

```
Frontend → Rust (GraphQL, port 3001) → PostgreSQL
                ↓ (internal HTTP)
            Python Report Service (REST, port 3002) → Azure Blob (PDFs)
            Python AI Agent Service (REST, port 3003) → Azure OpenAI
```

The frontend never calls Python directly. Rust exposes mutations like `generateReport(assessmentId, reportType)` that internally call the Python services. Communication is REST (no GraphQL between internal services). Topology is identical in both Azure and Docker — only the underlying infrastructure differs.

### 2.6 Critical Design Decisions (F15–F16)

**F15: JSONB → Normalized Tables** — Full normalization. Migration plan:

| Current | Migrates To |
|---------|-------------|
| `assessments.responses` (JSONB) | `assessment_responses` (relational table) |
| `assessments.scores` (JSONB) | `assessment_scores` + `capability_scores` + `question_scores` |
| `assessments.sessions` (JSONB) | `assessment_sessions` (relational table) |

Benefits: trivial cross-area SQL queries, proper indexes for analytics, foreign keys for referential integrity, no JSONB parsing overhead.

**F16: Framework Hot-Reload** — Phase 1 (now): JSON file loaded at startup with `POST /admin/reload-framework` endpoint. Phase 2 (Sub-Project 4): Framework stored in PostgreSQL with in-memory cache (5-min TTL). Assessments pinned to `framework_version` at creation time — ongoing assessments never change mid-stream.

---

## 3. Functional Requirements

Requirements FR-01 through FR-10 cover core platform functionality. Requirements FR-11 through FR-20 are **new additions derived from the 20 Gartner/IDC research reports**, designed to transform the platform from a simple assessment tool into an industry-aligned advisory engine.

### 3.1 Core Platform Requirements (FR-01 to FR-10)

#### FR-01: Assessment Lifecycle State Machine

**Priority: P0 — Core**

The assessment follows a controlled state machine with these transitions:

```
draft → in_progress → scoring → review → completed → archived
                ↑                   |
                +------- reopened --+
```

- **draft:** Assessment created, no responses submitted. Can be deleted.
- **in_progress:** At least one response submitted. Sessions can be in any state.
- **scoring:** All 6 sessions completed (or marked as skip). Auto-calculate triggers automatically.
- **review:** Scores calculated, Assessment Lead and Facilitator review jointly (Session 5). Overrides happen here.
- **completed:** Scores finalized, reports generated, delivered to client.
- **archived:** Old assessment, retained for history and comparison.
- **reopened:** A completed assessment can be reopened by the facilitator (with justification) for corrections. Generates audit log entry.

#### FR-02: Consolidated View (Multi-Area)

**Priority: P1 — After multi-area implementation**

When an Engagement has multiple assessments (multi-area), the system generates a consolidated view that:

- Calculates weighted average of each area's scores, weighted by `total_developers` per scope.
- Produces a cross-area heatmap: rows = capabilities, columns = areas/teams, cells = score (color-coded L0–L4).
- Identifies dispersion gaps: capabilities where the difference between highest and lowest scoring area is > 1.5 levels (indicates organizational misalignment).
- Consolidated view is calculated on-the-fly (not persisted as assessment). Exportable as report.

#### FR-03: Report Generation

**Priority: P1 — Depends on Python Report Service**

| Report Type | Format | Trigger | Content |
|------------|--------|---------|---------|
| Score Justification | PDF + DOCX | After Session 5 | Scores by capability with formula, evidence cited, overrides justified |
| Gap Analysis | PDF + DOCX | After Session 5 | Gaps P0–P3, targets vs current, heatmap visual |
| Roadmap | PDF + DOCX + PPTX | After Session 6 | Strategies S1–S7, timeline by phase, quick wins vs strategic |
| Executive Summary | PDF + PPTX | After Session 6 | 2–3 pages, overall score, top 5 gaps, 3 priority strategies |

All reports generated in 3 languages: en, es, pt-br (per engagement language setting).

#### FR-04: Session Scheduling & Notifications

**Priority: P2 — Nice to have for v1**

The facilitator can schedule each session with date/time (`scheduled_date`). System sends email reminders 24h before (via SendGrid or Azure Communication Services). Assessment Lead receives notification when a session is completed. Facilitator receives notification when all respondents complete their responses for a session.

#### FR-05: Assessment Comparison (Re-Assessment)

**Priority: P2 — After v1 baseline**

When an Engagement has assessments from different periods (baseline vs re-assessment):

- Comparison view: delta per capability (↑ +0.8, ↓ -0.3, → 0).
- Improvement rate: `(new_score - old_score) / time_elapsed_months`.
- Flags capabilities that regressed (negative delta) with attention indicator.
- Generates a Progress Report showing visual evolution (radar chart before/after).

#### FR-06: Audit Trail

**Priority: P0 — Required for compliance**

Every significant action logged to `audit_log` table:

```sql
CREATE TABLE audit_log (
    id UUID PRIMARY KEY,
    entity_type TEXT NOT NULL,      -- 'assessment', 'response', 'customer', 'engagement'
    entity_id UUID NOT NULL,
    action TEXT NOT NULL,           -- 'created', 'updated', 'deleted', 'score_override', 'status_change', 'reopened'
    actor_email TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    details JSONB,                  -- Payload with old/new values
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

Audited events: creation/edit of customers, assessment status changes, response submission, score overrides, report generation, assessment reopen, deletion of any entity.

#### FR-07: Facilitator Dashboard

**Priority: P0 — Main screen for facilitators**

- **Pipeline view:** Assessments grouped by status (draft / in_progress / review / completed), Kanban-style.
- **Calendar view:** Sessions scheduled in the next 30 days.
- **Global metrics:** Total assessments completed, average maturity score across customers, distribution by maturity level (bar chart).
- **Alerts:** Assessments stalled > 30 days in `in_progress`, sessions scheduled without confirmation.

#### FR-08: Client Dashboard (Assessment Lead)

**Priority: P1 — After auth flow**

- Progress view: % of questions answered, sessions completed vs pending.
- When in `completed`: final scores, reports for download, comparison with previous assessment (if exists).
- Does NOT show: partial scores during filling, data from other clients, framework configuration.

#### FR-09: Search & Filters

**Priority: P1 — Enabled by schema normalization**

- Search by customer name, industry, region, account manager.
- Filter assessments by status, maturity level range, date range, facilitator.
- Analytical filters: "show all customers with score < L2 in Security & Governance" (normalized SQL query).

#### FR-10: Data Export

**Priority: P2 — CSV/JSON export**

- Export complete assessment as JSON (for backup or external integration).
- Export scores as CSV (for Excel/Power BI analysis).
- Export raw responses as CSV (for detailed analysis).
- Bulk export: all assessments from a customer or engagement.

---

### 3.2 Research-Enriched Requirements (FR-11 to FR-20)

> **These 10 requirements are derived from insights across 20 Gartner and IDC research reports.** They elevate the platform from a basic assessment tool to an industry-aligned advisory engine with built-in analyst frameworks, benchmarks, and outcome-driven metrics.

#### FR-11: Outcome-Driven Metrics (ODM) Integration

**Priority: P1 — Enriches every assessment report with business-aligned metrics**

Integrate Gartner's Outcome-Driven Metrics framework into the assessment output. For each capability, the system maps operational metrics ("below the line" — e.g., deployment frequency, test coverage) to business outcomes ("above the line" — e.g., time-to-market reduction, revenue impact). This transforms raw scores into business language that resonates with C-suite stakeholders.

| Metric Type | Example | Maps To |
|------------|---------|---------|
| Operational (Below Line) | Deployment frequency: 4×/week | Capability: CI/CD Pipeline (P1-C2) |
| Business (Above Line) | Time-to-market: -35% | Pillar 1: AI-Native Software Delivery |
| Leading Indicator | AI pair-programming adoption: 78% | Strategy S3: Intelligent IDE |
| Lagging Indicator | Defect escape rate: -42% | Capability: Quality & Testing (P1-C4) |

*Source: Gartner — Outcome-Driven Metrics for the Digital Era (G00821655)*

#### FR-12: Business Case Classification (Defend/Extend/Upend)

**Priority: P1 — Prevents the "productivity trap" identified by Gartner research**

For each recommended strategy (S1–S7), classify its business case using Gartner's 3-tier model:

- **DEFEND** — Return on Employee (~$500/worker savings). Productivity gains — time saved, error reduction.
- **EXTEND** — Return on Investment (~134% ROI). Process transformation — new workflows, automated pipelines.
- **UPEND** — Return on Future. Strategic bets on new business models enabled by AI.

The system alerts when >50% of recommendations fall into the "Defend" category, as Gartner shows this pattern correlates with underinvestment. **Ideal portfolio: 10% Defend, 80% Extend, 10% Upend.**

50% of current GenAI investment is in "Defend" cases, but CxOs expect financial ROI that will never materialize from pure productivity savings. The platform must surface this mismatch.

*Source: Gartner — The 3 Business Cases of Generative AI Value (G00823006)*

#### FR-13: AI Readiness × Human Readiness Dual-Axis Assessment

**Priority: P2 — Adds strategic advisory dimension beyond technical scoring**

Implement the "You Are Here" GPS model from Gartner's Golden Path research. The platform assesses both axes independently:

- **AI Readiness:** Technical infrastructure, data quality, AI tooling maturity.
- **Human Readiness:** Skills, change management capability, organizational culture.

Only 11% of organizations score high on both. The assessment output shows the customer's position on the 2×2 quadrant and recommends different strategies per quadrant:

| Quadrant | AI Ready? | Human Ready? | Strategy Focus |
|----------|-----------|-------------|----------------|
| Ideal (11%) | High | High | Scale AI initiatives, pursue Upend business cases |
| Tech-First (29%) | High | Low | Invest in change management (+100-200 days per AI project) |
| People-First (24%) | Low | High | Accelerate technical infrastructure, data platform |
| Starting (36%) | Low | Low | Begin with Defend cases, build foundations on both axes |

Key insight: For every 100 days of AI implementation, organizations should budget +25 days for training and +100-200 days for change management. By 2030: 0% of IT work will be purely human, 75% will be human+AI, 25% will be AI-only.

*Source: Gartner — Walking the Golden Path to AI Value (G00841075)*

#### FR-14: AI Agent Maturity Sub-Assessment

**Priority: P2 — Optional module that differentiates from competitor assessment tools**

Add an optional Agentic AI maturity module based on Gartner's AI Agent Assessment Framework. Evaluates 6 agent capabilities across 5 levels:

| Agent Capability | Minimal | Emerging | Basic | Intermediate | Advanced |
|-----------------|---------|----------|-------|-------------|----------|
| **Perception** | Simple | Signals | Attentive | Active | Integral |
| **Decisioning** | Mechanical | Deterministic | Analytical | Optimized | Strategic |
| **Actioning** | Rigid | Controlled | Situational | Orchestrated | Proactive |
| **Agency** | Reactive | Assistive | Augmented | Autonomous | Independent |
| **Adaptability** | Static | Contextual | Dynamic | Learning | Evolving |
| **Knowledge** | Limited | Specialized | Multidisciplinary | Abstracted | Universal |

Maps use-case requirements against agent capabilities to determine the **"AI Agent Sweet Spot"** — where traditional automation is insufficient but current agent technology is viable. Includes criteria for when NOT to use agents: overkill (low-complexity), not ready (high-complexity/risk), costs prohibitive, need for human touch, unreliability concerns, real-time performance requirements.

*Source: Gartner — When to Use or Not to Use AI Agents (G00827372), Tool: AI Agent Assessment Framework (G00836131)*

#### FR-15: C-Suite Value Metrics Dashboard

**Priority: P1 — Critical for executive buy-in and continued investment**

Generate a C-Suite-ready metrics view using Gartner's 10 AI Value Metrics framework. Organize metrics into two categories:

- **Reduce Cost:** Operational efficiency — deployment time reduction, defect cost avoidance, infrastructure optimization.
- **Grow Revenue:** Market acceleration — time-to-market improvement, feature velocity increase, customer satisfaction uplift.

Include the **"productivity paradox" warning:** Gartner shows employees save 5.47 hrs/week from AI tools but only reinvest 1.7 hrs in value-adding work. The remainder goes to: learning new tools, adjusting workflows, and unstructured time. The dashboard must track not just time saved, but value created — distinguishing between "time saved is not money saved."

*Source: Gartner — 10 AI Value Metrics That Matter to the C-Suite (G00822133), Productivity Gains Alone Won't Pay for AI (G00823889)*

#### FR-16: Board-Ready Executive Report (BOARD Framework)

**Priority: P2 — Report template for Assessment Leads presenting to their boards**

Implement the **BOARD** communication framework for executive summary reports:

- **B**rief — Maximum 2 pages, no jargon.
- **O**pen — Acknowledge uncertainty, risks, and what is unknown.
- **A**ccurate — Data-backed with source citations, no inflated claims.
- **R**elevant — Tied to business outcomes, not technical metrics.
- **D**iplomatic — Balanced tone with clear recommendations.

Auto-generate Board Report from completed assessments with configurable tone and detail level. Include guardrails against common mistakes: overcommitting on timelines, claiming certainty where none exists, using technical jargon with non-technical audiences.

*Source: Gartner — How to Present to the Board on AI (G00821637)*

#### FR-17: Industry Benchmarks & Comparative Analytics

**Priority: P2 — Contextualization that makes assessment results actionable**

Incorporate industry benchmark data into assessment reports. Key benchmarks from the research:

- Only **45% of AI projects** deliver measurable business value (IDC).
- **53%** of companies use GenAI embedded in SaaS, but only **17%** deploy agentic AI enterprise-wide (IDC).
- GenAI code modernization achieves **80% accuracy** but only **30% acceptance rate** (Gartner).
- LLM agent failure rates range from **39.4%** (GPT-4) to **62%** (ChatGPT-3.5) (Gartner/Stanford AI Index).
- **22%** of organizations plan to replace SaaS providers that lack GenAI capabilities (IDC).
- "AI-driven capabilities" is now the **#1 evaluation metric** for SaaS selection (IDC).

The platform shows where the assessed organization stands relative to these industry baselines, providing context that transforms raw scores into strategic positioning.

*Source: IDC — The Speed of AI Value Creation (US53174825), 2026 Ushers in Deeper Maturity (US53184025); Gartner — AI Index Report Insights (G00834529)*

#### FR-18: Knowledge Management Maturity Alignment

**Priority: P3 — Deepens organizational readiness analysis**

Align Pillar 3 capabilities with Gartner's Knowledge Management Maturity model (6 pillars: Strategy, Culture, People, Process, Governance, Technology × 5 levels). This provides a complementary lens: while our assessment focuses on software delivery, KM maturity directly impacts AI adoption success.

The platform cross-references KM maturity indicators with AI readiness scores and flags misalignments. For example: high technical AI score but low KM governance indicates fragile adoption that may not sustain.

*Source: Gartner — Knowledge Management Maturity Assessment (G00786025)*

#### FR-19: AI Value Velocity Tracking

**Priority: P2 — Tracks ROI trajectory over time**

Implement IDC's "value drip vs value stream" concept. Track the speed at which AI initiatives deliver value across four phases:

1. **Experimentation** (0–6 months) — Pilot projects, proof of concepts.
2. **Integration** (6–12 months) — Embedding AI into existing workflows.
3. **Transformation** (12–24 months) — Process redesign around AI capabilities.
4. **Innovation** (24+ months) — New business models enabled by AI.

For re-assessments, calculate **value velocity** = `(score_improvement × business_impact) / time_elapsed`. Alert when organizations are stuck in "value drip" (slow, incremental gains that never compound) vs progressing to "value stream" (sustained, compounding returns).

*Source: IDC — The Speed of AI Value Creation (US53174825)*

#### FR-20: Metric Quality & Reliability Scoring

**Priority: P3 — Ensures framework metrics themselves are high quality**

Apply Gartner's **Metric Review Decision Tree** to all KPIs in the assessment framework. Each metric is evaluated on:

1. **Measurability:** Can it be measured reliably and consistently?
2. **Correlation:** Does it correlate with the outcome it claims to measure?
3. **Actionability:** Can the team directly influence this metric?
4. **Cadence:** Is the measurement frequency appropriate for decision-making?

Metrics that fail validation get flagged with recommendations for improvement or replacement. The platform maintains a "sweet spot" of **10–18 metrics per assessment level**, as Gartner finds organizations tracking 19+ metrics experience measurement fatigue and decision paralysis.

Uses the **OGSIM framework** (Objectives → Goals → Strategies → Initiatives → Metrics) to ensure every metric traces back to a strategic objective.

*Source: Gartner — Select Reliable Metrics to Assess Strategy Performance (G00811975)*

---

### 3.3 Functional Requirements Summary

| ID | Requirement | Priority | Source |
|----|------------|----------|--------|
| FR-01 | Assessment lifecycle state machine | P0 | Architecture |
| FR-02 | Consolidated view (multi-area) | P1 | Architecture |
| FR-03 | Report generation (4 types, 3 languages) | P1 | Architecture |
| FR-04 | Session scheduling & notifications | P2 | Architecture |
| FR-05 | Assessment comparison (re-assessment) | P2 | Architecture |
| FR-06 | Audit trail | P0 | Compliance |
| FR-07 | Facilitator dashboard | P0 | UX |
| FR-08 | Client dashboard | P1 | UX |
| FR-09 | Search & filters | P1 | UX |
| FR-10 | Data export (JSON, CSV, bulk) | P2 | Data |
| FR-11 | Outcome-Driven Metrics (ODM) integration | P1 | Gartner ODM |
| FR-12 | Business case classification (Defend/Extend/Upend) | P1 | Gartner 3 Business Cases |
| FR-13 | AI Readiness × Human Readiness dual-axis | P2 | Gartner Golden Path |
| FR-14 | AI Agent maturity sub-assessment | P2 | Gartner Agent Framework |
| FR-15 | C-Suite value metrics dashboard | P1 | Gartner 10 AI Metrics |
| FR-16 | Board-ready executive report (BOARD framework) | P2 | Gartner Board AI |
| FR-17 | Industry benchmarks & comparative analytics | P2 | IDC + Gartner benchmarks |
| FR-18 | Knowledge management maturity alignment | P3 | Gartner KM Maturity |
| FR-19 | AI value velocity tracking | P2 | IDC Value Speed |
| FR-20 | Metric quality & reliability scoring | P3 | Gartner Metric Selection |

---

## 4. Non-Functional Requirements

NFR-01 through NFR-10 cover standard platform quality attributes. NFR-11 through NFR-15 are research-enriched additions addressing AI-specific concerns identified across the 20 reports.

### 4.1 Core NFRs (NFR-01 to NFR-10)

#### NFR-01: Performance

| Metric | Azure Target | Docker Local Target |
|--------|-------------|-------------------|
| API response (simple queries) | < 50ms p95 | < 100ms p95 |
| API response (scoring calculation) | < 200ms p95 | < 500ms p95 |
| Report generation (PDF) | < 10s | < 15s |
| Page load (cached) | < 1s | < 2s |
| Concurrent users | 50 simultaneous | 5 simultaneous |
| Database queries | < 20ms p95 | < 50ms p95 |

#### NFR-02: Scalability

Horizontal scaling: stateless Rust backend with N replicas on Azure Container Apps. Read replicas for analytical queries. Projected capacity: 500 customers, 2,000 assessments, 340,000 responses (2,000 × 171 questions), 1TB evidence in Blob Storage. Docker local: single-user, no scaling needed.

#### NFR-03: Availability & Resilience

| Metric | Target |
|--------|--------|
| Uptime (Azure) | 99.5% (~44h downtime/year) |
| RTO (Recovery Time Objective) | 4 hours |
| RPO (Recovery Point Objective) | 1 hour |
| Backup retention | 30 days |

Graceful degradation: if Python Report Service is down, assessments continue normally — report generation is queued for retry. PostgreSQL geo-redundant backup enabled in Azure. Docker local: no SLA, backup is user's responsibility.

#### NFR-04: Security

**Authentication & Authorization:** Entra ID with JWT (Azure) / dev-mode mock or Keycloak (local). Session timeout: 60 minutes. MFA delegated to Entra ID.

**Data in transit:** HTTPS/TLS 1.2+ mandatory in production. HTTP acceptable for Docker local dev.

**Data at rest:** Encrypted via Azure-managed keys (PostgreSQL Flexible Server + Blob Storage). Docker local: no encryption by default.

**Sensitive data:** PII fields (`contact_name`, `contact_email`) not logged. Secrets via Azure Key Vault (prod) / `.env` (local). Evidence file names sanitized on upload (path traversal prevention).

**Rate limiting:** 100 requests/min per authenticated user. 10 uploads/min per user. 5 reports/min per facilitator.

#### NFR-05: Observability

**Logging:** Structured JSON (ERROR/WARN/INFO/DEBUG). Required fields: `timestamp`, `request_id`, `user_email`, `action`, `duration_ms`. PII never logged at INFO level. Azure: Application Insights + Log Analytics. Docker local: stdout/stderr.

**Metrics:** Request latency (p50/p95/p99) per endpoint, error rate, active assessments count, report generation queue depth, database connection pool utilization.

**Health checks:** `GET /health` — expanded to check: database connectivity, framework data loaded, blob storage reachable, Python service reachable.

**Alerting (Azure only):** Error rate >5% for 5 min, API latency p95 >500ms for 10 min, database CPU >80% for 15 min, disk usage >85%.

#### NFR-06: Data Retention & Compliance

Assessment data retained indefinitely while customer exists. Soft-deleted and anonymized 90 days after customer deletion. Audit logs retained 2 years (compliance). Evidence files retained while assessment exists. GDPR/LGPD: right-to-deletion endpoint that anonymizes PII while retaining aggregate scores for anonymized metrics.

#### NFR-07: Localization (i18n)

Three UI languages: English (en), Spanish (es), Portuguese Brazil (pt-br). Framework content (questions, capability descriptions) in all 3 languages. Reports generated in facilitator-selected language. Locale-aware date/number formatting. RTL: out of scope.

#### NFR-08: Accessibility (a11y)

WCAG 2.1 AA compliance target. Full keyboard navigation. Contrast minimum: 4.5:1 for text, 3:1 for UI components. Screen reader compatible (ARIA labels on all form fields and charts). Assessment form 100% completable without mouse.

#### NFR-09: Testability

- **Unit tests:** >80% coverage on scoring engine (Rust) — the most critical module.
- **Integration tests:** GraphQL endpoint tests with real database (test containers).
- **E2E tests:** Playwright for full flow: create customer → create engagement → create assessment → submit responses → calculate scores → generate report.
- **Contract tests:** GraphQL schema validated against frontend (graphql-codegen).
- **Load tests:** k6 scripts for performance validation against NFR-01 targets.

#### NFR-10: DevOps & CI/CD

- **CI:** GitHub Actions. On PR: lint (clippy + eslint), type check (tsc), unit tests, integration tests, build Docker images.
- **CD:** `azd up` for Azure deployment. Docker Compose for local.
- **Branching:** Trunk-based development with feature flags.
- **Environments:** development (local Docker), staging (Azure, auto-deploy on merge to main), production (Azure, manual approval).
- **Database migrations:** Forward-only via sqlx migrations. Rollback = new migration that undoes changes.
- **Feature flags:** For in-progress features (e.g., multi-area, PE readiness). Controlled via env var or database table.

---

### 4.2 Research-Enriched NFRs (NFR-11 to NFR-15)

#### NFR-11: AI-Specific Reliability & Guardrails

**Priority: P0 — Non-negotiable for AI outputs in client-facing tool**

All AI-generated content (agent recommendations, automated insights, benchmark comparisons) must include confidence scores and source attribution. Gartner research shows LLM agent failure rates of 39.4%–62%.

The system must:

1. Tag all AI outputs with provenance (model version, prompt hash, generation timestamp).
2. Provide human-in-the-loop checkpoints before any AI recommendation is included in client-facing reports.
3. Implement cascading failure protection — if the AI Agent Service fails, assessment scores and manual reports remain fully functional.
4. Never present AI-generated insights as authoritative facts without explicit labeling.

*Source: Gartner — How to Interpret 2025 AI Index Report (G00834529)*

#### NFR-12: Assessment Data Interoperability

**Priority: P2 — Future-proofs the platform for ecosystem integration**

Export assessment data in open formats compatible with industry analysis tools: DORA metrics integration (deployment frequency, lead time, MTTR, change failure rate), SPACE framework alignment, Power BI dataset format, and structured JSON-LD for potential integration with enterprise AI platforms. IDC identifies that organizations with unified AI platforms show 2.3× faster value realization.

*Source: IDC — 2026 Ushers in Deeper Maturity in the Agentic Era (US53184025)*

#### NFR-13: Cost Transparency for AI Features

**Priority: P2 — Prevents cost surprises as AI features scale**

All AI features (agent analysis, LLM-generated insights, automated recommendations) must track and display their operational cost per invocation. Gartner warns that AI agent costs on pay-per-use models can escalate rapidly at scale. The system should: show token consumption per AI operation, provide monthly cost projections, and allow administrators to set budget caps for AI features per engagement.

*Source: Gartner — When to Use or Not to Use AI Agents (G00827372)*

#### NFR-14: Change Management Readiness Indicators

**Priority: P2 — Prevents failed implementations due to organizational unreadiness**

The platform must surface change management readiness indicators alongside technical scores. Gartner's Golden Path research shows that for every 100 days of AI implementation, organizations should budget +25 days for training and +100-200 days for change management. The system auto-calculates estimated change management effort based on the gap between current and target levels, flagging assessments where large technical gaps exist but human readiness is low.

*Source: Gartner — Walking the Golden Path to AI Value (G00841075)*

#### NFR-15: Responsible AI Compliance Checks

**Priority: P1 — Increasing regulatory pressure makes this essential**

Assessment questions related to AI governance and responsible AI must be cross-referenced with regulatory requirements by region. Gartner identifies that many AI agents use models with limited transparency, but regulations increasingly require explainability.

The platform should:

1. Flag capabilities where transparency/explainability is legally required in the customer's jurisdiction.
2. Include Responsible AI readiness as a sub-score within Pillar 3.
3. Warn when agentic AI recommendations are made for use cases requiring full decision-making transparency.

*Source: Gartner — When to Use or Not to Use AI Agents (G00827372), 3 Irreversible Impacts of Agentic AI on Work (G00826373)*

---

### 4.3 Non-Functional Requirements Summary

| ID | Requirement | Priority | Source |
|----|------------|----------|--------|
| NFR-01 | Performance targets (latency, throughput) | P0 | Architecture |
| NFR-02 | Scalability (horizontal, 500 customers) | P2 | Architecture |
| NFR-03 | Availability (99.5%, RTO 4h) | P1 | Operations |
| NFR-04 | Security (TLS, encryption, rate limiting) | P0 | Security |
| NFR-05 | Observability (logging, metrics, alerting) | P1 | Operations |
| NFR-06 | Data retention & GDPR/LGPD | P1 | Compliance |
| NFR-07 | Localization (en, es, pt-br) | P1 | UX |
| NFR-08 | Accessibility (WCAG 2.1 AA) | P2 | UX |
| NFR-09 | Testability (>80% scoring coverage, E2E) | P0 | Quality |
| NFR-10 | DevOps & CI/CD (GitHub Actions, feature flags) | P0 | DevOps |
| NFR-11 | AI-specific reliability & guardrails | P0 | Gartner AI Index |
| NFR-12 | Assessment data interoperability | P2 | IDC Unified AI |
| NFR-13 | Cost transparency for AI features | P2 | Gartner Agent Costs |
| NFR-14 | Change management readiness indicators | P2 | Gartner Golden Path |
| NFR-15 | Responsible AI compliance checks | P1 | Gartner Responsible AI |

---

## 5. Normalized Database Schema

The fully normalized schema supporting all 20 functional requirements and 15 non-functional requirements. Migrated from JSONB to relational tables for analytical query performance.

```sql
-- ============================================
-- CORE ENTITIES
-- ============================================

CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    industry TEXT,
    region TEXT,
    size TEXT,                       -- 'small', 'medium', 'large', 'enterprise'
    contact_name TEXT,
    contact_email TEXT,
    account_manager TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE engagements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    facilitator_id TEXT NOT NULL,
    status TEXT DEFAULT 'active',     -- 'active', 'completed', 'cancelled'
    language TEXT DEFAULT 'en',       -- 'en', 'es', 'pt-br' (NFR-07)
    started_at TIMESTAMPTZ,
    target_completion TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id UUID REFERENCES engagements(id),
    framework_version TEXT NOT NULL,  -- Pinned at creation (F16)
    version TEXT DEFAULT '1.0',
    status TEXT DEFAULT 'draft',      -- FR-01 state machine
    scope TEXT DEFAULT 'organization', -- 'organization', 'team', 'department'
    scope_name TEXT,                   -- e.g., 'Platform Team'
    total_developers INT,              -- Weight for multi-area consolidation
    current_session INT DEFAULT 1,
    overall_score DOUBLE PRECISION,
    overall_level TEXT,
    pe_readiness_score DOUBLE PRECISION,  -- B5
    pe_readiness_level TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

-- ============================================
-- ASSESSMENT WORKFLOW
-- ============================================

CREATE TABLE assessment_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    session_number INT NOT NULL,
    name TEXT NOT NULL,
    status TEXT DEFAULT 'not-started',  -- 'not-started', 'scheduled', 'in-progress', 'completed', 'skipped'
    scheduled_date TIMESTAMPTZ,         -- FR-04
    completed_date TIMESTAMPTZ,
    notes TEXT,
    UNIQUE(assessment_id, session_number)
);

CREATE TABLE assessment_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    question_id TEXT NOT NULL,
    pillar INT NOT NULL,
    capability TEXT NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL,  -- f64 for half-points (B4)
    original_level DOUBLE PRECISION,           -- Override tracking (C9)
    evidence_text TEXT,
    adjustment_reason TEXT,
    adjusted_by TEXT,
    answered_by TEXT,
    answered_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

-- ============================================
-- EVIDENCE (D11-D12)
-- ============================================

CREATE TABLE assessment_evidence_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    response_id UUID REFERENCES assessment_responses(id),
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL,
    blob_path TEXT NOT NULL,
    uploaded_by TEXT NOT NULL,
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assessment_evidence_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    response_id UUID REFERENCES assessment_responses(id),
    url TEXT NOT NULL,
    title TEXT,
    added_by TEXT NOT NULL,
    added_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SCORING
-- ============================================

CREATE TABLE capability_targets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    capability_id TEXT NOT NULL,
    target_level DOUBLE PRECISION NOT NULL DEFAULT 3.0,
    source TEXT DEFAULT 'default',  -- 'default', 'manual', 'strategy'
    set_by TEXT,
    UNIQUE(assessment_id, capability_id)
);

CREATE TABLE assessment_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    pillar INT NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    level TEXT NOT NULL,
    calculated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, pillar)
);

CREATE TABLE capability_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    capability_id TEXT NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    level TEXT NOT NULL,
    gap_to_target DOUBLE PRECISION,
    gap_priority TEXT,              -- 'P0', 'P1', 'P2', 'P3' (B6)
    calculated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, capability_id)
);

CREATE TABLE question_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    question_id TEXT NOT NULL,
    weight DOUBLE PRECISION NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL,
    weighted_score DOUBLE PRECISION NOT NULL,
    calculated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

-- ============================================
-- AUDIT & COMPLIANCE (FR-06)
-- ============================================

CREATE TABLE audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    action TEXT NOT NULL,
    actor_email TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- RESEARCH-ENRICHED TABLES (FR-11 to FR-20)
-- ============================================

-- FR-11: Outcome-Driven Metrics mappings
CREATE TABLE odm_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    capability_id TEXT NOT NULL,
    metric_type TEXT NOT NULL,        -- 'operational', 'business', 'leading', 'lagging'
    metric_name TEXT NOT NULL,
    business_outcome TEXT,
    unit TEXT,                        -- 'percentage', 'count', 'days', 'currency'
    source TEXT,                      -- Citation
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FR-17: Industry benchmarks reference data
CREATE TABLE industry_benchmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_name TEXT NOT NULL,
    industry TEXT,                    -- NULL = all industries
    percentile_25 DOUBLE PRECISION,
    percentile_50 DOUBLE PRECISION,
    percentile_75 DOUBLE PRECISION,
    source TEXT NOT NULL,
    source_year INT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- FR-12: Business case classification per strategy recommendation
CREATE TABLE strategy_business_cases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    strategy_id TEXT NOT NULL,       -- 'S1' through 'S7'
    case_type TEXT NOT NULL,         -- 'defend', 'extend', 'upend'
    estimated_roi TEXT,
    rationale TEXT,
    classified_by TEXT,
    classified_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_engagements_customer ON engagements(customer_id);
CREATE INDEX idx_assessments_engagement ON assessments(engagement_id);
CREATE INDEX idx_assessments_status ON assessments(status);
CREATE INDEX idx_responses_assessment ON assessment_responses(assessment_id);
CREATE INDEX idx_responses_capability ON assessment_responses(capability);
CREATE INDEX idx_responses_pillar ON assessment_responses(pillar);
CREATE INDEX idx_scores_assessment ON assessment_scores(assessment_id);
CREATE INDEX idx_capability_scores_assessment ON capability_scores(assessment_id);
CREATE INDEX idx_audit_entity ON audit_log(entity_type, entity_id);
CREATE INDEX idx_audit_actor ON audit_log(actor_email);
CREATE INDEX idx_audit_created ON audit_log(created_at);
```

---

## 6. Implementation Priority & Phasing

| Phase | Requirements | Duration | Dependencies |
|-------|-------------|----------|--------------|
| **Phase 1: Foundation** | Schema normalization (F15), Lifecycle (FR-01), Audit (FR-06), Auth (NFR-04), CI/CD (NFR-10) | 4 weeks | None |
| **Phase 2: Core Assessment** | Engagement layer (A1), Half-points (B4), Targets (B7), PE Score (B5), Gaps (B6) | 3 weeks | Phase 1 |
| **Phase 3: Multi-Area** | Multi-area (A2), Consolidated view (FR-02), Cross-area heatmap | 2 weeks | Phase 2 |
| **Phase 4: Dashboards** | Facilitator dashboard (FR-07), Client dashboard (FR-08), Search (FR-09) | 3 weeks | Phase 2 |
| **Phase 5: Reports & ODM** | Report generation (FR-03), ODM integration (FR-11), Business case (FR-12), C-Suite metrics (FR-15) | 4 weeks | Phase 3 |
| **Phase 6: AI Features** | AI Agent Service, Golden Path (FR-13), Agent maturity (FR-14), Guardrails (NFR-11) | 4 weeks | Phase 5 |
| **Phase 7: Advanced** | Benchmarks (FR-17), Value velocity (FR-19), Board reports (FR-16), KM alignment (FR-18), Metric quality (FR-20) | 3 weeks | Phase 6 |
| **Phase 8: Polish** | Comparison (FR-05), Notifications (FR-04), Export (FR-10), Interop (NFR-12), a11y (NFR-08) | 3 weeks | Phase 4 |

**Total estimated timeline: 26 weeks (6.5 months).** Phases 1–4 deliver a fully functional assessment platform (12 weeks). Phases 5–8 add the research-enriched advisory capabilities that differentiate the platform (14 weeks).

---

## 7. Key Research Insights — Impact on Framework

The following table maps the most impactful research findings to specific framework elements. These findings informed requirements FR-11 through FR-20 and NFR-11 through NFR-15.

| Research Insight | Impact on Framework | Requirement |
|-----------------|-------------------|-------------|
| Only 45% of AI projects deliver measurable value (IDC) | Add value realization tracking per assessment | FR-19 |
| 5.47 hrs/wk saved but only 1.7 hrs on value work (Gartner) | Distinguish time-saved vs value-created metrics | FR-15 |
| 3 Business Cases: Defend ($500 ROE) / Extend (134% ROI) / Upend | Classify each strategy recommendation | FR-12 |
| Only 11% of orgs score high on BOTH AI + Human readiness | Dual-axis assessment model | FR-13 |
| For 100 days AI implementation, budget +100-200 days change mgmt | Auto-calculate change management effort | NFR-14 |
| LLM failure rates: 39.4% (GPT-4) to 62% (ChatGPT-3.5) | Mandatory guardrails on all AI outputs | NFR-11 |
| AI Agent sweet spot: medium-complexity use cases | Agent maturity module with suitability scoring | FR-14 |
| 22% plan to replace SaaS providers lacking GenAI | Track AI-readiness of tools in assessment | FR-17 |
| Gartner: 10–18 metrics is the sweet spot | Limit KPIs per assessment level | FR-20 |
| ODM: operational metrics → business outcomes | Map every capability to above-the-line outcome | FR-11 |
| By 2030: 0% IT work purely human, 75% human+AI | Forward-looking maturity targets | FR-13 |
| Agent costs on pay-per-use can escalate rapidly | Cost transparency for AI features | NFR-13 |
| GenAI code modernization: 80% accuracy, 30% acceptance | Calibrate scoring expectations for code AI | FR-17 |
| KM maturity: 6 pillars × 5 levels | Cross-reference with AI readiness scores | FR-18 |
| BOARD: Brief, Open, Accurate, Relevant, Diplomatic | Executive report template | FR-16 |

---

## 8. Glossary

| Term | Definition |
|------|-----------|
| **SDD** | Software Design Document — the comprehensive specification for the platform |
| **ODM** | Outcome-Driven Metrics — Gartner framework linking operational metrics to business outcomes |
| **SUMPRODUCT** | Scoring formula: Σ(weight × selected_level) / Σ(weights) |
| **PE Readiness** | Private Equity readiness score — filtered subset of assessment for PE due diligence |
| **BOARD** | Gartner communication framework: Brief, Open, Accurate, Relevant, Diplomatic |
| **ROE** | Return on Employee — productivity-focused AI business case (~$500/worker) |
| **ROI** | Return on Investment — process transformation business case (~134% for GenAI) |
| **DORA** | DevOps Research and Assessment — 4 key metrics for software delivery performance |
| **SPACE** | Satisfaction, Performance, Activity, Communication, Efficiency — developer productivity framework |
| **MAS** | Multiagent System — multiple independent, interacting AI agents |
| **KM** | Knowledge Management — organizational knowledge capture, sharing, and application |
| **OGSIM** | Objectives → Goals → Strategies → Initiatives → Metrics — strategy alignment framework |
| **L0–L4** | Maturity Levels: L0=Ad-Hoc, L1=Foundational, L2=Standardized, L3=AI-Optimized, L4=AI-Native |
| **S1–S7** | 7 Strategic Motions in the AI Maturity Framework |
| **P0–P3** | Gap Priority levels: P0=Critical (≥6.0), P1=High (4.0–5.9), P2=Medium (2.0–3.9), P3=Low (<2.0) |

---

## 9. Technical Architecture

> **Architecture approach: Pragmatic Balanced** — Extends the existing Rust/Next.js codebase with surgical modifications, normalizes the database in a single transactional migration, and adds new services (Python Report, Azurite) without over-abstracting. No hexagonal/ports-and-adapters restructure — the codebase is small enough that flat modules remain maintainable.

### 9.1 Architecture Approach

**Guiding principles:**

1. **Extend, don't restructure** — `scoring.rs` (119 lines), `graphql.rs` (237 lines), `db.rs` (~350 lines) stay as single files. Append new functions; don't split into module trees until the file exceeds ~500 lines.
2. **No premature traits** — Azure Blob and Azurite use the same `azure_storage_blobs` SDK (just different connection strings). No `BlobStore` trait needed. Auth already has dev/prod switch via `APP_ENV`.
3. **Normalize now** — One transactional migration creates all tables and migrates JSONB data. No dual-write period, no JSONB fallback.
4. **Rust is the API gateway** — All client requests go through the Rust GraphQL endpoint. Python services are internal-only, called via `reqwest`.
5. **Frontend: incremental wiring** — Delete dead type system (`lib/types.ts`), mount MSAL properly, wire pages to real API in order of usage frequency.

### 9.2 System Topology

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                            │
│  Next.js 15 (App Router) + React 19 + Tailwind CSS 4            │
│  MSAL.js → sessionStorage token → Authorization: Bearer header   │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTPS (port 3000 → proxy to 3001)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                   RUST BACKEND (Actix Web 4)                     │
│  Port 3001 — sole public API endpoint                            │
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐             │
│  │ GraphQL API  │  │ Scoring     │  │ Framework    │             │
│  │ (async-gql)  │  │ Engine      │  │ Data (JSON   │             │
│  │ queries +    │  │ SUMPRODUCT  │  │ → Arc<RwLock>)│             │
│  │ mutations    │  │ + PE + Gap  │  │              │             │
│  └──────┬───────┘  └─────────────┘  └──────────────┘             │
│         │                                                         │
│  ┌──────┴───────┐  ┌─────────────┐  ┌──────────────┐             │
│  │ Auth (JWT)   │  │ Storage     │  │ Report Client│             │
│  │ Entra ID +   │  │ (Azure Blob │  │ (reqwest →   │             │
│  │ JWKS cache   │  │  / Azurite) │  │  Python svc) │             │
│  └──────────────┘  └──────┬──────┘  └──────┬───────┘             │
└─────────────────────────────┼───────────────┼────────────────────┘
                              │               │ HTTP internal
              ┌───────────────┘               ▼
              ▼                    ┌─────────────────────┐
┌──────────────────────┐          │  PYTHON REPORT SVC   │
│  PostgreSQL 16       │          │  FastAPI, port 3002   │
│  15 normalized tables │          │  WeasyPrint + docx    │
│  + audit_log         │          │  Stateless, no DB     │
└──────────────────────┘          └──────────┬──────────┘
                                              │
              ┌───────────────────────────────┘
              ▼
┌──────────────────────┐
│  Azure Blob Storage  │
│  / Azurite (local)   │
│  Evidence files +    │
│  Generated reports   │
└──────────────────────┘
```

### 9.3 Backend Module Structure

**Current state → Target state** (files in `app/src/backend-rust/src/`):

| File | Action | Changes |
|------|--------|---------|
| `main.rs` | MODIFY | Change `Arc<FrameworkData>` to `Arc<RwLock<FrameworkData>>`. Add `POST /admin/reload-framework` route. Add `mod storage;` declaration. |
| `config.rs` | MODIFY | Add 3 env vars: `AZURE_STORAGE_CONNECTION_STRING`, `REPORT_SERVICE_URL` (default `http://localhost:3002`), `JWKS_CACHE_TTL_SECS` (default `3600`). |
| `models.rs` | MODIFY | Change `selected_level: i32 → f64` on `AssessmentResponse`, `SubmitResponseInput`, `QuestionScore`. Append ~120 lines: `Engagement`, `GapItem`, `PeScores`, `CapabilityTarget`, `ScoreOverride`, `EvidenceItem`, `EvidenceLink`, and corresponding Input types. |
| `db.rs` | REWRITE | Replace JSONB read-modify-write functions with normalized SQL. Add ~15 new functions for engagements, sessions, responses, evidence, targets, scores, audit log. All existing function signatures preserved where possible. |
| `scoring.rs` | EXTEND | Append 3 new pure functions after line 118: `calculate_pe_scores()`, `calculate_gap_priorities()`, `calculate_consolidated_scores()`. Existing `calculate_scores()` signature unchanged. |
| `graphql.rs` | EXTEND | Append ~10 new queries and ~12 new mutations to existing `QueryRoot`/`MutationRoot`. Add role guards for score visibility and respondent access. |
| `framework.rs` | MODIFY | Wrap `FrameworkData.raw` field in `RwLock`. Add `reload(&mut self, path)` method. Change `pub raw: Value` to accessor `pub fn raw(&self) -> RwLockReadGuard<Value>`. Move hardcoded strategies to `scoring-criteria.json`. |
| `auth.rs` | MODIFY | Add JWKS cache (`Arc<Mutex<(Instant, Vec<Jwk>)>>`). Append guards: `require_respondent()`, `require_assessment_lead()`, `require_score_visible(user, session)`. |
| `storage.rs` | CREATE | New file. Two async functions: `upload_file(config, container, blob_name, bytes, content_type) -> Result<String>`, `delete_file(config, container, blob_name) -> Result<()>`. Uses `azure_storage_blobs` crate — same code path for Azure Blob and Azurite. |

**New Cargo.toml dependencies:**

```toml
azure_storage = "0.20"
azure_storage_blobs = "0.20"
azure_core = "0.20"
actix-multipart = "0.7"
tokio = { version = "1", features = ["full"] }
```

### 9.4 Scoring Engine Extensions

All new functions appended to `scoring.rs`. The existing `calculate_scores()` function is **not modified** — it remains the source of truth for standard scoring.

**Function 1: `calculate_pe_scores()`**

```rust
/// PE Readiness Score — same SUMPRODUCT formula, filtered to pe=true questions only.
/// Returns parallel score (0–4) with per-pillar breakdown.
pub fn calculate_pe_scores(
    responses: &[AssessmentResponse],
    framework: &FrameworkData,
) -> PeScores {
    // For each pillar → for each capability → for each question:
    //   if framework.question_is_pe(question_id) == true:
    //     include in SUMPRODUCT calculation
    // Returns PeScores { overall: f64, level: String, per_pillar: Vec<PillarPeScore> }
}
```

**Function 2: `calculate_gap_priorities()`**

```rust
/// Gap Prioritization — P0 to P3 based on capability_weight × gap_size.
/// Thresholds: P0 ≥ 6.0, P1 = 4.0–5.9, P2 = 2.0–3.9, P3 < 2.0.
pub fn calculate_gap_priorities(
    scores: &AssessmentScores,
    targets: &[CapabilityTarget],
    framework: &FrameworkData,
) -> Vec<GapItem> {
    // For each scored capability:
    //   target = targets.find(cap_id) or default 3.0
    //   gap = target - capability.score
    //   priority_score = capability.weight × gap
    //   priority = match priority_score { >=6.0 => "P0", >=4.0 => "P1", >=2.0 => "P2", _ => "P3" }
    // Sort descending by priority_score
    // Exclude capabilities where current >= target (no gap)
}
```

**Function 3: `calculate_consolidated_scores()`**

```rust
/// Multi-area consolidated score — weighted average by developer count.
pub fn calculate_consolidated_scores(
    area_scores: &[(AssessmentScores, i32)],  // (scores, developer_count)
    framework: &FrameworkData,
) -> AssessmentScores {
    // For each capability across all areas:
    //   consolidated_score = Σ(area_score × dev_count) / Σ(dev_count)
    // Rebuild AssessmentScores from consolidated capability scores
}
```

### 9.5 GraphQL API Surface

**New Queries (appended to `QueryRoot`):**

| Query | Auth Guard | Returns | FR |
|-------|-----------|---------|-----|
| `engagements(customerId)` | `require_internal` | `Vec<Engagement>` | A1 |
| `engagement(id)` | `require_internal` | `Option<Engagement>` | A1 |
| `assessmentAreas(engagementId)` | `require_internal` | `Vec<Assessment>` | A2 |
| `consolidatedScores(engagementId)` | `require_internal` | `AssessmentScores` | FR-02 |
| `peScores(assessmentId)` | `require_score_visible` | `PeScores` | B5 |
| `gapPrioritization(assessmentId)` | `require_score_visible` | `Vec<GapItem>` | B6 |
| `capabilityTargets(assessmentId)` | `require_internal` | `Vec<CapabilityTarget>` | B7 |
| `scoreOverrides(assessmentId)` | `require_internal` | `Vec<ScoreOverride>` | C9 |
| `evidenceItems(assessmentId, questionId)` | `require_respondent` | `Vec<EvidenceItem>` | D11 |
| `auditLog(entityType, entityId)` | `require_internal` | `Vec<AuditEntry>` | FR-06 |

**New Mutations (appended to `MutationRoot`):**

| Mutation | Auth Guard | Returns | FR |
|----------|-----------|---------|-----|
| `createEngagement(input)` | `require_editor` | `Engagement` | A1 |
| `createAssessmentV2(input)` | `require_editor` | `Assessment` | A1 |
| `setCapabilityTarget(assessmentId, input)` | `require_editor` | `CapabilityTarget` | B7 |
| `submitOverride(assessmentId, input)` | `require_editor` | `ScoreOverride` | C9 |
| `addEvidenceText(assessmentId, questionId, text)` | `require_respondent` | `EvidenceItem` | D12 |
| `addEvidenceLink(assessmentId, questionId, url, title)` | `require_respondent` | `EvidenceItem` | D12 |
| `uploadEvidenceFile(assessmentId, questionId, file)` | `require_respondent` | `EvidenceItem` | D11 |
| `deleteEvidence(evidenceId)` | `require_respondent` | `bool` | D11 |
| `generateReport(assessmentId, reportType, format)` | `require_assessment_lead` | `ReportOutput` | FR-03 |
| `classifyBusinessCase(assessmentId, strategyId, input)` | `require_editor` | `StrategyBusinessCase` | FR-12 |
| `updateAssessmentStatus(id, status, reason)` | `require_editor` | `Assessment` | FR-01 |
| `reloadFramework` | `require_editor` (admin) | `bool` | F16 |

**Existing mutations remain unchanged:** `createCustomer`, `updateCustomer`, `deleteCustomer`, `createAssessment`, `updateAssessment`, `updateAssessmentSession`, `submitResponses`, `calculateAssessmentScores`.

### 9.6 Authentication & Authorization

**Current state:** Two guards (`require_internal`, `require_editor`), no JWKS caching, dev bypass.

**Target state:**

| Guard | Allowed Roles | Used By |
|-------|--------------|---------|
| `require_internal` (existing) | admin, facilitator, viewer | List/read queries for all customers |
| `require_editor` (existing) | admin, facilitator | Create/update/delete mutations |
| `require_respondent` (new) | admin, facilitator, assessment_lead, customer | Submit responses, upload evidence |
| `require_assessment_lead` (new) | admin, facilitator, assessment_lead | View progress, generate reports |
| `require_score_visible` (new) | Blocks customer + assessment_lead when `current_session < 5` | Score queries, gap queries |

**JWKS Cache** (fixes the current per-request JWKS fetch):

```rust
struct JwksCache {
    keys: Vec<jsonwebtoken::jwk::Jwk>,
    fetched_at: std::time::Instant,
    ttl: std::time::Duration,  // default 3600s from config
}
// Stored as Arc<Mutex<Option<JwksCache>>> in AppConfig
// On validate_token: if cache.is_none() || cache.fetched_at + ttl < now → refresh
// Otherwise use cached keys
```

### 9.7 Evidence Storage

**Single `storage.rs` module** — no trait, no abstraction layer. The `azure_storage_blobs` SDK handles both Azure Blob and Azurite transparently based on connection string.

**Upload flow:**
1. Frontend sends file via GraphQL mutation `uploadEvidenceFile`
2. Rust validates: MIME type whitelist, 25MB size limit, 5-file-per-question count check
3. Rust generates blob name: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{uuid}.{ext}`
4. Rust calls `storage::upload_file()` → Azure Blob / Azurite
5. Rust inserts row into `assessment_evidence_files` with `blob_path`
6. Returns `EvidenceItem` with presigned URL (1h TTL)

**Security:** Filenames sanitized (strip path separators, limit to alphanumeric + hyphens). MIME type validated server-side (never trust client). Files served via presigned URLs, not direct blob access.

### 9.8 Python Report Service

**Location:** `app/src/report-service/`

```
app/src/report-service/
├── main.py              # FastAPI, 3 endpoints
├── models.py            # Pydantic request/response models
├── generators/
│   ├── pdf_generator.py # WeasyPrint + Jinja2 → PDF
│   ├── docx_generator.py# python-docx → DOCX
│   └── pptx_generator.py# python-pptx → PPTX
├── templates/
│   ├── score_justification.html.j2
│   ├── gap_analysis.html.j2
│   ├── roadmap.html.j2
│   └── executive_summary.html.j2
├── i18n/                # Translation strings (en, es, pt-br) — NFR-07
├── requirements.txt     # fastapi, uvicorn, weasyprint, python-docx, python-pptx, jinja2
├── Dockerfile
└── .env.example         # PORT=3002, INTERNAL_SECRET
```

**Endpoints:**

| Method | Path | Input | Output | Maps to FR |
|--------|------|-------|--------|-----------|
| `POST` | `/generate/report` | `ReportRequest` (assessment data, scores, gaps, language) | PDF bytes (base64) | FR-03 |
| `POST` | `/generate/presentation` | `PresentationRequest` (scores, strategies, language) | PPTX bytes (base64) | FR-03 |
| `POST` | `/generate/board-report` | `BoardReportRequest` (scores, top gaps, strategies) | PDF bytes (base64) | FR-16 |
| `GET` | `/health` | — | `{"status": "ok"}` | NFR-05 |

**Contract:** The Rust backend sends all data in the request body — the Python service has **zero database access**. It receives calculated scores, gap items, strategy recommendations, and customer context, then renders templates.

**Security:** Internal-only. Authenticated via `X-Internal-Secret` header (shared secret from env var). Never exposed publicly.

### 9.9 Frontend Architecture

**Key changes from current state:**

| Change | Why |
|--------|-----|
| Delete `src/lib/types.ts` | Duplicate type system — conflicts with `src/types/index.ts` |
| Delete `src/lib/constants.ts` | Mock data — all pages will use real API (move `MATURITY_COLORS` to `utils.ts`) |
| Mount MSAL in `app/layout.tsx` | Currently configured but never rendered — no auth gate exists |
| Wire all pages to real API | Currently only `assessments/[id]/page.tsx` is live |

**New frontend files:**

| File | Purpose |
|------|---------|
| `src/components/providers/AuthProvider.tsx` | Wraps `MsalProvider` (prod) or passes through (dev). Exports `useAuth()` hook. |
| `src/components/assessment/GapPrioritization.tsx` | Sortable table of capabilities by gap score. P0-P3 color badges. |
| `src/components/assessment/EvidenceUpload.tsx` | File upload (25MB limit, 5/question), link input, text note per question. |
| `src/components/assessment/CapabilityTargets.tsx` | Per-capability target level selector with strategy-suggested defaults. |
| `src/components/assessment/ConsolidatedHeatmap.tsx` | Cross-area heatmap: rows=capabilities, columns=teams, cells=score color. |
| `src/components/dashboard/PipelineKanban.tsx` | Assessments grouped by status (FR-07). |
| `src/components/dashboard/SessionCalendar.tsx` | Next 30 days of scheduled sessions (FR-07). |

**Page wiring order (by usage frequency):**

1. `dashboard/page.tsx` — replace hardcoded stats with `customers.list()` + `assessments.list()`
2. `customers/page.tsx` — replace `CUSTOMERS` mock with `customers.list()`
3. `assessments/page.tsx` — replace `ASSESSMENTS` mock with `assessments.list()`
4. `assessments/[id]/pillar/[pillarId]/page.tsx` — replace `PILLAR_QUESTIONS` with `framework.getQuestions()` + `assessments.getResponses()`
5. `framework/page.tsx` — replace `PILLARS` mock with `framework.getPillars()`

**API client extensions** (appended to `src/lib/api.ts`):

```typescript
export const engagements = { list, create, get, areas, consolidatedScores };
export const evidence = { list, addText, addLink, uploadFile, delete };
export const targets = { list, set };
export const overrides = { list, submit };
export const reports = { generate };
```

### 9.10 Data Flows

**Flow 1: Submit Response (core write path)**

```
Frontend CapabilityForm.onSubmit
  → POST /graphql { mutation submitResponses(assessmentId, responses[]) }
  → graphql.rs: require_respondent(user) ✓
  → db::upsert_responses(pool, assessment_id, responses)
      → INSERT INTO assessment_responses ... ON CONFLICT (assessment_id, question_id) DO UPDATE
      → INSERT INTO audit_log (entity_type='response', action='updated', ...)
  → scoring::calculate_scores(&responses, &framework)  [unchanged pure function]
  → db::save_assessment_scores(pool, id, scores)
      → INSERT INTO assessment_scores ... ON CONFLICT DO UPDATE
      → INSERT INTO capability_scores ... ON CONFLICT DO UPDATE
  → Auto-transition: if status='draft' → 'in_progress' (FR-01)
  → Return updated Assessment
```

**Flow 2: Score Override (Session 5)**

```
Facilitator clicks "Override Score" on a question
  → POST /graphql { mutation submitOverride(assessmentId, { questionId, adjustedLevel, reason }) }
  → graphql.rs: require_editor(user) ✓
  → db::get_response(pool, assessment_id, question_id) → original_level
  → db::insert_score_override(pool, { original_level, adjusted_level, reason, adjusted_by })
      → INSERT INTO score_overrides (audit trail — immutable)
  → db::update_response_level(pool, assessment_id, question_id, adjusted_level)
      → UPDATE assessment_responses SET selected_level=$1, original_level=$2, adjusted_by=$3, adjustment_reason=$4
  → scoring::calculate_scores() → recalculate with adjusted values
  → db::save_assessment_scores()
  → Return ScoreOverride { original, adjusted, reason, by, at }
```

**Flow 3: Generate Report**

```
Assessment Lead clicks "Generate PDF Report"
  → POST /graphql { mutation generateReport(assessmentId, "score_justification", "pdf") }
  → graphql.rs: require_assessment_lead(user) ✓
  → db::get_assessment(pool, id) → assessment + customer + engagement
  → scoring::calculate_scores() → full score tree
  → scoring::calculate_gap_priorities() → gap items
  → reqwest::POST http://report-service:3002/generate/report
      body: { assessment, customer, scores, gaps, overrides, language: "pt-br" }
  → Python renders Jinja2 template → WeasyPrint → PDF bytes
  → storage::upload_file("reports", "{assessment_id}/score_justification.pdf", bytes)
  → INSERT INTO audit_log (action='report_generated')
  → Return ReportOutput { url: presigned_url, format: "pdf", generated_at }
```

**Flow 4: Consolidated Multi-Area View**

```
Facilitator opens Engagement detail with 3 area assessments
  → POST /graphql { query consolidatedScores(engagementId) }
  → db::list_assessments_by_engagement(pool, engagement_id) → [assessment_1, assessment_2, assessment_3]
  → For each assessment:
      responses = db::list_responses(pool, assessment.id)
      area_scores = scoring::calculate_scores(&responses, &framework)
  → scoring::calculate_consolidated_scores(
      [(area_1_scores, 50_devs), (area_2_scores, 20_devs), (area_3_scores, 80_devs)]
    )
  → Returns AssessmentScores with weighted-average per capability
```

**Flow 5: Framework Hot-Reload**

```
Admin calls POST /admin/reload-framework
  → main.rs: reload_framework_handler
  → Validate user is admin (from Authorization header)
  → framework_rwlock.write().unwrap().reload(&config.framework_data_path)
      → Reads file, parses JSON, replaces inner Value
  → INSERT INTO audit_log (action='framework_reloaded')
  → 200 OK { "reloaded": true, "timestamp": "...", "questions": 171, "capabilities": 28 }
```

### 9.11 Migration Strategy

**Single transactional migration** (`migrations/003_normalize_and_extend.sql`):

```
Phase A: CREATE new tables (engagements, assessment_sessions, assessment_responses,
         assessment_evidence_files, assessment_evidence_links, capability_targets,
         assessment_scores, capability_scores, question_scores, score_overrides,
         audit_log, odm_mappings, industry_benchmarks, strategy_business_cases)

Phase B: ALTER assessments table (add engagement_id, scope, scope_name,
         total_developers, framework_version, pe_readiness_score, pe_readiness_level)

Phase C: ETL — migrate JSONB data to normalized tables
         - sessions JSONB → assessment_sessions rows
         - responses JSONB → assessment_responses rows
         - scores JSONB → assessment_scores + capability_scores rows

Phase D: DROP JSONB columns (sessions, responses, scores) from assessments

Phase E: CREATE indexes on all FK columns and query-pattern columns

Phase F: ALTER customers table — change id TEXT → UUID USING id::uuid
         (cascades to assessments.customer_id)
```

All wrapped in `BEGIN; ... COMMIT;` — if anything fails, entire migration rolls back.

**JSONB ETL detail (Phase C):**

```sql
-- Sessions
INSERT INTO assessment_sessions (assessment_id, session_number, name, status, ...)
SELECT a.id, (s->>'session')::int, s->>'name',
       CASE s->>'status' WHEN 'not-started' THEN 'not-started' ... END, ...
FROM assessments a, jsonb_array_elements(a.sessions) AS s
WHERE jsonb_array_length(a.sessions) > 0;

-- Responses
INSERT INTO assessment_responses (assessment_id, question_id, pillar, capability, selected_level, ...)
SELECT a.id, r->>'question_id', (r->>'pillar')::int, r->>'capability',
       (r->>'selected_level')::double precision, ...
FROM assessments a, jsonb_array_elements(a.responses) AS r
WHERE jsonb_array_length(a.responses) > 0;
```

### 9.12 Docker Compose & Azure Deployment

**Docker Compose (local — 5 services):**

```yaml
services:
  postgres:
    image: postgres:16-alpine
    ports: ["5432:5432"]
    environment:
      POSTGRES_DB: ai_maturity_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "postgres"]
    volumes:
      - pgdata:/var/lib/postgresql/data

  azurite:
    image: mcr.microsoft.com/azure-storage/azurite
    ports: ["10000:10000"]
    command: azurite-blob --blobHost 0.0.0.0

  backend:
    build: ./app/src/backend-rust
    ports: ["3001:3001"]
    depends_on:
      postgres: { condition: service_healthy }
    environment:
      APP_ENV: development
      DATABASE_URL: postgres://postgres:postgres@postgres:5432/ai_maturity_db
      AZURE_STORAGE_CONNECTION_STRING: "DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=...;BlobEndpoint=http://azurite:10000/devstoreaccount1;"
      REPORT_SERVICE_URL: "http://report-service:3002"
      FRAMEWORK_DATA_PATH: /app/data/scoring-criteria.json

  report-service:
    build: ./app/src/report-service
    ports: ["3002:3002"]
    environment:
      PORT: "3002"
      INTERNAL_SECRET: dev-secret

  frontend:
    build: ./app/src/frontend
    ports: ["3000:3000"]
    depends_on: [backend]
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:3001
      NEXT_PUBLIC_DEV_MODE: "true"

volumes:
  pgdata:

networks:
  default:
    name: ai-maturity-network
```

**Azure deployment** (additions to `.infra/main.bicep`):

| Resource | Type | Purpose |
|----------|------|---------|
| Storage Account | `Microsoft.Storage/storageAccounts` | Evidence files + generated reports |
| Blob Container `evidence` | Child resource | Per-assessment evidence storage |
| Blob Container `reports` | Child resource | Generated PDF/DOCX/PPTX files |
| Container App `report-service` | `Microsoft.App/containerApps` | Python report service (internal ingress only) |

### 9.13 Files to Create, Modify, and Delete

**CREATE (new files):**

| File | Lines (est.) | Purpose |
|------|-------------|---------|
| `backend-rust/src/storage.rs` | ~60 | Azure Blob/Azurite upload/delete |
| `backend-rust/migrations/003_normalize_and_extend.sql` | ~200 | Full schema migration + ETL |
| `report-service/main.py` | ~80 | FastAPI endpoints |
| `report-service/models.py` | ~60 | Pydantic models |
| `report-service/generators/pdf_generator.py` | ~100 | WeasyPrint + Jinja2 |
| `report-service/generators/docx_generator.py` | ~80 | python-docx |
| `report-service/generators/pptx_generator.py` | ~80 | python-pptx |
| `report-service/templates/*.html.j2` | ~400 | 4 report templates |
| `report-service/Dockerfile` | ~15 | Python 3.12-slim |
| `report-service/requirements.txt` | ~10 | Python deps |
| `frontend/src/components/providers/AuthProvider.tsx` | ~40 | MSAL provider + useAuth hook |
| `frontend/src/components/assessment/GapPrioritization.tsx` | ~80 | Gap table with P0-P3 badges |
| `frontend/src/components/assessment/EvidenceUpload.tsx` | ~100 | File upload + link input |
| `frontend/src/components/assessment/CapabilityTargets.tsx` | ~70 | Target level selector |
| `frontend/src/components/assessment/ConsolidatedHeatmap.tsx` | ~90 | Cross-area score heatmap |
| `frontend/src/components/dashboard/PipelineKanban.tsx` | ~80 | Assessment status Kanban |

**MODIFY (existing files):**

| File | Change Summary |
|------|---------------|
| `backend-rust/src/models.rs` | +120 lines (new structs), change `i32 → f64` |
| `backend-rust/src/db.rs` | Rewrite for normalized SQL (~350 → ~500 lines) |
| `backend-rust/src/scoring.rs` | +90 lines (3 new functions) |
| `backend-rust/src/graphql.rs` | +150 lines (10 queries + 12 mutations) |
| `backend-rust/src/framework.rs` | RwLock wrapping, reload method, strategies from JSON |
| `backend-rust/src/auth.rs` | JWKS cache, 3 new guard functions |
| `backend-rust/src/config.rs` | +3 env var fields |
| `backend-rust/src/main.rs` | RwLock, mod storage, reload route |
| `backend-rust/Cargo.toml` | +4 crate dependencies |
| `frontend/src/types/index.ts` | +80 lines (new types for engagements, gaps, evidence, etc.) |
| `frontend/src/lib/api.ts` | +100 lines (5 new API groups) |
| `frontend/src/app/layout.tsx` | Wrap with `AuthProvider` |
| `frontend/src/app/(app)/dashboard/page.tsx` | Wire to real API |
| `frontend/src/app/(app)/customers/page.tsx` | Wire to real API |
| `frontend/src/app/(app)/assessments/page.tsx` | Wire to real API |
| `frontend/src/app/(app)/assessments/[id]/page.tsx` | Add gap, evidence, targets tabs |
| `frontend/src/app/(app)/assessments/[id]/pillar/[pillarId]/page.tsx` | Wire to real API |
| `frontend/src/app/(app)/framework/page.tsx` | Wire to real API |
| `docker-compose.yml` | Add azurite + report-service containers |
| `.infra/main.bicep` | Add Storage Account + report-service Container App |

**DELETE:**

| File | Reason |
|------|--------|
| `frontend/src/lib/types.ts` | Duplicate type system — replaced by `types/index.ts` |
| `frontend/src/lib/constants.ts` | Mock data — all pages wired to real API |

---

## 10. Validation Findings & Enrichments

> Automated validation of SDD v2.0 against the live codebase and cross-referencing the database schema against all 35 requirements (20 FR + 15 NFR). Findings classified as CONFLICT (SDD says X, code says Y), GAP (SDD requires but doesn't exist), INCOMPLETE (SDD is vague where precision is needed), or CONSISTENT (matches).

### 10.1 SDD vs Codebase Consistency

#### CONFLICTS (must resolve before implementation)

| # | Area | SDD Says | Code Says | Resolution |
|---|------|----------|-----------|------------|
| C1 | Primary key types | `UUID` for all tables | `TEXT` in migrations, `String` in Rust models | Migration 003 must `ALTER COLUMN id TYPE UUID USING id::uuid` for `customers` and `assessments`. All new tables use native UUID. |
| C2 | `customers` table | Drops `tshirt_size`, `account_team`; adds `size TEXT` with `small/medium/large/enterprise` | Has `tshirt_size TEXT` (`S/M/L/XL`), `account_team JSONB` | **Keep `tshirt_size` and `account_team`** — these are used by Admin Platform (Sub-Project 4). Add `size` as alias or computed field. Do NOT drop columns that exist in production. |
| C3 | `assessments.customer_id` | SDD only has `engagement_id` | Has `customer_id TEXT FK` | **Keep `customer_id` on assessments** as denormalized FK for query convenience. Add `engagement_id` as new FK. Queries that join customer→assessment still work without going through engagements. |
| C4 | `selected_level` type | `f64` / `DOUBLE PRECISION` | `i32` in `models.rs`, `SubmitResponseInput`, `QuestionScore` | Change to `f64` in Rust models. Migration uses `DOUBLE PRECISION` for new `assessment_responses` table. |
| C5 | Overall score formula | Weighted SUMPRODUCT across all capabilities | `scoring.rs:108` uses simple mean of pillar scores | **Fix in scoring.rs** — change to `SUMPRODUCT(all_cap_scores × all_cap_weights) / SUM(all_cap_weights)` to match SDD. This is a bug in the current implementation. |
| C6 | Auth roles | 5 roles: admin, facilitator, assessment_lead, customer, viewer | Only `require_internal` (admin/facilitator/viewer) and `require_editor` (admin/facilitator) | Add 3 new guards as specified in Section 9.6. Users with `assessment_lead` or `customer` role currently get denied — this must be fixed. |
| C7 | Strategy capability mappings | `framework.rs` uses `C1, C4` notation | `03-strategy-matrix.md` uses `1.1, 1.3, 1.6` dot-notation | **Align to dot-notation** (matches `scoring-criteria.json` IDs). Move strategies from hardcoded Rust to JSON file. |
| C8 | S1 capabilities in code vs docs | `framework.rs` S1: P1=[C1,C4], P2=[C1,C5] | `strategy-matrix.md` S1: P1=[1.1,1.3,1.6], P2=[2.1,2.3,2.9] | **Strategy matrix is authoritative** — update `framework.rs` or move to JSON. |
| C9 | Frontend data sources | SDD implies all pages use real API | 4 of 6 app pages use hardcoded mock data from `constants.ts` | Acknowledged — Section 9.9 defines the wiring order. Phase 4 of implementation addresses this. |

#### GAPS (SDD requires, code doesn't have yet)

| # | Area | What's Missing | Implementation Phase |
|---|------|---------------|---------------------|
| G1 | 13 normalized tables | All proposed tables are new | Phase 1 (migration 003) |
| G2 | Engagements tier | No table, model, or GraphQL type | Phase 2 |
| G3 | PE Readiness Score | `pe` flag exists in JSON but scoring engine ignores it | Phase 2 |
| G4 | Gap prioritization (P0-P3) | No implementation | Phase 2 |
| G5 | Capability targets | No table or API | Phase 2 |
| G6 | Score override mutation | No implementation | Phase 2 |
| G7 | Report generation mutation + Python service | No code, no Dockerfile, no directory | Phase 5 |
| G8 | Audit log table + queries | No implementation | Phase 1 |
| G9 | Search/filter parameters on queries | No arguments on `assessments` or `customers` queries | Phase 4 |
| G10 | Consolidated multi-area view | No query | Phase 3 |
| G11 | Azurite in Docker Compose | Not present | Phase 1 |
| G12 | Python service in Docker Compose | Not present | Phase 5 |
| G13 | JWKS caching | Every request fetches JWKS live (~100-300ms penalty) | Phase 1 |

#### INCOMPLETE (SDD is vague where precision is needed)

| # | Area | Issue | Resolution |
|---|------|-------|------------|
| I1 | Framework JSON completeness | `scoring-criteria.json` claims 28 capabilities / 171 questions, but only 3/28 (P1-C1 to P1-C3) have full practice-specific characterizations. The remaining 25 use generic L0-L4 descriptions. SDD doesn't acknowledge this. | Add note to SDD Section 7: "Gap G-01 in `planning/se-characterization-gaps-remediation-plan.md` tracks the 25 incomplete capabilities. Scoring results for these capabilities rely on generic descriptors until remediation is complete." |
| I2 | Strategy mapping authority | SDD describes strategies narratively but doesn't reproduce the authoritative capability-ID-per-strategy table | Add Section 9.5 addendum: explicit strategy→capability mapping table using `scoring-criteria.json` IDs |
| I3 | Maturity level thresholds | SDD inherits thresholds from JSON/code but doesn't state them explicitly | Already documented in Section 2.2 (B4). Confirm: L0 < 0.5, L1 ≥ 0.5, L2 ≥ 1.5, L3 ≥ 2.5, L4 ≥ 3.5 |

### 10.2 Schema vs Requirements Coverage

#### Full Coverage (no changes needed)

| ID | Requirement | Coverage |
|----|------------|----------|
| FR-02 | Consolidated view (multi-area) | FULL — computable via SQL join on `assessments` + `capability_scores` weighted by `total_developers` |
| FR-06 | Audit trail | FULL — `audit_log` table covers all required fields and actions |
| FR-07 | Facilitator dashboard | FULL — all data computable from existing tables with `idx_assessments_status` |
| FR-09 | Search & filters | FULL — normalized schema + indexes support all filter patterns |
| FR-17 | Industry benchmarks | FULL — `industry_benchmarks` table covers percentile data with source citations |
| NFR-01 | Performance | FULL — indexes exist for main hot paths |
| NFR-02–05 | Scalability, Availability, Security, Observability | FULL — infrastructure-level, no schema changes |
| NFR-07–10 | Localization, Accessibility, Testability, DevOps | FULL — `engagements.language` covers report language; rest is application/infra level |

#### Partial Coverage (needs enrichment)

| ID | Requirement | What Exists | What's Missing |
|----|------------|-------------|----------------|
| FR-01 | Assessment lifecycle | `assessments.status` column exists | No `CHECK` constraint for 7 valid states. No `reopened_at`, `reopened_by`, `reopened_justification` columns. |
| FR-03 | Report generation | Python service designed in Section 9.8 | No `generated_reports` table to track status, blob path, language. Also needed by FR-08 (client dashboard report downloads) and FR-16 (BOARD config). |
| FR-08 | Client dashboard | Scores computable from existing tables | Depends on missing `generated_reports` table for report download links. |
| FR-11 | ODM integration | `odm_mappings` table exists (framework-level definitions) | No `assessment_odm_values` table for per-assessment measured values. |
| FR-12 | Business case classification | `strategy_business_cases` table exists | No `CHECK` on `case_type`; no `classification_source` column; no index for the >50% Defend alert query. |
| FR-16 | Board-ready report | Report generation covers PDF output | Depends on missing `generated_reports` table; no BOARD-specific config (tone, detail level). |
| FR-18 | KM maturity alignment | Capability scores partially cover KM indicators | No dedicated KM cross-reference storage. |
| FR-20 | Metric quality scoring | OGSIM concepts referenced | No `metric_quality_scores` table. |
| NFR-06 | GDPR/LGPD | Data retention described | No `deleted_at`, `anonymized_at`, `is_anonymized` on `customers`. 90-day anonymization job has no schema support. |
| NFR-12 | Data interoperability | Normalized tables are DORA/SPACE-compatible | No DORA-specific export mapping or JSON-LD schema. |
| NFR-14 | Change management readiness | `capability_scores.gap_to_target` enables gap-based calculation | No column for computed change management effort estimate. |
| NFR-15 | Responsible AI compliance | AI governance questions exist in framework | No `jurisdiction` column; no Responsible AI sub-score storage. |

#### Missing Coverage (new tables required)

| ID | Requirement | Priority | Table(s) Needed |
|----|------------|----------|-----------------|
| FR-04 | Notifications | P2 | `notifications` — queue with `recipient_email`, `notification_type`, `status` (pending/sent/failed), `scheduled_for` |
| FR-05 | Assessment comparison | P2 | `baseline_assessment_id` FK on `assessments` + `assessment_comparisons` table with deltas and improvement rate |
| FR-10 | Data export | P2 | `export_jobs` — async job tracking with `status`, `blob_path`, `scope_entity_type/id` |
| FR-13 | AI×Human readiness | P2 | `ai_readiness_score`, `human_readiness_score`, `readiness_quadrant` columns on `assessments` |
| FR-14 | Agent maturity sub-assessment | P2 | `agent_maturity_assessments` + `agent_capability_scores` (6 capabilities × 5 levels) |
| FR-15 | C-Suite value metrics | P1 | `assessment_value_metrics` — per-assessment metric readings with time-saved vs value-created distinction |
| FR-19 | Value velocity tracking | P2 | `assessment_value_velocity` — velocity score, adoption phase, value pattern (drip/stream) |
| NFR-11 | AI guardrails / provenance | P0 | `ai_output_provenance` — model ID, prompt hash, confidence score, human review status |
| NFR-13 | AI cost tracking | P2 | `ai_cost_records` + `ai_budget_caps` — per-invocation cost, monthly caps per engagement |

### 10.3 Recommended Schema Additions

Based on the validation findings, the following tables and columns should be added to Section 5:

```sql
-- ============================================
-- FR-01: Assessment lifecycle constraints
-- ============================================
ALTER TABLE assessments
    ADD CONSTRAINT chk_assessment_status
    CHECK (status IN ('draft','in_progress','scoring','review','completed','archived','reopened')),
    ADD COLUMN reopened_at TIMESTAMPTZ,
    ADD COLUMN reopened_by TEXT,
    ADD COLUMN reopened_justification TEXT,
    ADD COLUMN customer_id UUID REFERENCES customers(id),  -- keep denormalized FK (C3)
    ADD COLUMN baseline_assessment_id UUID REFERENCES assessments(id),  -- FR-05
    ADD COLUMN assessment_sequence INT DEFAULT 1;  -- 1=baseline, 2+=re-assessment

-- ============================================
-- FR-03/FR-08/FR-16: Generated reports tracking
-- ============================================
CREATE TABLE generated_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id) NOT NULL,
    report_type TEXT NOT NULL,         -- 'score_justification','gap_analysis','roadmap','executive_summary','board_report','progress'
    format TEXT NOT NULL,              -- 'pdf','docx','pptx'
    language TEXT NOT NULL,            -- 'en','es','pt-br'
    blob_path TEXT,
    status TEXT NOT NULL DEFAULT 'pending',  -- 'pending','generating','completed','failed'
    board_tone TEXT,                   -- FR-16: 'standard','diplomatic'
    detail_level TEXT,                 -- FR-16: 'summary','detailed'
    generated_by TEXT,
    generated_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_generated_reports_assessment ON generated_reports(assessment_id);

-- ============================================
-- FR-04: Notifications queue
-- ============================================
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    session_id UUID REFERENCES assessment_sessions(id),
    recipient_email TEXT NOT NULL,
    notification_type TEXT NOT NULL,   -- 'session_reminder_24h','session_completed','all_responses_submitted'
    status TEXT NOT NULL DEFAULT 'pending',  -- 'pending','sent','failed'
    scheduled_for TIMESTAMPTZ NOT NULL,
    sent_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_notifications_pending ON notifications(scheduled_for) WHERE status = 'pending';

-- ============================================
-- FR-13: AI Readiness × Human Readiness
-- ============================================
ALTER TABLE assessments
    ADD COLUMN ai_readiness_score DOUBLE PRECISION,
    ADD COLUMN human_readiness_score DOUBLE PRECISION,
    ADD COLUMN readiness_quadrant TEXT
        CHECK (readiness_quadrant IN ('ideal','tech_first','people_first','starting'));

-- ============================================
-- FR-14: Agent Maturity Sub-Assessment
-- ============================================
CREATE TABLE agent_maturity_assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id) NOT NULL,
    is_enabled BOOLEAN DEFAULT FALSE,
    sweet_spot_result TEXT,            -- 'viable','overkill','not_ready','costs_prohibitive','needs_human_touch','reliability_concern','realtime_constraint'
    assessed_at TIMESTAMPTZ DEFAULT NOW(),
    assessed_by TEXT
);

CREATE TABLE agent_capability_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_assessment_id UUID REFERENCES agent_maturity_assessments(id) NOT NULL,
    capability TEXT NOT NULL,          -- 'perception','decisioning','actioning','agency','adaptability','knowledge'
    level TEXT NOT NULL,               -- 'minimal','emerging','basic','intermediate','advanced'
    level_numeric INT NOT NULL CHECK (level_numeric BETWEEN 1 AND 5),
    notes TEXT,
    UNIQUE(agent_assessment_id, capability)
);

-- ============================================
-- FR-15: C-Suite Value Metrics
-- ============================================
CREATE TABLE assessment_value_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id) NOT NULL,
    metric_category TEXT NOT NULL,     -- 'reduce_cost','grow_revenue'
    metric_name TEXT NOT NULL,
    metric_value DOUBLE PRECISION,
    metric_unit TEXT,
    time_saved_hours_weekly DOUBLE PRECISION,
    value_created_hours_weekly DOUBLE PRECISION,
    data_source TEXT,
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, metric_name)
);

-- ============================================
-- FR-19: Value Velocity
-- ============================================
CREATE TABLE assessment_value_velocity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id) NOT NULL,
    baseline_assessment_id UUID REFERENCES assessments(id),
    adoption_phase TEXT,              -- 'experimentation','integration','transformation','innovation'
    score_improvement DOUBLE PRECISION,
    business_impact_factor DOUBLE PRECISION,
    time_elapsed_months DOUBLE PRECISION,
    velocity_score DOUBLE PRECISION,
    velocity_pattern TEXT,            -- 'value_drip','value_stream'
    calculated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- NFR-11: AI Output Provenance
-- ============================================
CREATE TABLE ai_output_provenance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    output_type TEXT NOT NULL,         -- 'recommendation','insight','benchmark_comparison','board_report_section'
    model_id TEXT NOT NULL,
    prompt_hash TEXT NOT NULL,
    confidence_score DOUBLE PRECISION,
    human_review_status TEXT DEFAULT 'pending',  -- 'pending','approved','rejected','edited'
    reviewed_by TEXT,
    reviewed_at TIMESTAMPTZ,
    output_included_in_report BOOLEAN DEFAULT FALSE,
    token_count_input INT,
    token_count_output INT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_ai_provenance_assessment ON ai_output_provenance(assessment_id);
CREATE INDEX idx_ai_provenance_review ON ai_output_provenance(human_review_status) WHERE human_review_status = 'pending';

-- ============================================
-- NFR-13: AI Cost Tracking
-- ============================================
CREATE TABLE ai_cost_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id UUID REFERENCES engagements(id),
    assessment_id UUID REFERENCES assessments(id),
    provenance_id UUID REFERENCES ai_output_provenance(id),
    feature_name TEXT NOT NULL,
    model_id TEXT NOT NULL,
    tokens_input INT NOT NULL,
    tokens_output INT NOT NULL,
    estimated_cost_usd NUMERIC(10,6) NOT NULL,
    invocation_timestamp TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_ai_cost_engagement ON ai_cost_records(engagement_id, invocation_timestamp);

CREATE TABLE ai_budget_caps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engagement_id UUID REFERENCES engagements(id) NOT NULL UNIQUE,
    monthly_cap_usd NUMERIC(10,2),
    alert_threshold_pct INT DEFAULT 80,
    cap_set_by TEXT,
    cap_set_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- FR-10: Export Jobs
-- ============================================
CREATE TABLE export_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requested_by TEXT NOT NULL,
    export_type TEXT NOT NULL,         -- 'assessment_json','scores_csv','responses_csv','bulk_customer','bulk_engagement'
    scope_entity_type TEXT,
    scope_entity_id UUID,
    format TEXT NOT NULL,              -- 'json','csv'
    status TEXT NOT NULL DEFAULT 'pending',  -- 'pending','processing','completed','failed'
    blob_path TEXT,
    error_message TEXT,
    requested_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

-- ============================================
-- NFR-06: GDPR/LGPD soft-delete support
-- ============================================
ALTER TABLE customers
    ADD COLUMN deleted_at TIMESTAMPTZ,
    ADD COLUMN anonymized_at TIMESTAMPTZ,
    ADD COLUMN is_anonymized BOOLEAN DEFAULT FALSE;
CREATE INDEX idx_customers_pending_anonymization
    ON customers(deleted_at) WHERE deleted_at IS NOT NULL AND anonymized_at IS NULL;

-- ============================================
-- FR-11: Per-assessment ODM measured values
-- ============================================
CREATE TABLE assessment_odm_values (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id) NOT NULL,
    odm_mapping_id UUID REFERENCES odm_mappings(id) NOT NULL,
    measured_value TEXT,
    measured_unit TEXT,
    data_source TEXT,
    recorded_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, odm_mapping_id)
);
```

### 10.4 Validation Summary

| Category | Count | Impact |
|----------|-------|--------|
| **CONFLICTS** (code ≠ SDD) | 9 | Must resolve before implementation. Most critical: C5 (overall score formula bug), C6 (auth roles deny valid users), C7-C8 (strategy mappings diverged). |
| **GAPS** (SDD requires, doesn't exist) | 13 | Expected — these are what the implementation phases will build. All mapped to phases in Section 6. |
| **INCOMPLETE** (SDD needs precision) | 3 | Documentation gaps. I1 (25/28 capabilities generic) is the most impactful — affects scoring reliability. |
| **SCHEMA MISSING** (tables needed for FRs/NFRs) | 12 new tables + 8 ALTER statements | Section 10.3 provides complete SQL. Total schema: **27 tables** (15 original + 12 additions). |
| **FULL COVERAGE** | 14 of 35 requirements | No schema changes needed for these. |

**Revised table count:** With the 12 additions from Section 10.3, the complete schema grows from 15 tables to **27 tables**. This covers all 20 FRs and 15 NFRs at FULL or PARTIAL level, with the remaining PARTIAL items being application-logic concerns (not schema gaps).

---

## References

1. Gartner — *3 Irreversible Impacts of Agentic AI on Work* (G00826373), 2025
2. Gartner — *5 Agentic AI Capabilities That Turn Autonomy Into Adoption* (G00827019), 2025
3. Gartner — *10 AI Value Metrics That Matter to the C-Suite* (G00822133), 2025
4. Gartner — *Agentic AI Benchmarks Across the Enterprise and HR* (G00827297), 2025
5. Gartner — *AI-Driven Methods for Cost-Efficiency* (G00826996), 2025
6. Gartner — *Assessing GenAI for Modernizing Legacy Application Code* (G00811968), 2025
7. Gartner — *How to Interpret and Act on 2025 AI Index Report Insights* (G00834529), 2025
8. Gartner — *How to Present to the Board on AI* (G00821637), 2025
9. IDC — *Agentic AI Platforms and Strategies* (US53184025), 2026
10. IDC — *2026 Ushers in Deeper Maturity in the Agentic Era* (US53184025), 2026
11. IDC — *Enterprise Applications and Agent Strategies* (US53184025), 2026
12. IDC — *The Speed of AI Value Creation* (US53174825), 2025
13. Gartner — *Knowledge Management Maturity Assessment* (G00786025), 2024
14. Gartner — *Outcome-Driven Metrics for the Digital Era* (G00821655), 2025
15. Gartner — *Productivity Gains Alone Won't Pay for AI* (G00823889), 2025
16. Gartner — *Select Reliable Metrics to Assess Strategy Performance* (G00811975), 2025
17. Gartner — *The 3 Business Cases of Generative AI Value* (G00823006), 2025
18. Gartner — *Tool: AI Agent Assessment Framework* (G00836131), 2025
19. Gartner — *Walking the Golden Path to AI Value* (G00841075), 2025
20. Gartner — *When to Use or Not to Use AI Agents* (G00827372), 2025
