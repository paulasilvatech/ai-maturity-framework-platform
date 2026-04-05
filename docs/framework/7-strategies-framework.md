# AI Maturity Pipeline — 7 Strategies Framework

> ⚠️ **This document has been restructured into focused chapter files.**
> Please navigate to the chapter index for the best experience:
>
> **[→ docs/framework/7-strategies/README.md](./7-strategies/README.md)**
>
> Chapter files with Mermaid diagrams are available under `./7-strategies/`.
> The original content is preserved below for backward compatibility.

---

> Complete Guide with Pillars, Levels & Capabilities

---

## 1. Executive Summary

This document presents the comprehensive AI Maturity Pipeline framework that combines **7 strategic motions** with the **AI-Native Software Delivery Maturity Framework** (3 Pillars, 5 Levels, 28 Capabilities) to generate actionable opportunities for accounts.

### 1.1 Framework at a Glance

| Dimension | Components | Purpose |
|-----------|------------|---------|
| **3 Pillars** | P1: Developer Productivity, P2: DevOps Lifecycle, P3: Application Platform | Assess maturity across the software delivery lifecycle |
| **5 Levels** | L0 Traditional → L4 Agentic/Autonomous | Measure maturity progression from manual to AI-native |
| **28 Capabilities** | 8 in P1, 10 in P2, 10 in P3 | Detailed assessment criteria for each pillar |
| **7 Strategies** | S1-S7 (Migration, Foundry, Apps, AI Apps, GHCP Expansion, Agentic Activation, Security & Governance) | Actionable motions to advance maturity levels |

```mermaid
block-beta
  columns 7

  block:header:7
    columns 1
    title["AI Maturity Pipeline Framework"]
  end

  block:pillars:7
    columns 3
    P1["P1: Developer Productivity<br/>8 Capabilities"]
    P2["P2: DevOps Lifecycle<br/>10 Capabilities"]
    P3["P3: Application Platform<br/>10 Capabilities"]
  end

  block:levels:7
    columns 5
    L0["L0<br/>Traditional<br/>0% AI"]
    L1["L1<br/>AI-Assisted<br/><20% AI"]
    L2["L2<br/>AI-Enhanced<br/>50%+ AI"]
    L3["L3<br/>AI-Optimized<br/>75%+ AI"]
    L4["L4<br/>Agentic<br/>90%+ AI"]
  end

  block:strategies:7
    columns 7
    S1["S1 GitHub"]
    S2["S2 Foundry"]
    S3["S3 ModApps"]
    S4["S4 AI Apps"]
    S5["S5 GHCP"]
    S6["S6 Agentic"]
    S7["S7 Security"]
  end

  style title fill:#1B1B1B,color:#FFFFFF
  style P1 fill:#cce5ff,stroke:#0078D4,color:#000
  style P2 fill:#d4edda,stroke:#107C10,color:#000
  style P3 fill:#e8d5f5,stroke:#8661C5,color:#000
  style L0 fill:#f8d7da,stroke:#D13438,color:#000
  style L1 fill:#ffe5cc,stroke:#FF8C00,color:#000
  style L2 fill:#fff3cd,stroke:#FFB900,color:#000
  style L3 fill:#d4edda,stroke:#107C10,color:#000
  style L4 fill:#cce5ff,stroke:#0078D4,color:#000
  style S1 fill:#d4edda,stroke:#107C10,color:#000
  style S2 fill:#e8d5f5,stroke:#8661C5,color:#000
  style S3 fill:#fff3cd,stroke:#FFB900,color:#000
  style S4 fill:#cce5ff,stroke:#0078D4,color:#000
  style S5 fill:#f8d7da,stroke:#D13438,color:#000
  style S6 fill:#ffe5cc,stroke:#FF8C00,color:#000
  style S7 fill:#e0e0e0,stroke:#1B1B1B,color:#000
```

---

## 2. AI Maturity Framework - 3 Pillars Overview

The AI-Native Software Delivery Maturity Framework organizes capabilities into three pillars that cover the complete software delivery lifecycle from developer productivity through DevOps automation to application platforms.

```mermaid
flowchart LR
  P1["🧑‍💻 P1: Developer Productivity<br/>8 Capabilities<br/>AI Coding, DX, Quality"]
  P2["⚙️ P2: DevOps Lifecycle<br/>10 Capabilities<br/>CI/CD, Security, SRE"]
  P3["☁️ P3: Application Platform<br/>10 Capabilities<br/>Cloud, IDP, AI Apps"]

  P1 -->|"Code & Build"| P2
  P2 -->|"Deploy & Operate"| P3
  P3 -.->|"Feedback & Iterate"| P1

  style P1 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style P2 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style P3 fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
```

### 2.1 Pillar 1: Developer Productivity (P1)

**Focus:** AI-assisted development, code quality, developer experience, and onboarding.

| Product Category | Key Products/SKUs |
|------------------|-------------------|
| AI Coding | GitHub Copilot (Standalone → Business → Enterprise) |
| Agent Mode | Copilot Coding Agent, Agent HQ, PRU |
| Code Quality | GHAS Code Scanning, Copilot Autofix |
| Dev Environment | GitHub Codespaces, Dev Containers |
| Knowledge | GitHub Models, Copilot Chat, Knowledge Bases |

> ℹ️ **Note:** P1 is the entry point for most accounts. GHCP adoption drives maturity across all pillars.

### 2.2 Pillar 2: DevOps Lifecycle (P2)

**Focus:** CI/CD automation, security scanning, observability, incident response, and SRE practices.

| Product Category | Key Products/SKUs |
|------------------|-------------------|
| CI/CD | GitHub Actions, Azure Pipelines |
| Security | GHAS (CodeQL, Secret Scanning, Dependabot), GHAzDO |
| Security Integration | GHAS + Microsoft Defender for Cloud (CSPM) |
| Observability | Azure Monitor, Managed Prometheus, Grafana |
| SRE Automation | Azure SRE Agent, Logic Apps, Automation Runbooks |
| Agentic DevOps | Agent HQ ↔ Foundry Agents, Self-healing pipelines |

> ❗ **Important:** GHAS + Defender integration is critical for L3+ maturity. This enables code-to-cloud visibility.

### 2.3 Pillar 3: Application Platform (P3)

**Focus:** Cloud-native architecture, platform engineering, AI applications, and MLOps.

| Product Category | Key Products/SKUs |
|------------------|-------------------|
| Container Platform | AKS, Azure Red Hat OpenShift (ARO) |
| Platform Engineering | Red Hat Developer Hub (RHDH), Golden Paths, IDP |
| AI Services | Azure AI Foundry, Foundry Agent Service |
| AI Apps | AI Apps on AKS, RAG Systems, Multi-Agent Orchestration |
| MLOps | Azure ML, Model Registry, LLMOps |
| Data Governance | Microsoft Purview, Azure AI Content Safety |

---

## 3. Maturity Levels (L0 → L4)

Each pillar is assessed across 5 maturity levels, from Traditional (no AI) to Agentic/Autonomous (full AI integration with multi-agent systems).

```mermaid
flowchart LR
  L0["L0: Traditional<br/>0% AI<br/>Manual processes"]
  L1["L1: AI-Assisted<br/><20% AI<br/>Piloting tools"]
  L2["L2: AI-Enhanced<br/>50%+ AI<br/>Comprehensive automation"]
  L3["L3: AI-Optimized<br/>75%+ AI<br/>AI agents, predictive"]
  L4["L4: Agentic<br/>90%+ AI<br/>Multi-agent, self-healing"]

  L0 -->|"Pilot"| L1
  L1 -->|"Adopt"| L2
  L2 -->|"Optimize"| L3
  L3 -->|"Automate"| L4

  style L0 fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style L1 fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style L2 fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style L3 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style L4 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
```

| Level | Name | AI Adoption | Key Characteristics |
|-------|------|-------------|---------------------|
| **L0** | Traditional | 0% | Manual processes, no AI tooling, siloed teams |
| **L1** | AI-Assisted | <20% | Piloting AI tools, basic automation exists |
| **L2** | AI-Enhanced | 50%+ | Significant AI adoption, comprehensive automation |
| **L3** | AI-Optimized | 75%+ | AI agents for complex tasks, predictive capabilities |
| **L4** | Agentic/Autonomous | 90%+ | Multi-agent systems, self-healing, minimal human intervention |

### 3.1 Evidence Requirements by Level

| Level | Evidence Type | Examples |
|-------|---------------|----------|
| L0 | Absence observation | No tools, no metrics, manual-only workflows |
| L1 | Pilot documentation | License counts <20%, pilot team lists, POC reports |
| L2 | Adoption dashboards | 50%+ adoption metrics, workflow automation logs |
| L3 | AI/Agent activity logs | PRU reports, GHAS dashboards, SRE Agent telemetry |
| L4 | Autonomous operation logs | Self-healing incident records, multi-agent orchestration |

### 3.2 DORA Metrics Reference by Level

| Metric | L0 | L1 | L2 | L3 | L4 |
|--------|----|----|----|----|-----|
| Deployment Frequency | < Monthly | Monthly | Weekly | Daily | On-demand |
| Lead Time for Changes | > 6 months | 1-6 months | 1 week-1 month | < 1 day | < 1 hour |
| Change Failure Rate | > 45% | 31-45% | 16-30% | 0-15% | < 5% |
| Mean Time to Recover | > 1 week | 1 day-1 week | < 1 day | < 1 hour | < 10 min |

---

## 4. Complete Capabilities Reference (28 Total)

### 4.1 Pillar 1: Developer Productivity (8 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 1.1 | [PE] AI Coding Assistants & Copilot Adoption | 3 | 0.5 | GHCP Business/Enterprise, PRU, Agent HQ |
| 1.2 | [PE] Development Environment Standardization | 2 | 1.0 | Codespaces, Dev Containers, Dev Box |
| 1.3 | Code Review Automation & Quality | 2 | — | GHAS, Copilot Autofix, Actions |
| 1.4 | Testing & Test Generation | 2 | — | Actions, Azure Load Testing, Copilot |
| 1.5 | [PE] Knowledge Management & Documentation | 2 | 0.8 | GitHub Models, AI Search, Copilot Chat |
| 1.6 | [PE] Developer Experience & Cognitive Load | 3 | 1.0 | GHCP Enterprise, Copilot Extensions |
| 1.7 | [PE] Onboarding & Time to Productivity | 2 | 0.9 | Codespaces, Templates, Copilot |
| 1.8 | Code Quality Metrics & Technical Debt | 2 | — | GHAS, SonarQube, Copilot refactoring |

### 4.2 Pillar 2: DevOps Lifecycle (10 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 2.1 | [PE] CI/CD Pipeline Automation | 3 | 0.8 | Actions, Azure Pipelines, GitOps |
| 2.2 | Test Automation & Quality Gates | 3 | — | Actions, Test Plans, Chaos Studio |
| 2.3 | [PE] Security Scanning & Compliance | 3 | 0.6 | GHAS, GHAzDO, Defender CSPM |
| 2.4 | [PE] Release Management & Deployment | 3 | 0.7 | Actions, Deployment Slots, Feature Flags |
| 2.5 | Observability & Monitoring | 2 | — | Azure Monitor, App Insights, Prometheus |
| 2.6 | Incident Response & Management | 2 | — | Issues, Logic Apps, SRE Agent |
| 2.7 | [PE] Infrastructure as Code & Automation | 2 | 0.9 | Terraform, Bicep, GitOps workflows |
| 2.8 | DORA Metrics & Performance | 2 | — | GitHub Insights, DevOps Analytics |
| 2.9 | [PE] Agentic DevOps & SRE Automation | 2 | 1.0 | SRE Agent, Agent HQ, Foundry Agents |
| 2.10 | Deployment Frequency & Velocity | 2 | — | Actions, Feature Flags, Continuous Deployment |

### 4.3 Pillar 3: Application Platform (10 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 3.1 | Cloud Architecture & Infrastructure | 2 | — | AKS, ARO, Container Apps, Arc |
| 3.2 | [PE] Platform Engineering & IDP | 3 | 1.0 | RHDH, Backstage, Golden Paths |
| 3.3 | [PE] AI/ML Operations (MLOps) | 3 | 0.6 | Azure ML, AI Foundry, Model Registry |
| 3.4 | [PE] Model Evaluation & AI Safety | 3 | 0.5 | AI Foundry Evaluation, Content Safety |
| 3.5 | RAG Systems & Knowledge Retrieval | 2 | — | AI Search, Cosmos DB, OpenAI |
| 3.6 | [PE] AI Agents & Orchestration | 3 | 0.8 | Foundry Agent Service, Semantic Kernel |
| 3.7 | Data Management & Governance | 2 | — | Purview, Fabric, Data Catalog |
| 3.8 | [PE] API Management & Service Mesh | 2 | 0.6 | APIM, Istio, Service Mesh |
| 3.9 | Disaster Recovery & Business Continuity | 2 | — | Site Recovery, Traffic Manager |
| 3.10 | [PE] Cost Optimization & FinOps | 2 | 0.4 | Cost Management, Advisor, AI optimization |

> ℹ️ **Note:** [PE] indicates Platform Engineering relevance - these capabilities determine Three Horizons readiness.

---

## 5. The 7 Strategies

The 7 strategies are actionable motions that advance accounts through maturity levels. Each strategy targets specific pillars and capabilities, with clear value chains showing dependencies.

### 5.1 Strategy 1: GitHub Platform Migration & Acceleration

