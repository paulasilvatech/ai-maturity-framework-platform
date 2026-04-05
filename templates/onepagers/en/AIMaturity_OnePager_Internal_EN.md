# AI Maturity Assessment — Overview (Internal)

> **Markdown version** of the corresponding PDF one-pager document.

| Attribute | Value |
|-----------|-------|
| **Document** | AIMaturity_OnePager_Internal_EN.pdf |
| **Type** | PDF One-Pager |
| **Audience** | Internal Teams |
| **Language** | English |
| **Version** | v2.3 |

---

## Framework Overview

The AI Maturity Assessment is a structured methodology for evaluating organizational readiness across **3 pillars**, **28 capabilities**, **5 maturity levels**, and **7 strategic motions**.

### 3 Pillars

| Pillar | ID | Capabilities | Scope |
|--------|----|-------------|-------|
| **Developer Productivity** | P1 | 8 (C1–C8) | Code quality, AI coding adoption, testing, tech debt, inner source |
| **DevOps Lifecycle** | P2 | 10 (C1–C10) | CI/CD, GHAS, DORA metrics, monitoring, SRE, supply chain security |
| **Application Platform** | P3 | 10 (C1–C10) | Container platforms, IDP, AI services, governance, multi-agent systems |

### 5 Maturity Levels

| Level | Name | AI Adoption | Key Characteristics |
|-------|------|-------------|---------------------|
| **L0** | Traditional | 0% | Manual processes, no AI tooling, siloed teams |
| **L1** | AI-Assisted | <20% | Piloting AI tools, basic automation |
| **L2** | AI-Enhanced | 50%+ | Significant AI adoption, comprehensive automation |
| **L3** | AI-Optimized | 75%+ | AI agents for complex tasks, predictive capabilities |
| **L4** | Agentic/Autonomous | 90%+ | Multi-agent systems, self-healing, minimal human intervention |

---

## 7 Strategies

| # | Strategy | Primary Pillars | Key Outcome |
|---|----------|-----------------|-------------|
| **S1** | GitHub Platform Migration | P1, P2 | Land GitHub + GHAS |
| **S2** | Foundry + SRE Integration | P2, P3 | Enable AI Agents |
| **S3** | App Modernization (Three Horizons) | P3 | Platform Engineering |
| **S4** | AI Apps Development | P3 | Build AI Applications |
| **S5** | GHCP Acceleration | P1 | Expand Copilot seats |
| **S6** | Agentic Activation | P1, P2 | Activate PRU & Coding Agents |
| **S7** | Security & Governance | P2, P3 | Code-to-Cloud Security + AI Governance |

---

## Scoring Methodology

### Formula

```
Pillar Score = SUMPRODUCT(capability_scores, capability_weights) / SUM(capability_weights)
```

### Capability Weights

| Weight | Priority | Count | Description |
|--------|----------|-------|-------------|
| **3** | High | 8 capabilities | Core differentiators — highest impact on maturity |
| **2** | Medium | 20 capabilities | Supporting capabilities — important for completeness |

### Question Weights

| Weight | Classification | Usage |
|--------|---------------|-------|
| **1.0** | High | Critical KPI questions |
| **0.8** | Medium | Important practice questions |
| **0.5** | Low | Supporting detail questions |
| **0.3** | Informational | Context and background questions |

### Scoring Units

- **percentage** — Adoption rates, coverage metrics (e.g., "What % of repos use Copilot?")
- **count** — Absolute numbers (e.g., "How many pipelines run daily?")
- **boolean** — Yes/No presence checks (e.g., "Is secret scanning enabled?")
- **scale** — Qualitative assessment on a defined scale (e.g., "Rate your IDP maturity")

---

## Assessment Sessions

| Session | Topic | Duration | Internal Purpose |
|---------|-------|----------|-----------------|
| **S1** | Executive Discovery | 2 hours | Qualify opportunity, understand strategic context |
| **S2** | Developer Productivity (P1) | 2 hours | Assess 8 capabilities, identify Copilot expansion |
| **S3** | DevOps Lifecycle (P2) | 2 hours | Assess 10 capabilities, identify GHAS/Actions gaps |
| **S4** | Application Platform (P3) | 2 hours | Assess 10 capabilities, identify platform/AI opportunities |
| **S5** | Analysis & Scoring | 2 hours | Internal scoring, gap analysis, roadmap preparation |
| **S6** | Roadmap Presentation | 2 hours | Present findings, align on next steps, secure commitment |

---

## PE Readiness & T-Shirt Sizing

| T-Shirt Size | Developer Count | ACR Range | Typical Scope |
|--------------|----------------|-----------|---------------|
| **S** | 100–250 | $50K–$150K | Single-pillar focus, targeted improvements |
| **M** | 250–500 | $150K–$500K | Two-pillar engagement, cross-functional initiatives |
| **L** | 500–1,000 | $500K–$1.5M | Full framework deployment, platform engineering |
| **XL** | 1,000+ | $1.5M+ | Enterprise-wide transformation, multi-region |

### PE Readiness Scoring Thresholds

| Score Range | Readiness | Recommended Action |
|-------------|-----------|-------------------|
| **0.0–1.0** | Not Ready | Foundation building required; focus on S1, S5 |
| **1.0–2.0** | Emerging | Targeted investments in highest-gap areas |
| **2.0–3.0** | Ready | Full PE engagement with phased roadmap |
| **3.0–4.0** | Advanced | Optimization and agentic activation (S6) |

---

## MCEM Integration

| MCEM Stage | Assessment Phase | Activities |
|------------|-----------------|------------|
| **Stage 1: Qualify** | Pre-Assessment | Account identification, stakeholder mapping |
| **Stage 2: Inspire** | Sessions S1–S4 | Discovery, evidence collection, scoring |
| **Stage 3: Design** | Sessions S5–S6 | Analysis, roadmap, solution design |
| **Stage 4: Empower** | Post-Assessment | Implementation support, expansion |

---

## Key Metrics & ROI

| Metric | Target |
|--------|--------|
| **Assessments per GBB/year** | 10–15 |
| **Average pipeline per assessment** | $200K |
| **Annual pipeline target (10 assessments)** | $2M |
| **GBB effort per assessment** | ~32 hours (4 days) |
| **ROI** | 50:1 |
| **Time-to-pipeline** | 4–6 weeks post-assessment |
