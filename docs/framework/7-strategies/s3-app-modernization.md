# Strategy S3 — App Modernization (Three Horizons)

> **Navigation:** [← S2: Foundry + SRE](./s2-foundry-sre.md) | [S4: AI Apps →](./s4-ai-apps.md)
>
> **Color:** 🟡 Yellow (`#FFB900`) | **Primary Pillars:** P3

---

## Table of Contents

- [5.3.1 Trigger Conditions](#531-trigger-conditions)
- [5.3.2 Three Horizons Journey](#532-three-horizons-journey)
- [5.3.3 Capabilities Impacted](#533-capabilities-impacted)
- [5.3.4 Azure Service Rings × Three Horizons](#534-azure-service-rings--three-horizons-alignment)
- [5.3.5 Competitive Framing](#535-competitive-framing-three-horizons-vs-aws-vs-gcp)
- [5.3.6 H3 Foundry Ecosystem Play](#536-h3-foundry-ecosystem-play)
- [5.3.7 ModernizeApps Score × Ring Readiness](#537-modernizeapps-score--ring-readiness-mapping)

---

## 5.3.1 Trigger Conditions

```mermaid
flowchart LR
    T1["✅ All accounts qualify\n(universal baseline H1)"]
    T2["⭐ Priority:\nModernizeApps Score > 70"]
    T3["🚀 Accelerate:\nAKS/ARO ACR > 0"]

    T1 & T2 & T3 --> S3["🟡 Trigger S3:\nApp Modernization"]

    style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
    style T1 fill:#fff3cd,stroke:#FFB900,color:#000
    style T2 fill:#fff3cd,stroke:#FFB900,color:#000
    style T3 fill:#fff3cd,stroke:#FFB900,color:#000
```

- All accounts qualify (universal strategy)
- Priority: Accounts with `ModernizeApps_Potential_Score > 70`
- Accelerate: Accounts with existing AKS/ARO ACR > 0

---

## 5.3.2 Three Horizons Journey

```mermaid
flowchart LR
  H1["H1: Foundation\n🛠️ Modernize\nGitHub + CI/CD + Security\nGHEC, GHAS, Actions"]
  H2["H2: Enhancement\n🏭 Platform Engineering\nAKS/ARO, RHDH,\nGolden Paths, IDP"]
  H3["H3: Innovation\n🤖 Agentic DevOps\nFoundry Agents, SRE Agent,\nAI Apps, Multi-agent"]

  H1 ==>|"Platform\nreadiness"| H2
  H2 ==>|"AI/Agent\nenabl ement"| H3

  style H1 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
  style H2 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
  style H3 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
```

```mermaid
gantt
    title Three Horizons Timeline
    dateFormat  YYYY-MM
    axisFormat  %b %Y

    section H1 Foundation
    GitHub GHEC + GHAS Setup         :h1a, 2026-01, 3M
    Actions CI/CD Baseline           :h1b, after h1a, 2M
    Defender Security Posture        :h1c, after h1a, 3M

    section H2 Enhancement
    AKS / ARO Cluster Setup          :h2a, after h1b, 4M
    RHDH + Golden Paths IDP          :h2b, after h2a, 3M
    Managed DBs + API Layer          :h2c, after h2a, 4M

    section H3 Innovation
    Foundry Agent Service Activation :h3a, after h2b, 3M
    Azure SRE Agent Deployment       :h3b, after h3a, 2M
    Multi-Agent AI Apps              :h3c, after h3b, 4M
```

| Horizon | Focus | Key Products |
|---------|-------|--------------|
| **H1: Foundation** | Modernize GitHub + CI/CD + Security | GHEC, GHAS, Actions, Defender |
| **H2: Enhancement** | Platform Engineering with IDP | AKS/ARO, RHDH, Golden Paths, Managed DBs |
| **H3: Innovation** | Agentic DevOps, AI Apps, Multi-agent | Foundry Agent Service, SRE Agent, AI Apps |

---

## 5.3.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.2 (Dev Env), 1.7 (Onboarding) | L1/L2 → L3 |
| P2 | 2.1 (CI/CD), 2.7 (IaC) | L1/L2 → L3 |
| P3 | 3.1 (Cloud Arch), 3.2 (IDP), 3.8 (API Mgmt) | L0/L1 → L2/L3 |

---

## 5.3.4 Azure Service Rings × Three Horizons Alignment

Aligning rings to horizons gives practitioners a clear answer to "what SLA commitment can we make at each stage?" and surfaces ring-upgrade gates before customers are surprised by preview limitations in production.

```mermaid
flowchart TB
    H1Box["H1: Foundation\nRing 0–1 (GA only)"]
    H2Box["H2: Enhancement\nRing 1–2 (Limited GA OK)"]
    H3Box["H3: Innovation\nRing 0–1 required\n(confirm SRE Agent regional GA)"]

    H1Box -->|"Platform readiness\nno ring constraints"| H2Box
    H2Box -->|"Validate Ring 2 components\nuse feature flags"| H3Box

    subgraph Ring0H1["Ring 0 Services (H1)"]
        AKSNodes["AKS Node Pools\nVNet, Storage"]
    end
    subgraph Ring1H1["Ring 1 Services (H1)"]
        GHEC1["GHEC, GHAS, Actions\nDefender CSPM"]
    end
    subgraph Ring1H2["Ring 1 Services (H2)"]
        AKS2["AKS (stable channels)\nAzure Container Apps\nManaged PostgreSQL/MySQL"]
    end
    subgraph Ring2H2["Ring 2 Services (H2)"]
        RHDH["RHDH Golden Paths\nARO Operator features\n⚠️ Validate per region"]
    end
    subgraph Ring01H3["Ring 0–1 Services (H3)"]
        Foundry3["Foundry Agent Service\nSRE Agent (Limited GA)\nCosmos DB, App Insights"]
    end

    H1Box --- Ring0H1 & Ring1H1
    H2Box --- Ring1H2 & Ring2H2
    H3Box --- Ring01H3

    style H1Box fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
    style H2Box fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
    style H3Box fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
    style Ring0H1 fill:#d4edda,stroke:#107C10,color:#000
    style Ring1H1 fill:#cce5ff,stroke:#0078D4,color:#000
    style Ring1H2 fill:#cce5ff,stroke:#0078D4,color:#000
    style Ring2H2 fill:#ffe5cc,stroke:#FF8C00,color:#000
    style Ring01H3 fill:#d4edda,stroke:#107C10,color:#000
```

| Horizon | Ring Tier | Representative Services | SLA Guarantee |
|---------|-----------|------------------------|---------------|
| **H1: Foundation** | Ring 0–1 (GA) | GHEC, GHAS, GitHub Actions, Defender, AKS stable | 99.95%+ SLAs for all services |
| **H2: Enhancement** | Ring 1–2 (Limited GA OK) | AKS + RHDH, ARO, Container Apps, Managed DBs | GA core; validate preview features before prod commit |
| **H3: Innovation** | Ring 0–1 (GA required) | Foundry Agent Service, SRE Agent (Limited GA), Cosmos DB, App Insights | SRE Agent = Limited GA; confirm regional availability |

> **Constrained Deployment Guidance per Horizon**
>
> - **H1:** No ring constraints — all services are Ring 0 GA. Deploy to production with standard change review.
> - **H2:** Validate RHDH and Golden Paths readiness; some ARO 4.x features may be Ring 2 in specific regions.
> - **H3:** Require written Microsoft confirmation of SRE Agent regional GA, establish fallback runbooks, gate on a Ring Readiness Review.

---

## 5.3.5 Competitive Framing: Three Horizons vs AWS vs GCP

| Dimension | Microsoft (Three Horizons + Foundry) | AWS (Well-Architected Modernization) | GCP (App Modernization Framework) |
|-----------|--------------------------------------|--------------------------------------|-----------------------------------|
| **Entry Trigger** | ModernizeApps Potential Score + AKS/ARO ACR | App Assessment + Migration Evaluator | Cloud Maturity Model score |
| **Platform Story** | Single GitHub → AKS/RHDH → Foundry; one commercial agreement | Separate: CodeCommit → EKS → Bedrock AgentCore (5+ procurement lines) | Cloud Build → GKE → Vertex AI (4+ procurement lines) |
| **AI Pathway** | H3 = Foundry Agent Service on existing AKS; zero new infrastructure vendors | Bedrock AgentCore requires separate VPC wiring, IAM, access policies | Vertex AI requires separate agent project + VPC-SC + Workload Identity |
| **SLA Tier** | H1–H2 fully Ring 0 GA; H3 Ring 0–1 (SRE Agent Limited GA) | All services GA but region parity gaps for Bedrock in EU/LATAM | Vertex AI limited regions; no LATAM GA as of 2025 |
| **Integration Surface** | Native: GitHub Actions → AKS → Foundry; shared Entra ID | Requires IAM Role Federation + OIDC bridging | Requires Workload Identity + Cloud Endpoints + Apigee |

---

## 5.3.6 H3 Foundry Ecosystem Play

At H3, the Microsoft stack delivers a **fully Ring 0–1 AI platform on a single vendor surface**: AKS + Foundry Agent Service + Cosmos DB + Application Insights.

| Platform | Core AI Stack | Number of Distinct Service Contracts | Identity Plane |
|----------|---------------|--------------------------------------|----------------|
| **Microsoft H3** | AKS + Foundry Agent Service + Cosmos DB + App Insights | 1 (Microsoft Azure EA) | Entra ID — single plane for GitHub, AKS, Foundry, Cosmos |
| **AWS Equivalent** | EKS + Bedrock AgentCore + DynamoDB + CloudWatch + Step Functions | 5+ (separate service terms) | IAM — requires OIDC bridges |
| **GCP Equivalent** | GKE + Vertex AI Agent Builder + Firestore + Cloud Trace + Cloud Workflows | 4+ (separate service terms) | Workload Identity — project-level federation per workload |

**Practitioner talking points:**
1. **Reduced integration risk** — Entra ID governs GitHub Actions, AKS service accounts, Foundry access, and Cosmos DB RBAC without a separate federation layer.
2. **Unified observability** — Application Insights receives telemetry from GitHub Actions, AKS pod metrics, and Foundry agent traces in a single workspace.
3. **SRE Agent leverage** — Can act on App Insights alerts and invoke AKS node pool scaling — all within the same ring-validated environment.
4. **Cosmos DB as AI memory** — Native vector search (DiskANN) + session-store without an additional managed vector database.

---

## 5.3.7 ModernizeApps Score × Ring Readiness Mapping

```mermaid
flowchart TD
    Score{"ModernizeApps\nPotential Score"}
    Score -->|"< 40"| H1only["🛠️ H1 Foundation Only\nRing 0 GA services only\nEstablish GHEC + GHAS + Actions"]
    Score -->|"40 – 70"| H1H2["🏭 H1 → H2 Progression\nRing 0–1; preview behind feature flags\nAKS operational; RHDH pilot approved"]
    Score -->|"70 – 85"| H2H3["🤖 H2 → H3 Progression\nRing 1 OK for AI services + fallback plan\nFoundry regional GA confirmed"]
    Score -->|"> 85"| H3full["🚀 H3 — Full Ring 0–1 Foundry\nAKS + Foundry + Cosmos + App Insights deployed\nRing Readiness Review passed"]

    style H1only fill:#f8d7da,stroke:#D13438,color:#000
    style H1H2 fill:#fff3cd,stroke:#FFB900,color:#000
    style H2H3 fill:#d4edda,stroke:#107C10,color:#000
    style H3full fill:#cce5ff,stroke:#0078D4,color:#000
```

| ModernizeApps Potential Score | Recommended Horizon | Ring Requirement | Key Readiness Gate |
|-------------------------------|---------------------|------------------|--------------------|
| **< 40** | H1 — Foundation only | Ring 0 GA only | Establish GHEC + GHAS + Actions; no container workloads yet |
| **40 – 70** | H1 → H2 progression | Ring 0–1; preview gated | AKS operational; RHDH pilot approved; validate ARO Ring 2 |
| **70 – 85** | H2 → H3 progression | Ring 1 acceptable with fallback | Foundry Agent Service regional GA confirmed; SRE Agent Ring 1 acceptance signed off |
| **> 85** | H3 — Full Ring 0–1 | Ring 0–1 for all prod workloads | Full AKS + Foundry + Cosmos + App Insights; Ring Readiness Review passed |

> **Score source:** The ModernizeApps Potential Score is derived from the Azure account team's assessment tool. If unavailable, estimate using the P3 form §3.1 Cloud Architecture maturity response combined with the P2 form §2.5 App Modernization Readiness score.

---

> **Navigation:** [← S2: Foundry + SRE](./s2-foundry-sre.md) | [S4: AI Apps →](./s4-ai-apps.md)
