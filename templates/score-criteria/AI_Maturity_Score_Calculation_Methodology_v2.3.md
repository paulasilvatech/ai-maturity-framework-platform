# AI Maturity Score Calculation Methodology v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.
> Source content derived from the framework documentation and reference appendices.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Score_Calculation_Methodology_v2.3 |
| **Type** | Scoring Methodology Guide |
| **Audience** | GBBs, Assessment Facilitators |
| **Version** | v2.3 |

---

## Table of Contents

- [1. Overview](#1-overview)
- [2. Weighted Score Formula](#2-weighted-score-formula)
- [3. Capability Weights](#3-capability-weights)
- [4. Question Weights](#4-question-weights)
- [5. Maturity Level Mapping](#5-maturity-level-mapping)
- [6. Platform Engineering (PE) Readiness](#6-platform-engineering-pe-readiness)
- [7. Gap Prioritization](#7-gap-prioritization)
- [8. T-Shirt Sizing](#8-t-shirt-sizing)
- [9. Scoring Guidelines](#9-scoring-guidelines)

---

## 1. Overview

The AI Maturity Score Calculation Methodology provides a standardized, repeatable approach to scoring customer maturity across 28 capabilities organized in 3 pillars. Scores are evidence-based, weighted by business impact, and produce a single maturity level (L0–L4) per pillar and overall.

## 2. Weighted Score Formula

The overall maturity score is calculated using the **SUMPRODUCT** formula:

```
Overall Score = SUMPRODUCT(capability_scores, capability_weights) / SUM(capability_weights)
```

### Per-Pillar Calculation

Each pillar's score uses the same formula applied to its own capabilities:

| Pillar | Formula |
|--------|---------|
| P1 Score | `SUMPRODUCT(P1_scores[1..8], P1_weights[1..8]) / SUM(P1_weights[1..8])` |
| P2 Score | `SUMPRODUCT(P2_scores[1..10], P2_weights[1..10]) / SUM(P2_weights[1..10])` |
| P3 Score | `SUMPRODUCT(P3_scores[1..10], P3_weights[1..10]) / SUM(P3_weights[1..10])` |
| Overall | `SUMPRODUCT(all_scores[1..28], all_weights[1..28]) / SUM(all_weights[1..28])` |

### Per-Capability Calculation

Each capability score is the weighted average of its constituent questions:

```
Capability Score = SUMPRODUCT(question_scores, question_weights) / SUM(question_weights)
```

## 3. Capability Weights

**Weight Distribution:**
- **Weight 3 (High Impact):** 8 capabilities
- **Weight 2 (Medium Impact):** 20 capabilities
- **Total Weight Points:** 64 (8×3 + 20×2)

### Pillar 1: Developer Productivity (8 capabilities)

| ID | Capability | Weight |
|----|-----------|--------|
| 1.1 | AI Coding Assistants & GitHub Copilot | **3** |
| 1.2 | Development Environment Standardization | 2 |
| 1.3 | Code Review Automation & Quality | 2 |
| 1.4 | Testing & Test Generation | 2 |
| 1.5 | Knowledge Management & Documentation | 2 |
| 1.6 | Developer Experience & Cognitive Load | **3** |
| 1.7 | Onboarding & Time to Productivity | 2 |
| 1.8 | Code Quality Metrics & Technical Debt | 2 |

**P1 Total Weight:** 18 (2×3 + 6×2)

### Pillar 2: DevOps Lifecycle (10 capabilities)

| ID | Capability | Weight |
|----|-----------|--------|
| 2.1 | CI/CD Pipeline Automation | **3** |
| 2.2 | Test Automation & Quality Gates | **3** |
| 2.3 | Security Scanning & Compliance | **3** |
| 2.4 | Release Management & Deployment | **3** |
| 2.5 | Observability & Monitoring | 2 |
| 2.6 | Incident Response & Management | 2 |
| 2.7 | Infrastructure as Code & Automation | 2 |
| 2.8 | DORA Metrics & Performance | 2 |
| 2.9 | Agentic DevOps & SRE Automation | 2 |
| 2.10 | Deployment Frequency & Velocity | 2 |

**P2 Total Weight:** 24 (4×3 + 6×2)

### Pillar 3: Application Platform (10 capabilities)

| ID | Capability | Weight |
|----|-----------|--------|
| 3.1 | Cloud Architecture & Infrastructure | 2 |
| 3.2 | Platform Engineering & IDP | **3** |
| 3.3 | AI/ML Operations (MLOps) | **3** |
| 3.4 | Model Evaluation & AI Safety | **3** |
| 3.5 | RAG Systems & Knowledge Retrieval | 2 |
| 3.6 | AI Agents & Orchestration | **3** |
| 3.7 | Data Management & Governance | 2 |
| 3.8 | API Management & Service Mesh | 2 |
| 3.9 | Disaster Recovery & Business Continuity | 2 |
| 3.10 | Cost Optimization & FinOps | 2 |

**P3 Total Weight:** 24 (4×3 + 6×2) *(Note: The docx-reference-appendix marks P3.4 as weight 3, but some sources show it as 2. Follow the canonical scoring-criteria.json.)*

## 4. Question Weights

Each question within a capability has an individual weight reflecting its diagnostic importance:

| Weight | Label | Usage |
|--------|-------|-------|
| **1.0** | High | Primary KPI questions — critical indicators of maturity |
| **0.8** | Medium | Important supporting evidence questions |
| **0.5** | Low | Contextual questions providing additional signal |
| **0.3** | Informational | Background questions for context; minimal scoring impact |

### Example: Capability 1.1 — AI Coding Assistants

| Question | Weight | Unit |
|----------|--------|------|
| What percentage of developers have active Copilot licenses? | 1.0 | percentage |
| What is the average Copilot acceptance rate? | 0.8 | percentage |
| How many lines of code are AI-generated monthly? | 0.5 | count |
| Is there an AI coding policy in place? | 0.3 | boolean |

## 5. Maturity Level Mapping

The numeric score maps to maturity levels as follows:

| Score Range | Level | Name | AI Adoption |
|-------------|-------|------|-------------|
| 0.0 – 0.4 | **L0** | Traditional | 0% |
| 0.5 – 1.4 | **L1** | AI-Assisted | <20% |
| 1.5 – 2.4 | **L2** | AI-Enhanced | 50%+ |
| 2.5 – 3.4 | **L3** | AI-Optimized | 75%+ |
| 3.5 – 4.0 | **L4** | Agentic/Autonomous | 90%+ |

### Scoring Guidelines for Level Assignment

- **L0 (0):** No evidence of the practice; fully manual or absent
- **L1 (1):** Pilot or initial adoption; <20% coverage; basic tooling exists
- **L2 (2):** Significant adoption; 50%+ coverage; established processes and automation
- **L3 (3):** Advanced adoption; 75%+ coverage; AI-powered optimization and predictive capabilities
- **L4 (4):** Full maturity; 90%+ coverage; autonomous/agentic capabilities with minimal human intervention

## 6. Platform Engineering (PE) Readiness

### PE-Relevant Capabilities

14 of 28 capabilities are marked as PE-relevant:

| Pillar | PE Capabilities |
|--------|----------------|
| P1 | 1.1, 1.2, 1.5, 1.6, 1.7 (5 of 8) |
| P2 | 2.1, 2.4, 2.5, 2.7, 2.9 (5 of 10) |
| P3 | 3.1, 3.2, 3.3, 3.5, 3.6, 3.8 (6 of 10) |

### PE Readiness Calculation

```
PE Score = SUMPRODUCT(pe_capability_scores, pe_capability_weights) / SUM(pe_capability_weights)
```

### PE Recommendation Thresholds

| PE Score Range | Recommendation |
|----------------|----------------|
| 0.0 – 1.5 | **Three Horizons Strong Candidate** — Full platform implementation recommended |
| 1.5 – 2.5 | **Three Horizons Good Candidate** — Hybrid approach with selective platform adoption |
| 2.5 – 3.5 | **Enhancement Path** — Improve existing platform with AI capabilities |
| 3.5+ | **Strategic Partnership** — Co-innovation opportunities |

## 7. Gap Prioritization

Gaps are prioritized using a matrix of gap size and business impact:

| Gap Size | Business Impact | Implementation Effort | Priority |
|----------|----------------|----------------------|----------|
| ≥2 levels | High | Any | **P0 — Critical** |
| 1–2 levels | High | Low–Medium | **P1 — High** |
| 1 level | Medium | Low | **P2 — Medium** |
| <1 level | Low–Medium | Any | **P3 — Low** |

### Priority Timeline

| Priority | Action Timeline |
|----------|----------------|
| P0 | 0–6 months (immediate) |
| P1 | 6–12 months |
| P2 | 12–18 months |
| P3 | 18–24 months |

## 8. T-Shirt Sizing

Investment sizing based on developer count and annual Azure Consumption Revenue (ACR):

| Size | Developers | Annual ACR Range | Duration |
|------|-----------|------------------|----------|
| **Small (S)** | 100–1,000 | $142K–$327K | 6–12 months |
| **Medium (M)** | 1,000–5,000 | $1.68M–$7.21M | 12–18 months |
| **Large (L)** | 5,000–15,000 | $7.21M–$22.37M | 18–30 months |
| **X-Large (XL)** | 15,000+ | $22.37M–$58.51M | 24–36 months |

### Key Pricing Inputs (as of November 2025)

| Product | Price |
|---------|-------|
| GitHub Enterprise Cloud (GHEC) | $21/user/month |
| GitHub Copilot Business | $19/user/month |
| GitHub Copilot Enterprise | $39/user/month |
| GHAS Code Security | $30/active committer/month |
| GHAS Secret Protection | $19/active committer/month |

### Standard Assumptions

- 50% Copilot Business adoption
- 25% Copilot Enterprise adoption
- ~20% active committers for GHAS sizing

## 9. Scoring Guidelines

1. **Evidence-Based:** All scores must be supported by documented evidence (screenshots, metrics, tool outputs)
2. **Conservative:** When uncertain between two levels, choose the lower score
3. **Half-Points:** Use 0.5 increments when a capability is clearly between levels
4. **Calibration:** Review scores across pillars to ensure coherence and consistency
5. **Consensus:** Validate scores with multiple customer stakeholders when possible
6. **Document KPIs:** For each capability, record the specific KPI and evidence used
7. **Avoid Product Bias:** Score based on practice maturity, not specific tool adoption

---

*For the machine-readable scoring criteria, see `docs/framework/scoring-criteria.json`. For per-pillar detailed criteria, see the companion Scoring Criteria documents.*
