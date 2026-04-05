# AI Maturity Assessment Workbook v2.3 (Automated)

> **Markdown version** of `AI_Maturity_Assessment_Workbook_v2.3_Automated.xlsx`

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Assessment_Workbook_v2.3_Automated.xlsx |
| **Type** | Excel Workbook (Automated with formulas) |
| **Purpose** | Automated scoring workbook for AI Maturity assessments |
| **Audience** | GBBs (Facilitators), Assessment Delivery Teams |
| **Version** | v2.3 |

---

## Workbook Structure

### Sheet 1: Instructions
- How to use the workbook
- Scoring guidelines (evidence-based, conservative scoring, 0.5 increments)
- Color coding legend
- Formula explanations

### Sheet 2: Customer Information
| Field | Description |
|-------|-------------|
| Customer Name | Organization name |
| Industry | Vertical/sector |
| Developer Count | Total developers in scope |
| Assessment Date | Date of assessment |
| Facilitator | GBB name |
| Account Team | AE/ATS/CSAM names |
| MCEM Stage | Current pipeline stage |

### Sheet 3: Pillar 1 — Developer Productivity

**8 Capabilities scored (C1.1 – C1.8)**

| ID | Capability | Weight | Score (0-4) |
|----|-----------|--------|-------------|
| 1.1 | AI Coding Assistants & GitHub Copilot | 3 | _____ |
| 1.2 | Development Environment Standardization | 2 | _____ |
| 1.3 | Code Review Automation & Quality | 2 | _____ |
| 1.4 | Testing & Test Generation | 2 | _____ |
| 1.5 | Knowledge Management & Documentation | 2 | _____ |
| 1.6 | Developer Experience & Cognitive Load | 3 | _____ |
| 1.7 | Onboarding & Time to Productivity | 2 | _____ |
| 1.8 | Code Quality Metrics & Technical Debt | 2 | _____ |

**Pillar 1 Score:** `=SUMPRODUCT(scores, weights) / SUM(weights)`

Each capability has sub-questions with individual weights (1.0, 0.8, 0.5, 0.3).

### Sheet 4: Pillar 2 — DevOps Lifecycle

**10 Capabilities scored (C2.1 – C2.10)**

| ID | Capability | Weight | Score (0-4) |
|----|-----------|--------|-------------|
| 2.1 | CI/CD Pipeline Automation | 3 | _____ |
| 2.2 | Test Automation & Quality Gates | 3 | _____ |
| 2.3 | Security Scanning & Compliance | 3 | _____ |
| 2.4 | Release Management & Deployment | 3 | _____ |
| 2.5 | Observability & Monitoring | 2 | _____ |
| 2.6 | Incident Response & Management | 2 | _____ |
| 2.7 | Infrastructure as Code & Automation | 2 | _____ |
| 2.8 | DORA Metrics & Performance | 2 | _____ |
| 2.9 | Agentic DevOps & SRE Automation | 2 | _____ |
| 2.10 | Deployment Frequency & Velocity | 2 | _____ |

**Pillar 2 Score:** `=SUMPRODUCT(scores, weights) / SUM(weights)`

### Sheet 5: Pillar 3 — Application Platform

**10 Capabilities scored (C3.1 – C3.10)**

| ID | Capability | Weight | Score (0-4) |
|----|-----------|--------|-------------|
| 3.1 | Cloud Architecture & Infrastructure | 2 | _____ |
| 3.2 | Platform Engineering & IDP | 3 | _____ |
| 3.3 | AI/ML Operations (MLOps) | 3 | _____ |
| 3.4 | Model Evaluation & AI Safety | 3 | _____ |
| 3.5 | RAG Systems & Knowledge Retrieval | 2 | _____ |
| 3.6 | AI Agents & Orchestration | 3 | _____ |
| 3.7 | Data Management & Governance | 2 | _____ |
| 3.8 | API Management & Service Mesh | 2 | _____ |
| 3.9 | Disaster Recovery & Business Continuity | 2 | _____ |
| 3.10 | Cost Optimization & FinOps | 2 | _____ |

**Pillar 3 Score:** `=SUMPRODUCT(scores, weights) / SUM(weights)`

### Sheet 6: Summary Dashboard

**Overall Maturity Score:** `=SUMPRODUCT(all_scores, all_weights) / SUM(all_weights)`

| Metric | Formula | Result |
|--------|---------|--------|
| Overall Score | Weighted average of 28 capabilities | _____ |
| P1 Score | Weighted average of 8 P1 capabilities | _____ |
| P2 Score | Weighted average of 10 P2 capabilities | _____ |
| P3 Score | Weighted average of 10 P3 capabilities | _____ |
| PE Readiness | Weighted average of 14 PE-relevant capabilities | _____ |
| Maturity Level | Based on overall score range | _____ |

**Maturity Level Mapping:**
| Score Range | Level | Name |
|-------------|-------|------|
| 0.0 – 0.4 | L0 | Traditional |
| 0.5 – 1.4 | L1 | AI-Assisted |
| 1.5 – 2.4 | L2 | AI-Enhanced |
| 2.5 – 3.4 | L3 | AI-Optimized |
| 3.5 – 4.0 | L4 | Agentic/Autonomous |

**PE Readiness Recommendation:**
| PE Score | Recommendation |
|----------|----------------|
| 0.0 – 1.5 | Three Horizons Strong Candidate |
| 1.5 – 2.5 | Three Horizons Good Candidate (Hybrid) |
| 2.5 – 3.5 | Enhancement Path |
| 3.5+ | Strategic Partnership |

### Sheet 7: Gap Analysis

| Capability | Current | Target | Gap | Weight | Priority |
|-----------|---------|--------|-----|--------|----------|
| (Auto-populated from scoring sheets) | | | | | |

**Priority Classification:**
| Gap Size | Business Impact | Priority |
|----------|----------------|----------|
| ≥2 levels | High | P0 — Critical |
| 1-2 levels | High | P1 — High |
| 1 level | Medium | P2 — Medium |
| <1 level | Low-Medium | P3 — Low |

### Sheet 8: T-Shirt Sizing & Investment

| Size | Developers | Annual ACR Range | Duration |
|------|-----------|------------------|----------|
| Small (S) | 100–1,000 | $142K–$327K | 6–12 months |
| Medium (M) | 1,000–5,000 | $1.68M–$7.21M | 12–18 months |
| Large (L) | 5,000–15,000 | $7.21M–$22.37M | 18–30 months |
| X-Large (XL) | 15,000+ | $22.37M–$58.51M | 24–36 months |

### Sheet 9: Radar Chart Data
- Pre-formatted data for radar/spider chart visualization
- 3-pillar comparison (current vs. target)
- Per-capability scores for detailed heatmap

---

## Scoring Guidelines

1. **Evidence-Based:** All scores must be supported by documented evidence
2. **Conservative:** When uncertain between levels, choose the lower score
3. **Half-Points:** Use 0.5 increments when capability is clearly between levels
4. **Calibration:** Review scores across pillars to ensure coherence
5. **Consensus:** Validate scores with multiple stakeholders

## Weight Distribution

- **Weight 3 (High Impact):** 8 capabilities (P1: C1.1, C1.6 | P2: C2.1-C2.4 | P3: C3.2-C3.4, C3.6)
- **Weight 2 (Medium Impact):** 20 capabilities (all remaining)
- **Total Weight Points:** 64 (8×3 + 20×2)

---

*This workbook automates the scoring calculation using the SUMPRODUCT formula. For manual calculation guidance, see `AI_Maturity_Score_Calculation_Methodology_v2.3.md`.*