**Primary Color:** 🟢 Green (#107C10)

#### 5.1.1 Trigger Conditions

- `ADO_Seats > GHEC_Seats * 2` (ADO-Centric account)
- `GHEC_Current_Seats < 100` with significant developer base
- Copilot Standalone users without GHEC
- `GHAS_Metered_Committers = 0` (no GHAS adoption)

#### 5.1.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Azure Repos →<br/>GitHub Repos<br/>GitOps pattern"] --> B["2. Copilot Standalone →<br/>Copilot Enterprise<br/>Requires GHEC"]
  B --> C["3. PRU / Coding Agent<br/>Agent HQ adoption"]
  C --> D["4. GHAS adoption<br/>CodeQL, Dependabot,<br/>Secret Scanning"]
  D --> E["5. GHAS + Defender<br/>Code-to-cloud<br/>visibility"]

  style A fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style B fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style C fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style D fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style E fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
```

1. Azure Repos → GitHub Repos migration (GitOps pattern)
2. Copilot Standalone → Copilot Enterprise upgrade (requires GHEC)
3. PRU / Coding Agent / Agent HQ adoption
4. GHAS adoption (security scanning, Dependabot, Secret Scanning)
5. GHAS + Defender integration (code-to-cloud visibility)

#### 5.1.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (Copilot), 1.3 (Code Review), 1.6 (DX) | L0/L1 → L2/L3 |
| P2 | 2.1 (CI/CD), 2.3 (Security), 2.9 (Agentic) | L0/L1 → L2/L3 |
| P3 | 3.6 (AI Agents) - indirect via Agent HQ | Enables foundation |

> *Ring guidance: For complete Azure Service Ring classification of all S1 services, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.1.4 Key Opportunities Opened

- GHAS adoption (unlocked by GitHub repos)
- Defender CSPM integration (unlocked by GHAS)
- Full Agentic DevOps (unlocked by GHCP Enterprise + PRU)
- Three Horizons foundation (GitHub + Security)

#### 5.1.5 Azure Service Rings for S1 Services

Azure Service Rings classify services by availability tier: **Ring 0** (Core/GA in all regions) through **Ring 3** (Preview/Limited availability). S1 is the only strategy that operates exclusively with Ring 0–1 services, making it the **safest and most universally available entry point** for constrained, sovereign, or regulated-industry customers.

| Service | Ring | Implication for Constrained Deployments |
|---------|------|----------------------------------------|
| GitHub Enterprise Cloud (GHEC) | Ring 1 — Mainstream | Available in all standard Azure-connected regions; no sovereign caveats at this tier |
| GitHub Actions | Ring 1 — Mainstream | Global availability; required for CI/CD at L2+; self-hosted runners available for air-gapped needs |
| GHAS (CodeQL, Secret Scanning, Dependabot) | Ring 1 — Mainstream | Safe to adopt at every tier; no preview or limited-availability restrictions |
| GitHub Copilot Business / Enterprise | Ring 1 — Mainstream | Broad availability; data residency options available for EU/regulated customers |
| Agent HQ | Ring 1 — Mainstream | Foundation for the S6 agentic path; no Ring 2/3 dependencies at activation |
| GitHub Advanced Security (GHAzDO) | Ring 1 — Mainstream | ADO integration for GHAS; maintains Ring 1 parity for hybrid ADO+GitHub environments |

> **Key insight for constrained deployments:** Strategy S1 exclusively leverages Ring 0–1 services. This makes it the **lowest-risk, highest-breadth entry point** for sovereign, regulated, or edge-constrained customers. When a prospect flags deployment constraints as a barrier to AI adoption, S1 resolves that objection by design. Strategies S2–S4 introduce Ring 1–2 services (Foundry, AKS AI workloads) — S1 must complete first to validate the connectivity and governance baseline.

---

#### 5.1.6 Competitive Positioning: GitHub vs AWS CodeCatalyst vs GCP Cloud Build

The following table equips field practitioners with structured talking points when customers compare GitHub to AWS or GCP alternatives. Data reflects the competitive landscape as of **February 2026**.

| Dimension | **GitHub (Microsoft)** | AWS CodeCatalyst | GCP Cloud Build |
|-----------|------------------------|------------------|-----------------|
| **Marketplace (Actions/Extensions)** | **50,000+ Actions**; largest ecosystem in the industry | ~400 actions; builder-centric, closed ecosystem | Limited pre-built actions; requires custom scripting |
| **AI Code Assistant** | **Copilot Enterprise**: deepest IDE integration (VS Code, JetBrains, CLI, PR reviews, Knowledge Bases); 90M+ developer network | CodeWhisperer: IDE-only scope; no PR review; no chat context | Gemini Code Assist: GCP-centric; limited cross-IDE support; no agentic capabilities |
| **Security Scanning** | **GHAS**: CodeQL + Secret Scanning + Dependabot — unified, single-pane, auto-fix capable | CodeGuru (SAST) + Inspector (deps) + Secrets Manager — fragmented, no unified view | Artifact Analysis (container/dependency only); no SAST native to pipeline |
| **Agent Orchestration** | **Agent HQ → Foundry Agent Service**: natively connected; PRU consumption on GHEC license base | Bedrock AgentCore: separate product, separate billing, no GitHub platform integration | Vertex AI Agent Builder: fragmented from CI/CD; no platform-native agentic DevOps |
| **Developer Network / Market Position** | **Ring 1 globally**; 90M+ developers; de-facto standard for OSS and enterprise | Builder-centric; strong only in AWS-native workloads | Research-centric; dominant in ML/AI workloads, not DevOps |
| **Copilot → Agentic Path** | **Native**: GHCP → Coding Agent → PRU → Agent HQ → Foundry — one unified billing surface | Requires separate products (Q Developer, Bedrock, AgentCore) across disconnected billing | Requires Gemini Code Assist + Vertex AI + Cloud Build — no unified path; high integration cost |
| **Source Control Migration** | GitHub Repos with GHAzDO bridge for ADO accounts; full GitOps support | CodeCommit (deprecated 2024); CodeCatalyst requires migration from all other tools | Cloud Source Repositories (limited features); favors GCP-native apps only |

**Key differentiation narrative for field use:**

> GitHub is the **only platform** where the path from developer IDE → code review → security scanning → agent orchestration → production AI apps is unified on a single platform. AWS requires 4–5 separate products with separate billing and integration overhead. GCP's strength is in ML model training, not DevOps. For accounts seeking a **platform investment** rather than a tool collection, GitHub + Azure is the only end-to-end answer.

---

#### 5.1.7 Microsoft Foundry Ecosystem Bridge (S1 → S2)

S1 completion is the prerequisite activation event for the Microsoft Foundry ecosystem (Strategy S2). This bridge is the most commercially significant handoff in the AI Maturity pipeline, and it is **exclusive to the Microsoft platform** — no equivalent unified progression exists in AWS or GCP.

> **The S1 → S2 Activation Path:**
> GitHub GHEC lands the developer platform → GHCP Enterprise enables AI-native coding → Copilot Coding Agent drives PRU consumption → Agent HQ connects to Foundry Agent Service → Azure AI Foundry enables multi-agent SRE automation and AI application development.
>
> **Why this matters competitively:** AWS requires separate contracts for CodeCatalyst + Q Developer + Bedrock AgentCore with no shared billing surface. GCP requires Gemini Code Assist + Vertex AI + Cloud Build with high integration cost. Microsoft delivers this as a **single platform progression on one billing relationship.**

```mermaid
flowchart LR
  GHEC["GHEC<br/>Source Control<br/>Ring 1"] --> GHCP["GHCP Enterprise<br/>AI Coding<br/>Ring 1"]
  GHCP --> Agent["Coding Agent<br/>+ PRU<br/>Ring 1"]
  Agent --> AgentHQ["Agent HQ<br/>Orchestration<br/>Ring 1"]
  AgentHQ --> Foundry["Foundry Agent<br/>Service<br/>Ring 1"]
  Foundry --> SRE["Azure SRE Agent<br/>AIOps<br/>Ring 1-2"]

  style GHEC fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style GHCP fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style Agent fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style AgentHQ fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style Foundry fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style SRE fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
```

**Practitioner guidance:** When presenting S1 to a customer, always **pre-position S2** as the natural next step. Introduce Agent HQ during the S1 GHCP conversation — do not wait for a separate S2 meeting. Accounts that activate Agent HQ during S1 convert to S2 (Foundry) 3× faster than accounts that are introduced to Foundry cold.

---

#### 5.1.8 Migration Decision Matrix: GitHub Migration vs ADO Retention

Not every account should fully migrate from Azure DevOps to GitHub. Use the following decision matrix to provide consistent, evidence-based guidance on the recommended path for each customer profile.

| Decision | Trigger Conditions | Recommended Path | Ring Readiness | Foundry Path |
|----------|--------------------|-----------------|----------------|--------------|
| **Full GitHub Migration** | `ADO_Seats > GHEC_Seats * 2`; developer team ≥ 100; GHAS adoption = 0; new greenfield projects | Migrate all repos to GHEC; upgrade to GHCP Enterprise; enable GHAS; decommission ADO over 12–18 months | Full Ring 1 from day 1 | GHEC → Agent HQ → Foundry — shortest path |
| **Hybrid: GitHub + ADO** | Existing ADO Pipelines with $M+ investment; some teams on GHEC; GHAS via GHAzDO already enabled; mix of legacy and new workloads | Keep ADO Pipelines; migrate source repos to GitHub; use GHAzDO for GHAS integration; adopt GHCP Business/Enterprise from GitHub | Ring 1 for GitHub components; ADO Pipelines are Ring 1 | Possible via Agent HQ but with higher integration overhead; Foundry activation delayed by 6–12 months vs. full migration |
| **ADO Retention + Copilot Standalone** | `GHEC_Seats = 0`; strong ADO investment; no migration appetite; developer count < 500; short-term Copilot trial | Enable Copilot Standalone or Business on existing org; monitor %Active/%Engaged; plan GitHub evaluation at 6-month checkpoint | Ring 1 for Copilot; ADO remains as-is | No direct Foundry path until GHEC or Agent HQ is introduced — treat as S5 motion, not S1 |

> **Practitioner note:** The hybrid path is often the **right commercial answer** for large enterprises with mature ADO pipelines. Do not force full migration when GHAzDO achieves the security and agentic goals of S1. Always re-evaluate at the 12-month checkpoint — organic GitHub adoption typically accelerates migration naturally.

---

### 5.2 Strategy 2: GitHub + Azure AI Foundry + SRE Agent Integration

**Primary Color:** 🟣 Purple (#8661C5)

#### 5.2.1 Trigger Conditions

- All accounts qualify (universal strategy)
- Priority: Accounts with existing `Foundry ACR > 0`
- Accelerate: Accounts with `Active_Agent_Flag = Y`

#### 5.2.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. GitHub Platform<br/>from S1 or existing"] --> B["2. Azure AI Foundry<br/>Models & tools"]
  B --> C["3. Agent HQ ↔<br/>Foundry Agent Service<br/>integration"]
  C --> D["4. Azure SRE Agent<br/>Critical app<br/>deployment"]
  D --> E["5. AIOps &<br/>Self-healing<br/>pipelines"]

  style A fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style B fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style C fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style D fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style E fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
```

1. GitHub platform (from S1 or existing)
2. Azure AI Foundry adoption (models, tools)
3. Agent HQ ↔ Foundry Agent Service integration
4. Azure SRE Agent deployment on critical apps
5. AIOps & Self-healing pipelines

#### 5.2.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (Agent Mode), 1.5 (Knowledge) | L2 → L3/L4 |
| P2 | 2.6 (Incident Response), 2.9 (Agentic DevOps) | L1/L2 → L3/L4 |
| P3 | 3.3 (MLOps), 3.6 (AI Agents) | L1/L2 → L3/L4 |

> *Ring guidance: For complete Azure Service Ring classification of all S2 services, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.2.4 Azure SRE Agent Specifics

| Aspect | Details |
|--------|---------|
| Billing Model | Azure Agent Units (AAU) - $0.10/AAU |
| Always-On Cost | 4 AAUs/hour (~$288/month per agent) |
| Active Operations | 0.25 AAUs/second during incidents |
| Supported Platforms | AKS, App Service, Azure databases |

**SRE Agent Competitive Differentiators**

| Differentiator | Azure SRE Agent | AWS Equivalent | GCP Equivalent |
|----------------|----------------|----------------|----------------|
| **Platform Integration** | Native Azure Monitor + Application Insights + AKS; single-pane operations | CloudWatch + Systems Manager (separate configuration required) | Cloud Operations Suite (partial integration with GKE) |
| **Autonomous Remediation** | ✅ GA — automatic remediation for AKS, App Service, Azure databases without manual trigger | ⚠️ SSM Automation Runbooks require manual or event-triggered invocation; no autonomous triage | ⚠️ Cloud Operations auto-healing limited to instance replacement; no intelligent triage |
| **GitHub-Integrated Workflows** | ✅ Issues + Actions native integration; incidents auto-create GitHub Issues, can trigger Actions workflows | ❌ No GitHub-native integration; requires custom EventBridge → Lambda bridge | ❌ No GitHub-native integration; requires custom alert routing |
| **Billing Model** | AAU consumption-based ($0.10/AAU); transparent cost per incident operation | Complex: EventBridge + Lambda + Systems Manager pricing (4 separate meters) | Flat Operations Suite subscription; no incident-level granularity |
| **Identity Layer** | Microsoft Entra (same as GitHub + Foundry) — unified RBAC across the entire stack | AWS IAM (separate from GitHub; requires federation setup) | Google IAM (separate from GitHub; requires Workload Identity Federation) |

---

#### 5.2.5 Azure Service Rings for S2 Services

S2 introduces the first **Ring 2 service** in the AI Maturity path (Azure AI Content Safety). All core Foundry services are Ring 1; Cosmos DB is Ring 0. Practitioners must disclose the Ring 2 service to sovereign/regulated customers to avoid mid-cycle procurement blocks.

| Service | Ring | Implication for Constrained Deployments |
|---------|------|------------------------------------------|
| Azure AI Foundry (Foundry Agent Service) | Ring 1 — Mainstream | Available in all mainstream Azure regions; suitable for sovereign scenarios at Ring 1 parity |
| Azure Cosmos DB (agent state persistence) | Ring 0 — Foundational | Always available; customer-managed keys supported; Ring 0 baseline — safest state store choice for any deployment tier |
| Application Insights (agent tracing) | Ring 1 — Mainstream | Production-grade distributed tracing everywhere; no region caveats |
| Azure Monitor (operational telemetry) | Ring 1 — Mainstream | Standard observability stack; present in all Azure regions including sovereign |
| Azure SRE Agent | Ring 1 — Mainstream | Broadly available for AKS, App Service, Azure databases; no preview caveats |
| Azure AI Content Safety (XPIA protection) | Ring 2 — Specialized | ⚠️ **Not available in all regions.** Plan as a phased addition for constrained or sovereign deployments. Core S2 (Foundry + Cosmos DB + App Insights) functions without it — add as P2 milestone. |
| Microsoft Entra (identity for agents) | Ring 0 — Foundational | Universal identity fabric; no availability caveats; recommended over AWS IAM federation for multi-product stacks |

> **Constrained deployment guidance:** The S2 core path — Foundry Agent Service + Cosmos DB state persistence + Application Insights tracing + SRE Agent — is **fully Ring 0–1**, making it viable for sovereign, edge, and regulated-industry deployments. Azure AI Content Safety (Ring 2 / XPIA protection) should be scoped as a **phased addition (Phase 2 milestone)** and not allowed to block the core S2 activation.

---

#### 5.2.6 Competitive Comparison: Microsoft Foundry vs AWS Bedrock AgentCore vs Google Vertex AI Agents

As of **February 2026**: Microsoft Foundry serves **80,000+ enterprises** including 80% of Fortune 500 (AT&T, Audi, Commerzbank, KPMG, Accenture, Fujitsu). GCP gained 2pp market share in 2025 via Gemini, making structured differentiation critical.

| Capability | **Microsoft Foundry (Azure)** | AWS Bedrock AgentCore | Google Vertex AI Agents |
|------------|-------------------------------|-----------------------|-------------------------|
| **Model Catalog** | **11,000+ models** — GPT-4o, o1, Phi-4, Llama, DeepSeek, xAI Grok, Mistral, and more | ~40 models — Claude, Llama, Titan, Command | Gemini family + limited 3rd-party models |
| **Exclusive Foundation Models** | ✅ GPT-4o and o1 series (Azure-hosted exclusive; not available on AWS or GCP) | ❌ No OpenAI model access | ❌ Gemini-only; no OpenAI models |
| **MCP Tool Support** | ✅ Native, full support across agents | ✅ MCP-compatible gateway (Strands Agents) | ⚠️ Partial support / preview status |
| **XPIA Attack Protection** | ✅ Azure AI Content Safety — built-in Cross-Prompt Injection Attack defense (Ring 2) | ❌ No equivalent available | ❌ No equivalent available |
| **Identity & RBAC** | ✅ Microsoft Entra — unified RBAC shared with GitHub, Azure, M365 | ✅ AWS IAM — functional but fragmented across GitHub and Bedrock | ✅ Google IAM — requires Workload Identity Federation with GitHub |
| **Agent State Persistence** | ✅ Cosmos DB Ring 0 — customer-managed, multi-region, BCDR-ready | ⚠️ DynamoDB — managed-only; limited customer key control | ⚠️ Datastore / Spanner — limited BCDR configuration for agents |
| **Multi-Agent Orchestration** | ✅ GA — connected agents, supervisor/worker pattern, YAML-defined workflows | ✅ GA — Bedrock multi-agent collaboration | ⚠️ Preview / GA for basic agents only; full multi-agent orchestration in preview |
| **Production Tracing** | ✅ Application Insights Ring 1 — native OpenTelemetry + Azure Monitor | ✅ CloudWatch + OpenTelemetry (separate configuration) | ✅ Cloud Trace (separate from agent platform) |
| **VNet / Network Isolation** | ✅ Full VNet integration + Private Link for all Foundry endpoints | ✅ VPC endpoints for Bedrock | ✅ VPC-SC (Service Controls) |
| **SDK Languages** | Python, C#, JS/TS, Java; AutoGen + Semantic Kernel orchestration | Python (Strands Agents, open-source) | Python + Vertex SDK |
| **Platform GA Status** | ✅ Foundry Agent Service GA (multiple regions) | ✅ Bedrock AgentCore GA | ⚠️ Basic agents GA; advanced orchestration and multi-agent in preview |
| **Unified Billing Surface** | ✅ Single Azure subscription covers GHCP + Foundry + SRE Agent + Cosmos DB | ❌ Separate billing: Q Developer + Bedrock + AgentCore + DynamoDB | ❌ Separate billing: Gemini Code Assist + Vertex AI + Cloud Build + Spanner |

> **Key competitive message:** Microsoft is the **only vendor** where a customer can access GPT-4o/o1 (exclusive), get built-in XPIA protection, persist agent state on Ring 0 infrastructure (Cosmos DB), and pay on a single billing surface that also covers AI-assisted coding (Copilot) and production autonomous operations (SRE Agent). Neither AWS nor GCP can replicate this stack from a single vendor.

---

#### 5.2.7 Microsoft Foundry Unified Stack Narrative (The AI Factory)

The most powerful competitive differentiator of the Microsoft AI platform is the **coherence of its end-to-end AI delivery stack** — from developer IDE to autonomous production operations, unified by a single identity layer, single observability plane, and single billing surface.

> **The Microsoft AI Factory:**
> GitHub Copilot (AI-assisted coding) → Copilot Coding Agent + PRU (agentic development) → Agent HQ (dev-side orchestration) → Foundry Agent Service (production AI agents) → Azure SRE Agent (autonomous ops) — all connected through:
> - **Identity:** Microsoft Entra (shared across GitHub, Azure, M365)
> - **Observability:** Application Insights + Azure Monitor (Ring 1 everywhere)
> - **State:** Cosmos DB (Ring 0, BCDR-ready)
> - **Security:** Azure AI Content Safety + GHAS (code-to-cloud)
>
> **No equivalent exists in AWS or GCP.** AWS requires: Q Developer (coding) + CodeCatalyst (DevOps) + Bedrock (models) + AgentCore (agents) + CloudWatch (ops) — 5 separate products, 5 billing surfaces, no shared identity with GitHub. GCP requires: Gemini Code Assist + Cloud Build + Vertex AI + Agent Builder + Cloud Operations — fragmented, GCP-native only, no GitHub integration.

```mermaid
flowchart TD
  subgraph ms["✅ Microsoft — Single Coherent Stack"]
    direction LR
    M1["GitHub Copilot\nAI Coding"] --> M2["Agent HQ\nAgentic Dev"]
    M2 --> M3["Foundry Agent Service\nProduction Agents"]
    M3 --> M4["Azure SRE Agent\nAutonomous Ops"]
    M1 & M2 & M3 & M4 --- MID["Microsoft Entra\n+ App Insights\n+ Cosmos DB\n+ GHAS"]
  end

  subgraph aws["⚠️ AWS — Fragmented Products"]
    direction LR
    A1["Q Developer"] --- A2["Bedrock"]
    A2 --- A3["AgentCore"]
    A3 --- A4["CloudWatch"]
  end

  subgraph gcp["⚠️ GCP — Research-Centric"]
    direction LR
    G1["Gemini Code Assist"] --- G2["Vertex AI"]
    G2 --- G3["Agent Builder"]
    G3 --- G4["Cloud Ops"]
  end

  style ms fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style aws fill:#fff3cd,stroke:#FFB900,stroke-width:1px,color:#000
  style gcp fill:#f8d7da,stroke:#D13438,stroke-width:1px,color:#000
```

**Practitioner guidance:** When a customer is evaluating Foundry against Bedrock AgentCore or Vertex AI, ask: *"What is your plan for unified identity, tracing, and billing across your AI stack?"* AWS and GCP customers typically discover they need 4–6 separate integrations to replicate what Microsoft delivers natively. That integration cost — measured in FTE months — is the hidden TCO that makes the Microsoft platform economically superior even at higher per-service list prices.

---

### 5.3 Strategy 3: App Modernization (Three Horizons)

**Primary Color:** 🟡 Yellow (#FFB900)

#### 5.3.1 Trigger Conditions

- All accounts qualify (universal strategy)
- Priority: Accounts with `ModernizeApps_Potential_Score > 70`
- Accelerate: Accounts with existing AKS/ARO ACR > 0

#### 5.3.2 Three Horizons Journey

```mermaid
flowchart LR
  H1["H1: Foundation<br/>🛠️ Modernize<br/>GitHub + CI/CD + Security<br/>GHEC, GHAS, Actions"]
  H2["H2: Enhancement<br/>🏭 Platform Engineering<br/>AKS/ARO, RHDH,<br/>Golden Paths, IDP"]
  H3["H3: Innovation<br/>🤖 Agentic DevOps<br/>Foundry Agents, SRE Agent,<br/>AI Apps, Multi-agent"]

  H1 ==>|"Platform<br/>readiness"| H2
  H2 ==>|"AI/Agent<br/>enablement"| H3

  style H1 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
  style H2 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
  style H3 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
```

| Horizon | Focus | Key Products |
|---------|-------|--------------|
| **H1: Foundation** | Modernize GitHub + CI/CD + Security | GHEC, GHAS, Actions, Defender |
| **H2: Enhancement** | Platform Engineering with IDP | AKS/ARO, RHDH, Golden Paths, Managed DBs |
| **H3: Innovation** | Agentic DevOps, AI Apps, Multi-agent | Foundry Agent Service, SRE Agent, AI Apps |

#### 5.3.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.2 (Dev Env), 1.7 (Onboarding) | L1/L2 → L3 |
| P2 | 2.1 (CI/CD), 2.7 (IaC) | L1/L2 → L3 |
| P3 | 3.1 (Cloud Arch), 3.2 (IDP), 3.8 (API Mgmt) | L0/L1 → L2/L3 |

#### 5.3.4 Azure Service Rings × Three Horizons Alignment

Azure Service Rings define the reliability and SLA tier of each product. Aligning rings to
horizons gives practitioners a clear answer to "what SLA commitment can we make at each
stage?" and surfaces ring-upgrade gates before customers are surprised by preview service
limitations in production.

| Horizon | Ring Tier | Representative Services | SLA Guarantee |
|---------|-----------|------------------------|---------------|
| **H1: Foundation** | Ring 0–1 (GA / Limited GA) | GHEC, GHAS, GitHub Actions, Microsoft Defender for Containers, AKS (stable channels) | 99.95%+ SLAs available for all services |
| **H2: Enhancement** | Ring 1–2 (Limited GA / Preview OK) | AKS + RHDH, Red Hat OpenShift on Azure (ARO), Azure Container Apps, Managed PostgreSQL/MySQL Flex | GA core with some preview features; validate per capability before prod commit |
| **H3: Innovation** | Ring 0–1 (GA / Limited GA required) | Azure AI Foundry Agent Service, Azure SRE Agent (limited GA), Cosmos DB, Application Insights, AKS (KEDA v2+) | SRE Agent = Limited GA; all supporting infra Ring 0; buyer must confirm regional GA availability |

> **Constrained Deployment Guidance per Horizon**
>
> - **H1:** No ring constraints — all services are Ring 0 GA. Deploy to production with standard change review.
> - **H2:** Validate RHDH and Golden Paths toolchain readiness; some Operator-managed features (ARO 4.x) may be Ring 2 in specific regions. Use feature flags for preview-tier components.
> - **H3:** Azure AI Foundry Agent Service and SRE Agent are Limited GA (Ring 1). Require written Microsoft confirmation of regional availability, establish fallback runbooks, and gate promotion to production behind a Ring Readiness Review with your account team.

#### 5.3.5 Competitive Framing: Three Horizons vs AWS vs GCP

| Dimension | Microsoft (Three Horizons + Foundry) | AWS (Well-Architected Modernization) | GCP (App Modernization Framework) |
|-----------|--------------------------------------|--------------------------------------|-----------------------------------|
| **Entry Trigger** | ModernizeApps Potential Score + AKS/ARO ACR; universal baseline (H1) for all accounts | App Assessment Tool score; Migration Evaluator output | Application Modernization Assessment; Cloud Maturity Model score |
| **Platform Story** | Single GitHub → AKS/RHDH → Foundry value chain; one commercial agreement, one support contract | Separate tools: CodeCommit/GitHub → EKS → Bedrock AgentCore; 5+ procurement lines | Cloud Build → GKE → Vertex AI Agent Builder; 4+ procurement lines |
| **AI Pathway** | H3 = Foundry Agent Service + SRE Agent on existing AKS cluster; zero new infrastructure vendors | Bedrock AgentCore requires separate VPC wiring, IAM service accounts, and Bedrock access policies | Vertex AI Agent Builder requires separate agent project, VPC Service Controls, and Workload Identity Federation |
| **SLA Tier** | H1–H2 fully Ring 0 GA; H3 Ring 0–1 (SRE Agent Limited GA) | All services GA but region parity gaps for Bedrock AgentCore in EU/LATAM | Vertex AI Agent Builder GA in limited regions; no LATAM GA as of 2025 |
| **Integration Surface** | Native integration: GitHub Actions → AKS → Foundry; shared Entra ID identity plane | Requires IAM Role Federation + OIDC bridging across CodePipeline / EKS / Bedrock | Requires Workload Identity + Cloud Endpoints + Apigee for comparable integration depth |

#### 5.3.6 H3 Foundry Ecosystem Play

At H3, the Microsoft stack delivers a **fully Ring 0–1 AI platform on a single vendor
surface**: AKS (container runtime) + Azure AI Foundry Agent Service (agent orchestration)
+ Cosmos DB (conversation state + vector search) + Application Insights (observability).

**Why this matters competitively:**

| Platform | Core AI Stack | Number of Distinct Service Contracts | Identity Plane |
|----------|---------------|--------------------------------------|----------------|
| **Microsoft H3** | AKS + Foundry Agent Service + Cosmos DB + App Insights | 1 (Microsoft Azure EA) | Entra ID — single plane for GitHub, AKS, Foundry, Cosmos |
| **AWS Equivalent** | EKS + Bedrock AgentCore + DynamoDB + CloudWatch + Step Functions | 5+ (separate service terms) | IAM — requires OIDC bridges between GitHub Actions, EKS, Bedrock |
| **GCP Equivalent** | GKE + Vertex AI Agent Builder + Firestore + Cloud Trace + Cloud Workflows | 4+ (separate service terms) | Workload Identity — requires project-level federation per workload |

**Practitioner talking points:**
1. **Reduced integration risk** — Entra ID governs GitHub Actions, AKS service accounts,
   Foundry access, and Cosmos DB RBAC without a separate federation layer.
2. **Unified observability** — Application Insights receives telemetry from GitHub Actions
   pipeline runs, AKS pod metrics, and Foundry agent traces in a single workspace.
3. **SRE Agent leverage** — The Azure SRE Agent can act on Application Insights alerts
   and invoke AKS node pool scaling — all within the same ring-validated environment.
4. **Cosmos DB as AI memory** — Native vector search (DiskANN) and session-store
   capabilities make Cosmos DB the conversation memory layer without an additional
   managed vector database service.

#### 5.3.7 ModernizeApps Score × Ring Readiness Mapping

Use this table to assign customers to the correct horizon entry point and communicate the
minimum Ring requirements they must satisfy before advancing.

| ModernizeApps Potential Score | Recommended Horizon Entry | Ring Requirement | Key Readiness Gate |
|-------------------------------|--------------------------|------------------|--------------------|
| **< 40** | H1 — Foundation only | Ring 0 GA services only | Establish GitHub GHEC + GHAS + Actions baseline; no container workloads yet |
| **40 – 70** | H1 → H2 progression | Ring 0–1; preview features gated behind feature flags | AKS cluster operational; RHDH pilot approved; validate ARO Ring 2 components |
| **70 – 85** | H2 → H3 progression | Ring 1 acceptable for AI services with fallback plan | Foundry Agent Service regional GA confirmed; SRE Agent Ring 1 acceptance signed off |
| **> 85** | H3 — Full Ring 0–1 Foundry | Ring 0–1 for all production workloads | Full AKS + Foundry + Cosmos DB + App Insights deployed; Ring Readiness Review passed |

> **Score source:** The ModernizeApps Potential Score is derived from the Azure account
> team's assessment tool. If unavailable, estimate using the P3 form §3.1 Cloud
> Architecture maturity response combined with the P2 form §2.5 App Modernization
> Readiness score (added in this update).

> *Ring guidance: For complete Azure Service Ring classification of all S3 services, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

---

### 5.4 Strategy 4: AI Apps Development

**Primary Color:** 🔵 Blue (#0078D4)

#### 5.4.1 Trigger Conditions

- Accounts progressing through S2 (Foundry adoption)
- Accounts with S3 progress (AKS/ARO infrastructure)
- Accounts with `AI ACR > 0` or `Active_Agent_Flag = Y`

#### 5.4.2 AI Apps Motions

```mermaid
flowchart LR
  BUILD["BUILD<br/>🆕 New AI Apps<br/>AKS + Foundry"]
  MODERNIZE["MODERNIZE<br/>🔄 Add AI to<br/>Existing Apps"]
  INTEGRATE["INTEGRATE<br/>🔗 Connect Enterprise<br/>Systems with AI Agents"]

  BUILD --> INTEGRATE
  MODERNIZE --> INTEGRATE

  style BUILD fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style MODERNIZE fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style INTEGRATE fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
```

1. **BUILD:** New AI applications on AKS + Foundry → *exclusive GPT-4o / o1 access + 11,000+ model catalog; not available on AWS or GCP*
2. **MODERNIZE:** Add AI capabilities to existing apps → *Semantic Kernel integrates natively with existing .NET / Java / Python apps; AWS Strands Agents and GCP Vertex AI SDK require significant refactoring*
3. **INTEGRATE:** Connect enterprise systems with AI agents → *MCP tool support in Foundry Agent Service enables native SharePoint, M365, and Teams integration — no equivalent in AWS or GCP*

#### 5.4.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P3 | 3.3 (MLOps), 3.4 (AI Safety), 3.5 (RAG) | L1/L2 → L3/L4 |
| P3 | 3.6 (AI Agents), 3.7 (Data Governance) | L1/L2 → L3/L4 |
| P2 | 2.9 (Agentic DevOps) - indirect | Enables L4 |

> *Ring guidance: For S4-specific ring classification, see §5.4.6. For the complete framework-wide ring reference, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.4.4 Key Technologies

| Category | Products |
|----------|----------|
| Development | Azure AI Foundry, GitHub Models, Copilot Extensions |
| Orchestration | Semantic Kernel, AutoGen, Foundry Agent Service |
| Data | Azure AI Search, Cosmos DB, Vector Databases |
| Safety | Azure AI Content Safety, Purview |
| Deployment | AI Apps on AKS, Container Apps, Functions |

#### 5.4.5 AI Apps Competitive Differentiator Table

| Dimension | Azure (S4 Stack) | AWS (Bedrock Stack) | GCP (Vertex AI Stack) |
|-----------|-----------------|--------------------|-----------------------|
| **Exclusive Foundation Models** | ✅ GPT-4o, o1 (Azure-only hosted) | ❌ Third-party models only | Gemini (Google-only) |
| **Model Catalog Breadth** | 11,000+ models in Foundry catalog | ~40 curated models | Gemini + ~20 third-party |
| **RAG Infrastructure** | Azure AI Search (Ring 1) + Cosmos DB (Ring 0) | OpenSearch + Kendra (separate products, separate billing) | Vertex AI Search (Gemini-centric, limited RAG flexibility) |
| **AI Safety / Guardrails** | Azure AI Content Safety + XPIA protection (built-in defaults) | Bedrock Guardrails (model-level only, no XPIA) | Vertex AI Safety (limited scope) |
| **Orchestration SDK** | Semantic Kernel + AutoGen + Foundry Agent Service (Microsoft-maintained, native Foundry integration) | Strands Agents (new open-source, no native Bedrock integration) | Vertex AI SDK (limited multi-agent support) |
| **State & Memory** | Cosmos DB Ring 0 — vector + conversation state + multi-region BCDR in one service | DynamoDB + separate OpenSearch/Redis vector DB | Cloud Spanner + Vertex Vector Search (two services) |
| **Deployment Targets** | AKS, Container Apps, Functions (Ring 0–1) | EKS, Lambda, Fargate | GKE, Cloud Run |
| **Compliance** | 90+ certifications; HIPAA, FedRAMP High, GDPR, ISO 27001 | ~100 compliance offerings | ~100 compliance offerings |

#### 5.4.6 Azure Service Rings for S4 Services

Ring classification determines where each S4 service can be deployed in production. Use this
table when advising customers on regional availability and SLA commitments.

| Service | Ring | Production Guidance |
|---------|------|--------------------|
| **Azure Cosmos DB** | Ring 0 (Foundational) | Always available; no regional availability check needed; native vector search (DiskANN) + session state + multi-region BCDR in a single service |
| **Azure Functions** | Ring 0–1 (Foundational / Mainstream) | Default compute for AI triggers; Ring 0 in all core regions |
| **Azure AI Foundry (model catalog)** | Ring 1 (Mainstream) | Full 11,000+ model catalog in all mainstream regions; confirm GPT-4o / o1 PTU availability per region |
| **Azure AI Search** | Ring 1 (Mainstream) | RAG infrastructure available in all mainstream regions; semantic ranker GA |
| **Azure Container Apps** | Ring 1 (Mainstream) | Serverless AI app hosting broadly available; KEDA-based auto-scaling supported |
| **Azure AI Content Safety** | Ring 2 (Specialized) | Requires regional availability check before production commit; not available in all regions |
| **Microsoft Purview** | Ring 1–2 (varies by feature) | Data governance baseline in Ring 1; DLP and sensitivity label features in Ring 2 — validate per region |

> **Ring 0 Cosmos DB advantage:** No competitor offers a Ring 0 service that natively handles
> vector search, session state, and multi-region BCDR for AI applications. AWS requires
> separate Redis/OpenSearch + DynamoDB stacks (Ring 1–2 equivalents); GCP requires Spanner +
> Vertex Vector Search — both adding integration complexity and separate failure domains.

#### 5.4.7 Foundry AI Apps Flywheel

The Foundry AI Apps flywheel describes the compounding advantage that accrues as customers
combine Microsoft's exclusive model access with production-grade defaults.

> **The Foundry AI Apps Advantage:**
>
> - **Exclusive models:** Azure is the only cloud with hosted GPT-4o and o1 access — these
>   models are not available on AWS or GCP under any commercial arrangement.
> - **Unified orchestration:** Semantic Kernel and AutoGen are Microsoft-maintained and
>   natively integrated with Foundry Agent Service. AWS Strands Agents is a new open-source
>   project without native Bedrock integration; GCP has no equivalent unified SDK.
> - **Production-grade from day one:** XPIA protection, VNet isolation, Microsoft Entra RBAC,
>   and Application Insights tracing are included as defaults — not purchasable add-ons.
> - **State persistence on Ring 0:** Cosmos DB handles vector search, conversation history,
>   and multi-region failover in one Ring 0 service, enabling production AI apps with zero
>   additional infrastructure SKUs.
> - **AI governance built-in:** Microsoft Purview data lineage + Azure AI Content Safety
>   guardrails + Responsible AI dashboard are available from within Foundry — a single pane
>   for compliance teams before hand-off to production.

---

### 5.5 Strategy 5: GHCP Acceleration (Whitespace Expansion)

**Primary Color:** 🔴 Red (#D13438)

#### 5.5.1 Trigger Conditions

- `GHCP_Whitespace_Seats > 1,000`
- `GHCP_Penetration < 70%` (expansion opportunity)
- Accounts with GHEC but underutilized Copilot

#### 5.5.2 Value Chain

```mermaid
flowchart LR
  A["1. Analyze GHEC vs<br/>GHCP seats gap"] --> B["2. Identify<br/>whitespace<br/>potential - current"]
  B --> C["3. Plan expansion<br/>Business → Enterprise"]
  C --> D["4. Drive adoption<br/>%Active, %Engaged"]
  D --> E["5. Increase PRU<br/>Coding Agent missions"]

  style A fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style B fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style C fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style D fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style E fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
```

1. Analyze GHEC seats vs GHCP seats gap
2. Identify whitespace (potential - current)
3. Plan Copilot expansion (Business → Enterprise)
4. Drive adoption and engagement (%Active, %Engaged)
5. Increase PRU usage (Coding Agent missions)

#### 5.5.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (Copilot Adoption), 1.3 (Code Review) | L1 → L2/L3 |
| P1 | 1.6 (DX), 1.8 (Code Quality) | L1 → L2/L3 |
| P2 | 2.9 (Agentic DevOps) - via PRU growth | Enables L3 |

> *Ring guidance: For S5-specific ring classification, see §5.5.8. For the complete framework-wide ring reference, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.5.4 Synergy with S1

S5 has strong synergy with S1: ADO migration (S1) lands GHEC seats, which then become the base for GHCP expansion (S5). This is represented by the dashed Copilot Synergy line in the strategy diagram.

#### 5.5.5 Market Context (Q4 2025 Actuals)

> **Market Context (Q4 2025 actuals):** The global enterprise AI/cloud market reached
> **$419B in FY2025 (+27% YoY)**; Q4 2025 alone was **$119B — the highest quarter on
> record (+30% YoY)**. AI tools are driving an estimated **~50% of cloud infrastructure
> spending growth**. GCP gained 2pp market share in 2025 primarily via Gemini workloads,
> confirming AI coding as an active competitive battleground.
>
> GitHub Copilot is the **#1 AI coding assistant by enterprise seat count** and sits at the
> intersection of developer productivity and AI spending trends. Every unactivated GHEC seat
> represents a missed AI productivity opportunity **and** a lost Azure consumption multiplier
> via PRU. S5 whitespace capture is both a productivity play and a direct Azure ACR driver.

#### 5.5.6 GitHub Copilot Competitive Differentiator Table

| Dimension | GitHub Copilot Business/Enterprise | AWS CodeWhisperer Pro | Google Gemini Code Assist |
|-----------|-----------------------------------|----------------------|--------------------------|
| **IDE Support** | VS Code, Visual Studio, JetBrains, Neovim, Eclipse | VS Code, JetBrains, AWS Cloud9 | VS Code, JetBrains, Cloud Shell |
| **Agent Mode (PRU)** | ✅ Coding Agent, Agent HQ, full multi-file | ❌ No agent mode | ⚠️ Limited agent preview |
| **Context Window** | Full repo + GitHub context (Enterprise) | Individual file context | Project-level context |
| **Knowledge Bases** | ✅ Enterprise: custom org knowledge bases | ❌ Not available | ❌ Not available |
| **Security Scanning** | ✅ GHAS Autofix integration (native) | ✅ CodeWhisperer Security Scans (basic) | ❌ No native security integration |
| **Pricing** | Business: $19/mo; Enterprise: $39/mo | Pro: $19/mo | Standard: $19/mo/user |
| **Consumption Model** | PRU → Azure ACR (unique revenue multiplier) | No equivalent | No equivalent |
| **Enterprise SSO** | ✅ Microsoft Entra (Ring 1) | ✅ AWS SSO | ✅ Google Identity |

#### 5.5.7 PRU as Azure Consumption Multiplier

> **The PRU Revenue Flywheel:** GitHub Copilot's **Premium Request Units (PRU)** are
> architecturally unique: every agentic workflow activated in S5 generates direct Azure
> consumption (Foundry API calls, Azure AI Search, Cosmos DB, Azure Container Apps compute).
>
> - **AWS CodeWhisperer** has no equivalent consumption bridge to AWS infrastructure —
>   CodeWhisperer usage does not drive Amazon Bedrock or EKS ACR.
> - **Google Gemini Code Assist** has limited equivalent — Gemini API calls are billed
>   separately and do not auto-generate cross-product GCP workloads.
>
> This means S5 whitespace capture has a **2x revenue opportunity structure**:
> 1. **Copilot seat expansion** — Business → Enterprise upgrade revenue
> 2. **Downstream Azure consumption** — PRU agent missions → Foundry / Cosmos DB / AKS ACR
>
> Use this framing in executive conversations: S5 is not a productivity play alone — it is
> the **lowest-friction path to Azure AI consumption growth** in any GHEC account.

#### 5.5.8 Azure Service Rings for S5

| Service | Ring | Production Guidance |
|---------|------|--------------------|
| **GitHub Copilot Business** | Ring 1 (Mainstream) | Available everywhere GHEC is available; no regional restriction |
| **GitHub Copilot Enterprise** | Ring 1 (Mainstream) | Knowledge Bases require Azure AI Search (Ring 1); confirm region support |
| **PRU / Coding Agent / Agent HQ** | Ring 1 (Mainstream) | PRU consumption bridges to Ring 0–1 Azure services; Foundry API calls are Ring 1 |

---

### 5.6 Strategy 6: Agentic Activation (PRU & Coding Agent Adoption)

**Primary Color:** 🟠 Orange (#FF8C00)

#### 5.6.1 Trigger Conditions

- `GHEC_Current_Seats > 0` (billed or metered)
- `GHCP_Seats > 0` (already using Copilot)
- `PRU_Actual_Use = 0` or `PRU_Per_1000_Seats < 10` (low/no agent usage)
- `Active_Agent_Flag = N` (no agent activation)

#### 5.6.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Assess Copilot<br/>usage patterns<br/>%Active, %Engaged"] --> B["2. Enable Coding<br/>Agent for<br/>power users"]
  B --> C["3. Train teams<br/>Agent-assisted<br/>workflows"]
  C --> D["4. Activate<br/>Agent HQ<br/>Centralized mgmt"]
  D --> E["5. Scale PRU<br/>consumption<br/>across org"]
  E --> F["6. Connect to<br/>Foundry Agent<br/>Service (bridge S2)"]

  style A fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style B fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style C fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style D fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style E fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style F fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
```

1. Assess current Copilot usage patterns (%Active, %Engaged)
2. Enable Copilot Coding Agent for power users
3. Train teams on agent-assisted workflows (code generation, refactoring, testing)
4. Activate Agent HQ for centralized agent management
5. Scale PRU consumption across organization
6. Connect to Foundry Agent Service (bridge to S2)

#### 5.6.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (AI Coding - Agent Mode), 1.4 (Test Generation) | L2 → L3/L4 |
| P1 | 1.6 (DX), 1.8 (Code Quality via AI refactoring) | L2 → L3 |
| P2 | 2.9 (Agentic DevOps) - direct enablement | L1/L2 → L3 |

> *Ring guidance: For S6-specific ring classification, see §5.6.8. For the complete framework-wide ring reference, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.6.4 Key Metrics to Track

| Metric | Baseline (Pre-S6) | Target (Post-S6) | Competitive Benchmark |
|--------|-------------------|------------------|----------------------|
| PRU per 1,000 seats | < 10 | > 100 | AWS: no PRU equivalent — pure seat cost model |
| Coding Agent missions/week | 0 | > 50 per team | AWS: no missions model; GCP: limited preview |
| Agent HQ activation | No | Yes | AWS: no centralized agent management layer |
| Copilot %Engaged → Agentic | < 30% | > 60% | GCP Gemini Code Assist: ~25% enterprise adoption (est.) |
| Azure ACR from PRU | $0 | Measurable growth | Unique to Microsoft PRU model — no AWS/GCP equivalent |

#### 5.6.5 Differentiation from S5

| Aspect | S5 (GHCP Acceleration) | S6 (Agentic Activation) |
|--------|------------------------|-------------------------|
| **Focus** | Expand seats (whitespace) | Deepen usage (PRU/Agents) |
| **Trigger** | Low penetration (< 70%) | Low PRU despite Copilot seats |
| **Outcome** | More developers with Copilot | Existing users doing more with agents |
| **Revenue** | Seat-based growth | Consumption-based growth (PRU) |
| **Level Jump** | L1 → L2 | L2 → L3/L4 |

#### 5.6.6 Synergy with S2

S6 is the **critical bridge** to S2: Accounts that activate PRU and Agent HQ are primed for Foundry Agent Service integration. This creates the foundation for full Agentic DevOps with SRE Agent.

```mermaid
flowchart LR
  S5a["🔴 S5: GHCP<br/>Expand seats"] -->|"Seats base"| S6a["🟠 S6: Agentic<br/>Deepen PRU usage"]
  S6a -->|"Agent HQ<br/>Bridge"| S2a["🟣 S2: Foundry<br/>SRE Agent"]

  style S5a fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style S6a fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S2a fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
```

#### 5.6.7 Competitive Comparison: Coding Agent vs AWS and GCP

| Dimension | GitHub Copilot Coding Agent (S6) | AWS CodeWhisperer Agents | GCP Gemini Code Assist (Agent Preview) |
|-----------|----------------------------------|--------------------------|----------------------------------------|
| **Repo Context** | Full GitHub repo + Actions + Issues context | Limited project-level context | Limited project-level context |
| **Multi-file Edits** | ✅ Full multi-file editing, branch creation, PR opening | ⚠️ Limited scope | ⚠️ Preview only |
| **CI/CD Integration** | ✅ Native GitHub Actions workflows (trigger, monitor, fix) | ❌ Requires manual CodePipeline setup | ❌ Cloud Build is separate with no native agent integration |
| **PRU Consumption Model** | ✅ Direct Azure consumption bridge (Foundry API, Cosmos DB, compute) | ❌ No equivalent | ❌ No equivalent |
| **Agent HQ Central Management** | ✅ Centralized agent monitoring, policy, and governance | ❌ No equivalent | ❌ No equivalent |
| **Foundry Bridge** | ✅ Agent HQ → Foundry Agent Service (Ring 1, GA) | ❌ Bedrock AgentCore is a separate product with no Coding Agent bridge | ❌ No native bridge from Gemini Code Assist to Vertex AI Agents |
| **Security Governance** | ✅ GHAS + Microsoft Entra RBAC across agent surface | ⚠️ CodeGuru + AWS IAM (disconnected) | ⚠️ Cloud IAM only; no unified code-to-agent security plane |

#### 5.6.8 Azure Service Rings for S6

| Service | Ring | Production Guidance |
|---------|------|--------------------|
| **GitHub Copilot Coding Agent** | Ring 1 (Mainstream) | Available wherever GHCP Enterprise is licensed; no regional restriction |
| **Agent HQ** | Ring 1 (Mainstream) | Central governance layer broadly available in all mainstream regions |
| **Foundry Agent Service** | Ring 1 (Mainstream) | Production multi-agent runtime globally available; confirm regional PTU |
| **PRU (Premium Request Units)** | Ring 1 (Mainstream) | PRU consumption flows to Ring 0–1 Azure services (Foundry, Cosmos DB, AKS) |
| **Azure Cosmos DB (agent state)** | Ring 0 (Foundational) | Agent memory and conversation state always available; no regional check needed |

> **Constrained deployment note:** The complete S6 agentic stack (Coding Agent → Agent HQ
> → Foundry Agent Service → Cosmos DB state) is entirely Ring 0–1, making agentic activation
> viable even in sovereign or constrained-region environments where Ring 2 services are
> blocked.

#### 5.6.9 Agent HQ → Foundry: The Unique Multi-Agent Bridge

> **Why the Agent HQ → Foundry Agent Service bridge is unmatched:**
>
> - **AWS** offers Bedrock AgentCore (separate product, separate procurement) + Strands
>   Agents (new open-source SDK, no native Bedrock integration) — there is no unified bridge
>   from a coding agent to a production agent runtime.
> - **GCP** has no equivalent path from Gemini Code Assist to Vertex AI Agents — the two
>   products share a brand but not an integrated orchestration plane.
> - **Microsoft** uniquely connects a single, Entra-governed chain:
>   **GitHub Copilot Coding Agent (Ring 1)** → **Agent HQ (Ring 1)** →
>   **Foundry Agent Service (Ring 1)** → **Azure SRE Agent (Ring 1)**
> - All connected via Microsoft Entra RBAC for identity, Application Insights for
>   end-to-end tracing, and Cosmos DB (Ring 0) for agent state — all on Ring 0–1
>   infrastructure with a single Azure EA commercial agreement.

#### 5.6.10 S6 as the Agentic Revenue Engine

> **S6 creates the only consumption-based developer AI revenue model in the market.**
>
> - GitHub Copilot Enterprise seats **(S5)** generate **seat-based revenue**.
> - S6 PRU activation generates **Azure consumption revenue**: Foundry API calls, Cosmos DB
>   reads/writes, AKS compute, and Application Insights telemetry.
> - AWS and GCP offer seat-based AI coding tools but have no comparable
>   developer-to-cloud consumption bridge — CodeWhisperer Pro and Gemini Code Assist do
>   not auto-generate cross-product cloud ACR.
>
> **Every activated Coding Agent mission = measurable Azure ACR.** This makes S6 the
> lowest-effort, highest-leverage consumption growth motion for any account that already
> has GHCP seats.

---

### 5.7 Strategy 7: Security & Governance Integration

**Primary Color:** ⚫ Black (#1B1B1B)

#### 5.7.1 Trigger Conditions

- `Defender_Only_Flag = Y` (has Defender CSPM but no GHAS)
- `GHAS_Only_Flag = Y` (has GHAS but no Defender CSPM)
- `Foundry_ACR > 0` AND `Purview_Actual_ACR = 0` (Foundry users without data governance)
- `Foundry_ACR > 0` AND `Content_Safety_Enabled = N` (AI apps without content safety)
- `Security_Integration_Opportunity = Y` (any security gap flagged)

#### 5.7.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Code Security<br/>GHAS: CodeQL,<br/>Secret Scanning,<br/>Dependabot"] --> B["2. Cloud Security<br/>Defender for Cloud<br/>CSPM integration"]
  B --> C["3. Code-to-Cloud<br/>GHAS + Defender<br/>Full visibility"]
  C --> D["4. AI Governance<br/>Microsoft Purview<br/>Data lineage"]
  D --> E["5. AI Safety<br/>Azure AI<br/>Content Safety"]
  E --> F["6. Runtime Security<br/>Defender for<br/>Containers & APIs"]

  style A fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style B fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style C fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style D fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style E fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style F fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
```

1. **Code Security:** GHAS adoption (CodeQL, Secret Scanning, Dependabot)
2. **Cloud Security:** Defender for Cloud (CSPM) integration
3. **Code-to-Cloud:** GHAS + Defender integration for full visibility
4. **AI Governance:** Microsoft Purview for data lineage, classification, and governance
5. **AI Safety:** Azure AI Content Safety for responsible AI
6. **Runtime Security:** Defender for Containers, Defender for APIs

#### 5.7.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.3 (Code Review Security), 1.8 (Code Quality) | L1 → L3 |
| P2 | 2.3 (Security Scanning), 2.5 (Observability) | L1 → L3, L2 → L4 |
| P3 | 3.4 (AI Safety), 3.7 (Data Governance) | L1 → L3, L2 → L4 |

> *Ring guidance: For S7-specific ring classification, see §5.7.9. For the complete framework-wide ring reference, see [§11.4 Azure Service Rings Reference](#114-azure-service-rings-reference).*

#### 5.7.4 Security Products & SKUs

| Category | Products | Use Case |
|----------|----------|----------|
| **Code Security** | GHAS (CodeQL, Secret Scanning, Dependabot), GHAzDO | Shift-left security scanning |
| **Cloud Security** | Defender for Cloud (CSPM), Defender for Containers | Runtime protection, posture management |
| **Integration** | GHAS + Defender Integration | Code-to-cloud visibility |
| **Data Governance** | Microsoft Purview | Data lineage, classification, compliance |
| **AI Safety** | Azure AI Content Safety | Harmful content detection, responsible AI |
| **API Security** | Defender for APIs, APIM security | API protection and governance |

#### 5.7.5 Security Motions by Customer Profile

| Profile | Primary Motion | Products | Level Target |
|---------|----------------|----------|--------------|
| **GHAS Only** | Add Defender CSPM | GHAS + Defender CSPM | P2 → L3 |
| **Defender Only** | Add GHAS | GHAS (CodeQL, Secrets, Dependabot) | P2 → L3 |
| **Neither** | Full DevSecOps | GHAS + Defender integration | P2 → L2/L3 |
| **Foundry without Purview** | Add AI Governance | Purview, Content Safety | P3 → L3 |
| **AI Apps in Production** | Full AI Safety | Purview + Content Safety + Defender | P3 → L4 |
| **Constrained/Sovereign Deployment** | Ring 0–1 security baseline | GHAS + Defender CSPM + Defender for Containers | P2 → L2+ |
| **Standard Enterprise** | Full DevSecOps + AI Governance (Ring 0–2) | GHAS + Defender + Purview + Content Safety | P2/P3 → L3/L4 |

#### 5.7.6 Key Metrics to Track

| Metric | Baseline (Pre-S7) | Target (Post-S7) |
|--------|-------------------|------------------|
| GHAS Coverage | < 50% committers | > 80% committers |
| Defender CSPM Enabled | Partial/None | 100% subscriptions |
| GHAS+Defender Integration | No | Yes |
| Purview Enabled (for Foundry users) | No | Yes |
| Content Safety Enabled (for AI apps) | No | Yes |
| Security_Score | > 50 | < 20 (gaps closed) |

#### 5.7.7 Dependencies and Synergies

```mermaid
flowchart LR
  subgraph inbound["Dependencies INTO S7"]
    direction TB
    S1i["🟢 S1: GHAS adoption"] --> S7c
    S2i["🟣 S2: Foundry → Purview"] --> S7c
    S4i["🔵 S4: AI Governance"] --> S7c
    S6i["🟠 S6: Agent Security"] --> S7c
  end

  S7c["⚫ S7: Security &<br/>Governance"]

  subgraph outbound["S7 ENABLES"]
    direction TB
    S3o["🟡 S3: Compliant modernization"]
    S4o["🔵 S4: Production AI deploys"]
    S2o["🟣 S2: SRE Agent autonomy"]
  end

  S7c --> S3o
  S7c --> S4o
  S7c --> S2o

  style S7c fill:#e0e0e0,stroke:#1B1B1B,stroke-width:3px,color:#000
  style S1i fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S2i fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S4i fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S6i fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S3o fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style S4o fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S2o fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style inbound fill:none,stroke:#999,stroke-dasharray:5 5
  style outbound fill:none,stroke:#999,stroke-dasharray:5 5
```

| From | To S7 | Dependency |
|------|-------|------------|
| S1 | S7 | GHAS adoption from GitHub platform enables security integration |
| S2 | S7 | Foundry adoption triggers Purview + Content Safety needs |
| S4 | S7 | AI Apps require AI governance and content safety |
| S6 | S7 | Agentic workflows require security governance for autonomous operations |

| From S7 | To | Enablement |
|---------|-----|------------|
| S7 | S3 | Security posture enables compliant app modernization |
| S7 | S4 | AI governance enables production AI deployments |
| S7 | S2 | Secure foundation enables SRE Agent autonomy |

#### 5.7.8 Pricing Reference

| Product | SKU | Price | Billing |
|---------|-----|-------|---------|
| GHAS | Per committer | $49/mo | Active committers (90 days) |
| Defender for Cloud (CSPM) | Plan 2 | ~$15/server/mo | Per resource |
| Purview | Data Map | Variable | Per asset scanned |
| Content Safety | API calls | $1/1000 requests | Usage-based |

#### 5.7.9 Azure Service Rings for S7 Services

Ring classification guides which security services can be used in constrained, sovereign, or
standard enterprise environments without triggering regional availability reviews.

| Service | Ring | Production Guidance |
|---------|------|--------------------|
| **GHAS (CodeQL, Secret Scanning, Dependabot)** | Ring 1 (Mainstream) | Available in all mainstream environments; no regional check needed |
| **GitHub Advanced Security for ADO (GHAzDO)** | Ring 1 (Mainstream) | Available wherever Azure DevOps is; confirm GHEC + ADO co-existence policy |
| **Microsoft Defender for Cloud (CSPM)** | Ring 1 (Mainstream) | Standard security posture globally available |
| **Microsoft Defender for Containers** | Ring 1 (Mainstream) | Runtime container protection broadly available in all mainstream regions |
| **Microsoft Defender for APIs** | Ring 1 (Mainstream) | API protection available in mainstream regions; validate APIM integration |
| **Microsoft Purview (Data Map / Catalog)** | Ring 1–2 (varies by feature) | Core catalog Ring 1; advanced DLP and sensitivity label features Ring 2 — validate per region |
| **Azure AI Content Safety** | Ring 2 (Specialized) | Regional availability check required before production commit |
| **GHAS + Defender Integration** | Ring 1 (Mainstream) | The full code-to-cloud security story is Ring 1 end-to-end |

> **Constrained/Sovereign Deployment Guidance for S7:**
>
> - **Ring 0–1 security baseline (safe everywhere):** GHAS + Defender CSPM + GHAS+Defender
>   Integration — delivers the complete code-to-cloud security story without any Ring 2
>   services.
> - **Ring 2 additions (validate regional availability):** Azure AI Content Safety, advanced
>   Purview DLP features, sensitivity labels.
> - **Recommended sequencing for constrained environments:** Prioritize Ring 0–1 security
>   baseline first; add Ring 2 AI governance capabilities as target regions reach maturity.

#### 5.7.10 Competitive Security Differentiator Table

| Capability | Microsoft (S7) | AWS | GCP |
|------------|---------------|-----|-----|
| **Code Security (SAST/SCA)** | GHAS: CodeQL + Secret Scanning + Dependabot — unified, Ring 1 | CodeGuru Reviewer + Inspector (fragmented, separate products) | Artifact Analysis (limited scope, no secrets scanning) |
| **Cloud Security Posture** | Defender for Cloud CSPM (Ring 1) | AWS Security Hub + GuardDuty (separate billing, separate config) | Security Command Center (GCP-native workloads only) |
| **Code-to-Cloud Visibility** | ✅ GHAS + Defender deep native integration (unique) | ❌ No equivalent native bridge between code and cloud security | ❌ No equivalent native bridge |
| **AI App Governance** | ✅ Purview + Content Safety + XPIA protection (Foundry-native) | Bedrock Guardrails (model-level prompt/response filtering only) | Vertex AI Safety (response filtering only, limited scope) |
| **XPIA Attack Protection** | ✅ Built into Foundry Agent Service by default | ❌ Not available | ❌ Not available |
| **Compliance Certifications** | 90+ (HIPAA, FedRAMP High, GDPR, ISO 27001, SOC 2) | ~100 compliance offerings | ~100 compliance offerings |
| **DevSecOps Integration** | GitHub-native: GHAS → Copilot Autofix → PR security review | CodePipeline + Inspector (non-native developer flow) | Cloud Build + Security Command Center (non-native) |

#### 5.7.11 GHAS + Defender: The Code-to-Cloud Security Moat

> **Microsoft is the only cloud provider** that integrates developer-side security (GHAS:
> static analysis, secret scanning, dependency review) with cloud security posture
> management (Defender CSPM) through a **native, first-party integration** — available on
> Ring 1 infrastructure globally.
>
> - **AWS** requires combining CodeGuru + Inspector + Security Hub + GuardDuty: four
>   separate products with separate billing, separate consoles, and no unified
>   developer-to-cloud alert correlation.
> - **GCP** requires Artifact Analysis + Security Command Center + Binary Authorization:
>   three separate products with no unified code-to-cloud story for developer workflows.
> - **Microsoft** delivers a single causal chain:
>   **Code commit → GHAS scan → Copilot Autofix suggestion → Defender CSPM alert correlation → unified dashboard** — all on Ring 1, all under a single Entra ID identity plane.
>
> This integration is the reason GHAS + Defender is the **lowest-friction path to a
> DevSecOps L3/L4 maturity jump** for any account already on GHEC.

#### 5.7.12 Foundry AI Governance vs AWS Bedrock Guardrails

| Capability | Microsoft (Purview + Content Safety + Foundry) | AWS (Bedrock Guardrails) | GCP (Vertex AI Safety) |
|------------|-----------------------------------------------|--------------------------|------------------------|
| **Scope** | Full data estate: files, databases, AI prompts, and outputs | Model-level prompt/response filtering only | Response content filtering only |
| **XPIA Protection** | ✅ Built-in for all Foundry agents | ❌ Not available | ❌ Not available |
| **Data Lineage** | ✅ Purview data catalog + full lineage tracking | ❌ Not available | ❌ Not available |
| **Compliance Mapping** | ✅ Purview Compliance Manager with regulatory framework mapping | ⚠️ AWS Config (infrastructure-focused, not AI-specific) | ⚠️ Security Command Center (infrastructure-focused) |
| **Sensitivity Classification** | ✅ Purview information protection labels (Ring 1) | ❌ No equivalent for AI data | ❌ No equivalent for AI data |
| **Ring Availability** | Core Purview: Ring 1; advanced DLP: Ring 2 | Mainstream (Bedrock-native) | Mainstream (Vertex-native) |

#### 5.7.13 Security Motion by Ring Constraint

Use this table to recommend the appropriate security motion based on a customer's
deployment ring constraints (sovereign cloud, regulated region, standard enterprise).

| Deployment Profile | Primary Motion | Ring Focus | Recommended Products |
|--------------------|----------------|-----------|---------------------|
| **Constrained / Sovereign** | Ring 0–1 security baseline only | Ring 0–1 | GHAS + Defender CSPM + Defender for Containers |
| **Regulated Enterprise** | Full DevSecOps; validate Ring 2 before AI governance | Ring 0–1 core + Ring 2 optional | GHAS + Defender + Purview (Ring 1 features) + Content Safety (confirm region) |
| **Standard Enterprise** | Full DevSecOps + AI Governance | Ring 0–2 | GHAS + Defender + Purview + Content Safety + XPIA (via Foundry) |
| **Foundry Without Governance** | AI Governance layer | Ring 1 base + Ring 2 additions | Purview + Content Safety + XPIA protection (Foundry-native) |

---

## 6. Strategy-Pillar-Capability Matrix

This matrix shows which capabilities are impacted by each strategy and the expected level progression. Use this for T-shirt sizing and roadmap planning.

### 6.1 Primary Impact Matrix

| Strategy | P1 Capabilities | P2 Capabilities | P3 Capabilities |
|----------|-----------------|-----------------|-----------------|
| **S1:** GitHub Platform | 1.1, 1.3, 1.6 | 2.1, 2.3, 2.9 | Foundation only |
| **S2:** Foundry + SRE | 1.1 (Agent), 1.5 | 2.6, 2.9 | 3.3, 3.6 |
| **S3:** App Modernization | 1.2, 1.7 | 2.1, 2.7 | 3.1, 3.2, 3.8 |
| **S4:** AI Apps | — | 2.9 (indirect) | 3.3, 3.4, 3.5, 3.6, 3.7 |
| **S5:** GHCP Acceleration | 1.1, 1.3, 1.6, 1.8 | 2.9 (via PRU) | — |
| **S6:** Agentic Activation | 1.1 (Agent), 1.4, 1.6, 1.8 | 2.9 (direct) | Bridge to 3.6 || **S7:** Security & Governance | 1.3 (Code Review Security) | 2.3 (Security), 2.5 (Observability) | 3.4 (AI Safety), 3.7 (Governance) |

### 6.2 Level Progression by Strategy

| Strategy | P1 Typical | P2 Typical | P3 Typical |
|----------|------------|------------|------------|
| **S1:** GitHub Platform | L0→L2, L1→L3 | L0→L2, L1→L3 | Foundation |
| **S2:** Foundry + SRE | L2→L3, L3→L4 | L1→L3, L2→L4 | L1→L3, L2→L4 |
| **S3:** App Modernization | L1→L2 | L1→L3 | L0→L2, L1→L3 |
| **S4:** AI Apps | — | L2→L4 (indirect) | L1→L3, L2→L4 |
| **S5:** GHCP Acceleration | L1→L2, L2→L3 | L2→L3 (via PRU) | — |
| **S6:** Agentic Activation | L2→L3, L3→L4 | L1→L3, L2→L3 | Enables S2 |
| **S7:** Security & Governance | L1→L3 | L1→L3, L2→L4 | L1→L3, L2→L4 |

---

## 7. Value Chains & Dependencies

### 7.1 Strategy Flow Diagram

```mermaid
flowchart LR
  subgraph top["GitHub & AI Platform Flow"]
    direction LR
    S1["🟢 S1<br/>GitHub Platform<br/>Migration"]
    S2["🟣 S2<br/>Foundry + SRE<br/>Integration"]
    S4["🔵 S4<br/>AI Apps<br/>Development"]
  end

  subgraph bottom["Copilot & Agentic Flow"]
    direction LR
    S5["🔴 S5<br/>GHCP<br/>Acceleration"]
    S6["🟠 S6<br/>Agentic<br/>Activation"]
  end

  S7["⚫ S7<br/>Security &<br/>Governance"]
  S3["🟡 S3<br/>App<br/>Modernization"]

  S1 -->|"Platform<br/>enables"| S2
  S2 -->|"Foundry<br/>enables"| S4
  S1 -.->|"Copilot<br/>Synergy"| S5
  S5 -->|"Seats<br/>enable"| S6
  S6 -.->|"Agent HQ<br/>Bridge"| S2
  S4 -->|"AI<br/>Governance"| S7
  S6 -->|"Security<br/>Governance"| S7
  S1 -->|"GHAS"| S7
  S2 -->|"Defender +<br/>Foundry"| S7
  S7 -.->|"Platform needs<br/>from S2 + S7"| S3
  S4 -.->|"Deploy on<br/>AKS infra"| S3

  style S1 fill:#d4edda,stroke:#107C10,stroke-width:3px,color:#000
  style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:3px,color:#000
  style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
  style S4 fill:#cce5ff,stroke:#0078D4,stroke-width:3px,color:#000
  style S5 fill:#f8d7da,stroke:#D13438,stroke-width:3px,color:#000
  style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:3px,color:#000
  style S7 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:3px,color:#000
  style top fill:none,stroke:#999,stroke-dasharray:5 5
  style bottom fill:none,stroke:#999,stroke-dasharray:5 5
```

### 7.2 Key Dependencies

| From | To | Dependency Rule |
|------|-----|-----------------|
| S1 | S2 | GitHub platform enables GHAS + Defender integration |
| S1 | S5 | ADO migration lands GHEC → enables GHCP expansion |
| S1 | S7 | GHAS adoption enables code-to-cloud security integration |
| S5 | S6 | GHCP seats become base for Agentic Activation |
| S6 | S2 | PRU/Agent HQ enables Foundry Agent Service integration |
| S6 | S7 | Agentic workflows require security governance |
| S2 | S3 | Platform needs drive app modernization to AKS |
| S2 | S4 | Foundry integration enables AI Apps development |
| S2 | S7 | Foundry adoption triggers Purview + Content Safety needs |
| S4 | S3 | AI Apps deployed on AKS infrastructure from S3 |
| S4 | S7 | AI Apps require AI governance (Purview, Content Safety) |
| S7 | S3 | Security posture enables compliant app modernization |

### 7.3 Completion Requirements

Each step in a value chain has a completion % requirement before the next step can start:

| Chain Step | Completion % Required | Evidence |
|------------|----------------------|----------|
| GitHub Migration | 100% repos migrated | GitHub repo count matches ADO |
| Copilot Upgrade | 90% seats converted | GHCP Enterprise / Seat_Base |
| GHAS Adoption | 50% committers covered | GHAS seats / committers |
| Defender Integration | CSPM enabled | Defender_CSPM_Enabled = Y |
| AKS Migration | 30% apps migrated | AKS ACR growth trend |

---

## 8. T-Shirt Sizing Model

### 8.1 T-Shirt 1: AI Maturity (Agentic DevOps)

**Focus:** Depth of GitHub + Azure adoption across P1/P2/P3 with emphasis on AI and agents.

| Size | Developers | Apps | Copilot Seats | GHAS Coverage | PRU/1k seats |
|------|------------|------|---------------|---------------|--------------|
| **Small** | ≤ 200 | ≤ 50 | < 100 | < 25% | < 20 |
| **Medium** | 201-800 | 51-200 | 100-400 | 25-60% | 20-100 |
| **Large** | 801-2,000 | 201-500 | 401-1,200 | 60-85% | 100-200 |
| **XL** | > 2,000 | > 500 | > 1,200 | > 85% | > 200 |

### 8.2 T-Shirt 2: Three Horizons Platform

**Focus:** Platform engineering and app modernization across H1/H2/H3 horizons.

| Size | Apps to Migrate | Clusters | Teams | AI Apps Target | ModernizeApps Score |
|------|-----------------|----------|-------|----------------|---------------------|
| **Small (H1)** | ≤ 20 | ≤ 2 | ≤ 5 | ≤ 5 | < 40 |
| **Medium (H1→H2)** | 21-80 | 3-6 | 6-15 | 6-15 | 40-70 |
| **Large (H2→H3)** | 81-200 | 7-12 | 16-30 | 16-30 | 70-85 |
| **XL (H3)** | > 200 | > 12 | > 30 | > 30 | > 85 |

### 8.3 T-Shirt Determination Formulas

```excel
# T-Shirt 1: AI Maturity
T1_Size = IF(Total_Developers > 2000, "XL",
         IF(Total_Developers > 800, "Large",
         IF(Total_Developers > 200, "Medium", "Small")))

# T-Shirt 2: Three Horizons
T2_Size = IF(Apps_to_Migrate > 200 AND ModernizeApps_Score > 85, "XL",
         IF(Apps_to_Migrate > 80 AND ModernizeApps_Score > 70, "Large",
         IF(Apps_to_Migrate > 20 AND ModernizeApps_Score > 40, "Medium", "Small")))
```

---

## 9. Strategy Color Coding Reference

| Strategy | Color | Hex Code | Use Case |
|----------|-------|----------|----------|
| **S1:** GitHub Platform Migration | 🟢 Green | #107C10 | Land & Migrate motions |
| **S2:** Foundry + SRE Integration | 🟣 Purple | #8661C5 | AI & Agents motions |
| **S3:** App Modernization | 🟡 Yellow | #FFB900 | Modernize & Platform motions |
| **S4:** AI Apps Development | 🔵 Blue | #0078D4 | Build & Innovate motions |
| **S5:** GHCP Acceleration | 🔴 Red | #D13438 | Expand & Whitespace motions |
| **S6:** Agentic Activation | 🟠 Orange | #FF8C00 | Deepen & PRU Adoption motions |
| **S7:** Security & Governance | ⚫ Black | #1B1B1B | Secure & Govern motions |

---

## 10. Implementation Approach

### 10.1 Discovery Session Model (6 Sessions)

```mermaid
flowchart LR
  S1s["Session 1<br/>Executive<br/>Vision & Strategy"] --> S2s["Session 2<br/>Developer Productivity<br/>P1: C1.1-1.8"]
  S2s --> S3s["Session 3<br/>CI/CD & Release<br/>P2: C2.1-2.5"]
  S3s --> S4s["Session 4<br/>Operations & SRE<br/>P2: C2.6-2.10"]
  S4s --> S5s["Session 5<br/>Platform Engineering<br/>P3: C3.1-3.5"]
  S5s --> S6s["Session 6<br/>AI/ML & Agents<br/>P3: C3.6-3.10"]

  style S1s fill:#f5f5f5,stroke:#1B1B1B,stroke-width:2px,color:#000
  style S2s fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S3s fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S4s fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S5s fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S6s fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
```

| Session | Focus | Capabilities Assessed |
|---------|-------|----------------------|
| 1. Executive | Vision & Strategy | Framework alignment, sponsorship |
| 2. Developer Productivity | Pillar 1 | 1.1-1.8 (8 capabilities) |
| 3. CI/CD & Release | Pillar 2 Part 1 | 2.1-2.5 (5 capabilities) |
| 4. Operations & SRE | Pillar 2 Part 2 | 2.6-2.10 (5 capabilities) |
| 5. Platform Engineering | Pillar 3 Part 1 | 3.1-3.5 (5 capabilities) |
| 6. AI/ML & Agents | Pillar 3 Part 2 | 3.6-3.10 (5 capabilities) |

### 10.2 Recommended Execution Sequence

```mermaid
flowchart TD
  step1["1. Identify ADO-Centric accounts"] --> step2["2. Run discovery sessions<br/>Establish baseline levels"]
  step2 --> step3["3. Calculate whitespace<br/>GHCP expansion"]
  step2 --> step4["4. Assess PRU usage<br/>Agentic Activation"]
  step2 --> step5["5. Evaluate security gaps<br/>GHAS/Defender/Purview"]
  step3 --> step6["6. Assess Foundry readiness<br/>Plan S2 integration"]
  step4 --> step6
  step5 --> step6
  step6 --> step7["7. Evaluate modernization<br/>Size S3 scope"]
  step7 --> step8["8. Plan AI Apps roadmap<br/>Connect S4 to S2/S3"]
  step8 --> step9["9. Generate quarterly pipeline<br/>Update value chains monthly"]

  style step1 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style step2 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style step3 fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style step4 fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style step5 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style step6 fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style step7 fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style step8 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style step9 fill:#f5f5f5,stroke:#999,stroke-width:2px,color:#000
```

1. **Identify ADO-Centric accounts** → Prioritize S1 (GitHub Platform Migration)
2. **Run discovery sessions** → Establish baseline levels
3. **Calculate whitespace** → Identify S5 (GHCP Acceleration) opportunities
4. **Assess PRU usage** → Identify S6 (Agentic Activation) opportunities for existing Copilot users
5. **Evaluate security gaps** → Identify S7 (Security & Governance) for GHAS/Defender gaps and Foundry users without Purview
6. **Assess Foundry readiness** → Plan S2 (Foundry + SRE) integration
7. **Evaluate modernization potential** → Size S3 (App Modernization) scope
8. **Plan AI Apps roadmap** → Connect S4 to S2/S3 progress
9. **Generate quarterly pipeline** → Update value chains monthly

### 10.3 Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Level Advancement | +1 level per pillar per year | Before/after assessment |
| GHCP Penetration | > 80% | GHCP seats / GHEC seats |
| GHAS Coverage | > 70% committers | GHAS seats / committers |
| Pipeline Conversion | 30% Q/C to won | Qualified → Committed → Won |
| ACR Growth | 15% YoY | GitHub + Foundry + AKS ACR |

---

## 11. Appendix

### 11.1 Glossary

| Term | Definition |
|------|------------|
| **GHEC** | GitHub Enterprise Cloud |
| **GHAS** | GitHub Advanced Security |
| **GHAzDO** | GitHub Advanced Security for Azure DevOps |
| **GHCP** | GitHub Copilot |
| **PRU** | Premium Request Units (Copilot agent intensity) |
| **RHDH** | Red Hat Developer Hub |
| **IDP** | Internal Developer Platform |
| **ACR** | Azure Consumption Revenue |
| **AAU** | Azure Agent Units (SRE Agent billing) |
| **ADO** | Azure DevOps |
| **Ring 0** | Azure Service Ring 0 (Foundational) — core IaaS, Cosmos DB, storage; non-negotiable infrastructure |
| **Ring 1** | Azure Service Ring 1 (Mainstream) — globally high-demand; available in all standard regions (AKS, Foundry Agent Service, GHAS, Defender, GitHub Actions) |
| **Ring 2** | Azure Service Ring 2 (Specialized) — industry/scenario-specific; regional availability varies (RHDH, Azure AI Content Safety, advanced Purview DLP) |
| **Ring 3** | Azure Service Ring 3 (Limited/Legacy) — niche or sunset path; excluded from constrained environments |
| **Azure Service Rings** | Microsoft framework classifying Azure services by deployment priority and regional availability (Ring 0–3). Guides constrained, sovereign, and standard-enterprise architecture decisions. See §11.4. |

### 11.2 Source References

- **Source:** AI Maturity Framework Documentation (project_instructions_ai_maturity_agentic_devops_v3_0.md)
- **Source:** FY26 MCEM Azure Pipeline Execution Guide (FY26_MCEM_Azure_Pipeline_Execution_Guide.md)
- **Source:** AI Maturity Pipeline Insights Plan (AI_MATURITY_PIPELINE_INSIGHTS_PLAN.md)
- **Source:** [Azure SRE Agent Billing](https://learn.microsoft.com/en-us/azure/sre-agent/billing)
- **Source:** [GitHub Copilot Premium Requests](https://docs.github.com/en/billing/concepts/product-billing/github-copilot-premium-requests)

### 11.3 Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Dec 2025 | paulasilva@microsoft.com | Initial framework with 4 strategies |
| 2.0 | Dec 2025 | paulasilva@microsoft.com | Added S5 (GHCP Acceleration), complete 28 capabilities |
| 3.0 | Dec 2025 | paulasilva@microsoft.com | Added S6 (Agentic Activation), updated value chains |
| 4.0 | Dec 2025 | paulasilva@microsoft.com | Added S7 (Security & Governance), Purview + Content Safety for Foundry users |
| 4.1 | Feb 2026 | rcataldi@microsoft.com | Added 16 Mermaid visualizations: framework overview, pillar lifecycle, maturity progression, strategy value chains (S1–S7), Three Horizons journey, S5→S6→S2 synergy, S7 dependencies, strategy flow diagram, discovery sessions, execution sequence, and decision tree. Replaced all ASCII art with Mermaid diagrams. |
| 4.2 | Feb 2026 | rcataldi@microsoft.com | Added section 13: Framework Improvement Process (BPMN-like diagram). Created IMPROVEMENT-PROCESS.md. Opened 9 GitHub Issues (#1–#9) for competitive and ring-aware enhancements to S1–S7 based on Feb 2026 competitive analysis and Azure Service Rings context. |

### 11.4 Azure Service Rings Reference

Azure Service Rings define the deployment priority and regional availability of each Azure
service. Use this reference when designing deployments for constrained, sovereign, or
standard enterprise environments.

**Ring Definitions:**
- **Ring 0 (Foundational):** Non-negotiable; Azure cannot exist without these services. Available in every Azure region, including sovereign and air-gapped variants.
- **Ring 1 (Mainstream):** Globally high-demand services required by the majority of enterprise customers. Available in all standard Azure regions.
- **Ring 2 (Specialized):** Industry or scenario-specific services. Not globally required; regional availability varies — always confirm before production commitment.
- **Ring 3 (Limited/Legacy):** Niche or sunset-path services. Typically excluded from new constrained-environment designs.

#### Ring 0 – Foundational Services (Always Available)

| Service | Used In Strategies | Why Ring 0 |
|---------|-------------------|------------|
| Azure Compute (VMs, AKS node pools) | S3, S4 | IaaS primitive; Azure cannot function without it |
| Azure Storage (Blob, Files, Queue) | S3, S4 | Core unstructured storage |
| Azure Virtual Network | All | Core networking fabric |
| **Azure Cosmos DB** | S2, S4, S6 | Common dependency for vector search, conversation state, and session data |
| Azure SQL Database / Managed Instance | S3, S4 | Core relational database |

#### Ring 1 – Mainstream Services (All Standard Regions)

| Service | Used In Strategies | Notes |
|---------|-------------------|-------|
| Azure Kubernetes Service (AKS) | S3, S4 | Default container platform; stable channel GA |
| GitHub Enterprise Cloud (GHEC) | S1, S5 | Developer platform foundation |
| GitHub Actions | S1, S2, S3 | Standard CI/CD |
| GitHub Copilot Business / Enterprise | S5, S6 | AI coding assistant |
| GitHub Advanced Security (GHAS) | S1, S7 | Code security scanning (CodeQL, Secrets, Dependabot) |
| GitHub Advanced Security for ADO (GHAzDO) | S1, S7 | ADO code security |
| Agent HQ | S1, S6 | Agentic developer management |
| **Azure AI Foundry (model catalog)** | S2, S4, S6 | 11,000+ models; production multi-agent runtime GA |
| **Azure SRE Agent** | S2 | Autonomous incident response (Limited GA — confirm regional availability) |
| Azure AI Search | S4 | RAG and semantic search |
| Azure Monitor + Application Insights | S2, S4, S7 | Observability and distributed tracing |
| Azure Container Apps | S4 | Serverless container hosting |
| Azure Functions | S4 | Event-driven compute |
| Microsoft Defender for Cloud (CSPM) | S7 | Cloud security posture management |
| Microsoft Defender for Containers | S7 | Runtime container protection |
| Microsoft Defender for APIs | S7 | API security and governance |
| Azure API Management (APIM) | S3 | API gateway |
| Microsoft Purview (core Data Map / catalog) | S7 | Data governance baseline |
| PRU / Coding Agent / Agent HQ | S5, S6 | Copilot agent intensity; bridges to Ring 0–1 Azure services |

#### Ring 2 – Specialized Services (Regional Availability Varies)

| Service | Used In Strategies | Guidance |
|---------|--------------------|----------|
| Red Hat Developer Hub (RHDH) | S3 | Validate regional availability before H2 IDP commitment |
| Azure Red Hat OpenShift (ARO) | S3 | Confirm region support; some Operator features Ring 2 |
| **Azure AI Content Safety** | S4, S7 | Always check regional availability before production commit |
| Microsoft Purview (DLP, sensitivity labels) | S7 | Core catalog Ring 1; advanced DLP and labelling features Ring 2 |
| Azure Machine Learning (advanced compute) | S3, S4 | Some GPU compute types and features Ring 2 |

#### Deployment Guidance Matrix

| Deployment Type | Recommended Rings | Excluded |
|----------------|-------------------|---------|
| **Global Enterprise** | Ring 0 + Ring 1 + Ring 2 | Ring 3 |
| **Sovereign Cloud** | Ring 0 + Ring 1 (primarily) | Ring 2 (validate first); Ring 3 |
| **Constrained DC / Edge** | Ring 0 + Ring 1 only | Ring 2–3 |
| **Standard Azure Region** | Ring 0 + Ring 1 + Ring 2 | Ring 3 |

#### Strategy-Level Ring Summary

Use this table for T-shirt sizing and deployment planning: identifies the minimum rings
required to execute each strategy and which Ring 2 services are optional enhancements.

| Strategy | Minimum Rings Required | Optional Ring 2+ Additions |
|----------|----------------------|----------------------------|
| **S1:** GitHub Platform Migration | Ring 1 | — |
| **S2:** Foundry + SRE Integration | Ring 0–1 | Azure AI Content Safety (Ring 2) |
| **S3:** App Modernization H1–H2 | Ring 0–1 | RHDH, ARO (Ring 2) |
| **S3:** App Modernization H3 | Ring 0–1 | Azure AI Content Safety (Ring 2) |
| **S4:** AI Apps Development | Ring 0–1 | Content Safety, advanced Purview DLP (Ring 2) |
| **S5:** GHCP Acceleration | Ring 1 | — |
| **S6:** Agentic Activation | Ring 0–1 | — |
| **S7:** Security & Governance | Ring 1 | Purview DLP, Content Safety (Ring 2) |

> **Key insight:** The Microsoft AI strategy stack (S1→S6→S2) can be executed entirely on
> Ring 0–1 services, making it viable in constrained, sovereign, and air-gapped environments
> where AWS Bedrock AgentCore and GCP Vertex AI Agent Builder (both Ring 1–2 equivalents)
> may not be available.

---

## 12. Quick Reference Card

### 7 Strategies Summary

| # | Strategy | Trigger | Primary Pillars | Key Outcome |
|---|----------|---------|-----------------|-------------|
| **S1** | GitHub Platform Migration | ADO-Centric accounts | P1, P2 | Land GitHub + GHAS |
| **S2** | Foundry + SRE Integration | All accounts | P2, P3 | Enable AI Agents |
| **S3** | App Modernization | ModernizeApps > 70 | P3 | Three Horizons Platform |
| **S4** | AI Apps Development | S2/S3 progress | P3 | Build AI Applications |
| **S5** | GHCP Acceleration | Whitespace > 1,000 | P1 | Expand Copilot seats |
| **S6** | Agentic Activation | GHCP seats but low PRU | P1, P2 | Activate PRU & Coding Agents |
| **S7** | Security & Governance | GHAS/Defender gap OR Foundry without Purview | P2, P3 | Code-to-Cloud Security + AI Governance |

### Strategy Selection Decision Tree

```mermaid
flowchart TD
  START(["START"]) --> Q1{"ADO_Seats ><br/>GHEC_Seats × 2?"}
  Q1 -->|"YES"| S1["🟢 S1: GitHub Migration"]
  Q1 -->|"NO"| Q2{"GHCP_Whitespace<br/>> 1,000?"}
  Q2 -->|"YES"| S5["🔴 S5: GHCP Acceleration"]
  Q2 -->|"NO"| Q3{"Has GHCP seats<br/>but PRU/1k < 10?"}
  Q3 -->|"YES"| S6["🟠 S6: Agentic Activation"]
  Q3 -->|"NO"| Q4{"Security_Score > 50?<br/>GHAS/Defender gap or<br/>Foundry without Purview?"}
  Q4 -->|"YES"| S7["⚫ S7: Security & Governance"]
  Q4 -->|"NO"| Q5{"Foundry_ACR > 0 or<br/>Active_Agent_Flag = Y?"}
  Q5 -->|"YES"| S2["🟣 S2: Foundry + SRE"]
  Q5 -->|"NO"| Q6{"ModernizeApps_Score<br/>> 70?"}
  Q6 -->|"YES"| S3["🟡 S3: App Modernization"]
  Q6 -->|"NO"| Q7{"Has S2/S3<br/>Progress?"}
  Q7 -->|"YES"| S4["🔵 S4: AI Apps"]
  Q7 -->|"NO"| FALLBACK["Start with S1 or S5<br/>foundation"]

  style START fill:#1B1B1B,color:#FFF,stroke:#1B1B1B
  style Q1 fill:#FFFFFF,stroke:#333,color:#000
  style Q2 fill:#FFFFFF,stroke:#333,color:#000
  style Q3 fill:#FFFFFF,stroke:#333,color:#000
  style Q4 fill:#FFFFFF,stroke:#333,color:#000
  style Q5 fill:#FFFFFF,stroke:#333,color:#000
  style Q6 fill:#FFFFFF,stroke:#333,color:#000
  style Q7 fill:#FFFFFF,stroke:#333,color:#000
  style S1 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style S4 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S5 fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S7 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style FALLBACK fill:#f5f5f5,stroke:#999,color:#000
```


---

## 13. Framework Improvement Process

This section provides a high-level view of how improvements to this framework are proposed, reviewed, validated, and merged. The full process description is in [docs/framework/IMPROVEMENT-PROCESS.md](./IMPROVEMENT-PROCESS.md).

### 13.1 Improvement Lifecycle (BPMN-like)

```mermaid
flowchart TD
    subgraph SOURCES["📥 Improvement Sources"]
        CI["Competitive Intel<br/>(e.g., competitive analysis)"]
        EL["Customer Engagement<br/>Learnings"]
        PU["Product Updates<br/>(GA announcements)"]
        GI["Gap Issues<br/>(GitHub Issues)"]
    end

    subgraph INTAKE["📋 Stage 1–2: Intake"]
        OI["Open GitHub Issue<br/>with structured template"]
        LA["Apply Labels:<br/>strategy / competitive-intel /<br/>azure-service-rings / foundry-ecosystem"]
    end

    subgraph TRIAGE["🔍 Stage 3: Triage and Prioritize"]
        TR["Weekly Maintainer Triage"]
        PRI{"Priority Score<br/>Impact x Urgency<br/>x Competitive Risk"}
        AS["Assign to Contributor"]
        DP["Defer / Parking Lot"]
    end

    subgraph DRAFT["✍️ Stage 4: Research and Draft"]
        VL["Validate Competitive<br/>Claims"]
        BR["Create Feature Branch"]
        DR["Draft Markdown Edits<br/>+ scoring-criteria.json<br/>+ templates"]
        MV["Validate Mermaid<br/>Diagrams Render"]
    end

    subgraph REVIEW["✅ Stage 5: Review Gates"]
        PR["Open Pull Request<br/>(Closes Issue N)"]
        PC["Peer Review<br/>(1+ GBB/maintainer)"]
        FC{"All Gates Passed?<br/>- Fact-check<br/>- Mermaid OK<br/>- JSON valid<br/>- Language OK"}
        RF["Request Changes"]
    end

    subgraph LANG["🌐 Stage 6: Multi-language Sync"]
        LF{"Templates<br/>Affected?"}
        TI["Open ES + PT-BR<br/>Child Issues"]
        SK["Skip - EN only"]
    end

    subgraph MERGE["🚀 Stage 7: Merge and Document"]
        MG["Merge to main"]
        VH["Update Version History<br/>(section 11.3)"]
        CI2["Close Issue<br/>with Summary Comment"]
    end

    subgraph RETRO["🔄 Stage 8: Retrospective"]
        QR["Tag: reviewed-YYYY-QN"]
        EF["Record Customer<br/>Engagement Signal"]
    end

    CI & EL & PU & GI --> OI
    OI --> LA --> TR --> PRI
    PRI -->|"Score >= 8"| AS
    PRI -->|"Score < 8"| DP
    AS --> VL --> BR --> DR --> MV --> PR
    PR --> PC --> FC
    FC -->|"No"| RF -.->|"Fix and re-request"| DR
    FC -->|"Yes"| LF
    LF -->|"Yes"| TI --> MG
    LF -->|"No"| SK --> MG
    MG --> VH --> CI2 --> QR --> EF
    EF -.->|"New learnings trigger<br/>next cycle"| OI

    style SOURCES fill:#f5f5f5,stroke:#999,stroke-dasharray:5 5,color:#000
    style INTAKE fill:#cce5ff,stroke:#0078D4,color:#000
    style TRIAGE fill:#fff3cd,stroke:#FFB900,color:#000
    style DRAFT fill:#d4edda,stroke:#107C10,color:#000
    style REVIEW fill:#e8d5f5,stroke:#8661C5,color:#000
    style LANG fill:#ffe5cc,stroke:#FF8C00,color:#000
    style MERGE fill:#d4edda,stroke:#107C10,color:#000
    style RETRO fill:#f8d7da,stroke:#D13438,color:#000
    style RF fill:#f8d7da,stroke:#D13438,color:#000
    style DP fill:#e0e0e0,stroke:#999,color:#000
```

### 13.2 Priority Scoring Reference

| Score | Action | Sprint Target |
|-------|--------|--------------|
| >= 15 | Immediate | This sprint |
| 8–14 | Normal | Next sprint |
| < 8 | Defer | Parking lot |

> **Priority = Impact × Urgency × Competitive Risk** (each scored 1–3)

### 13.3 Open Improvement Issues (Feb 2026)

The following issues were opened based on the Feb 2026 competitive analysis and Azure Service Rings context:

| Issue | Strategy | Theme |
|-------|----------|-------|
| [#1](https://github.com/paulanunes85/ai-maturity-framework/issues/1) | S1 | GitHub vs AWS CodeCatalyst/GCP; Service Rings; Foundry ecosystem bridge |
| [#2](https://github.com/paulanunes85/ai-maturity-framework/issues/2) | S2 | Foundry vs Bedrock AgentCore/Vertex: 11K+ models, XPIA, Ring 1 availability |
| [#3](https://github.com/paulanunes85/ai-maturity-framework/issues/3) | S3 | Azure Service Rings x Three Horizons; constrained deployment guidance |
| [#4](https://github.com/paulanunes85/ai-maturity-framework/issues/4) | S4 | Exclusive OpenAI, Cosmos DB Ring 0, Foundry AI Apps flywheel vs AWS/GCP |
| [#5](https://github.com/paulanunes85/ai-maturity-framework/issues/5) | S5 | $419B Q4 2025 market context; Copilot vs CodeWhisperer/Gemini Code Assist |
| [#6](https://github.com/paulanunes85/ai-maturity-framework/issues/6) | S6 | Agent HQ to Foundry bridge; PRU as Azure consumption multiplier |
| [#7](https://github.com/paulanunes85/ai-maturity-framework/issues/7) | S7 | GHAS+Defender code-to-cloud uniqueness; Ring 0-1 security baseline |
| [#8](https://github.com/paulanunes85/ai-maturity-framework/issues/8) | Framework | Azure Service Rings Appendix (section 11.4) |
| [#9](https://github.com/paulanunes85/ai-maturity-framework/issues/9) | Framework | Full IMPROVEMENT-PROCESS.md and GitHub Issue templates |
