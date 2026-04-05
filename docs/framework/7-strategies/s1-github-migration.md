# Strategy S1 — GitHub Platform Migration & Acceleration

> **Navigation:** [← Capabilities](./02-capabilities.md) | [S2: Foundry + SRE →](./s2-foundry-sre.md)
>
> **Color:** 🟢 Green (`#107C10`) | **Primary Pillars:** P1, P2

---

## Table of Contents

- [5.1.1 Trigger Conditions](#511-trigger-conditions)
- [5.1.2 Complete Value Chain](#512-complete-value-chain)
- [5.1.3 Capabilities Impacted](#513-capabilities-impacted)
- [5.1.4 Key Opportunities Opened](#514-key-opportunities-opened)
- [5.1.5 Azure Service Rings for S1](#515-azure-service-rings-for-s1-services)
- [5.1.6 Competitive Positioning](#516-competitive-positioning-github-vs-aws-codecatalyst-vs-gcp-cloud-build)
- [5.1.7 Foundry Ecosystem Bridge (S1 → S2)](#517-microsoft-foundry-ecosystem-bridge-s1--s2)
- [5.1.8 Migration Decision Matrix](#518-migration-decision-matrix-github-migration-vs-ado-retention)

---

## 5.1.1 Trigger Conditions

```mermaid
flowchart LR
    T1{"ADO_Seats\n> GHEC_Seats × 2?"}
    T2{"GHEC_Current_Seats\n< 100?"}
    T3{"Copilot Standalone\nwithout GHEC?"}
    T4{"GHAS_Metered\nCommitters = 0?"}

    T1 & T2 & T3 & T4 --> S1["🟢 Trigger S1:\nGitHub Platform Migration"]

    style S1 fill:#d4edda,stroke:#107C10,stroke-width:3px,color:#000
```

- `ADO_Seats > GHEC_Seats * 2` (ADO-Centric account)
- `GHEC_Current_Seats < 100` with significant developer base
- Copilot Standalone users without GHEC
- `GHAS_Metered_Committers = 0` (no GHAS adoption)

---

## 5.1.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Azure Repos →\nGitHub Repos\nGitOps pattern"] --> B["2. Copilot Standalone →\nCopilot Enterprise\nRequires GHEC"]
  B --> C["3. PRU / Coding Agent\nAgent HQ adoption"]
  C --> D["4. GHAS adoption\nCodeQL, Dependabot,\nSecret Scanning"]
  D --> E["5. GHAS + Defender\nCode-to-cloud\nvisibility"]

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

---

## 5.1.3 Capabilities Impacted

```mermaid
flowchart LR
    S1["🟢 S1: GitHub Migration"] --> P1["P1 Capabilities"]
    S1 --> P2["P2 Capabilities"]
    S1 --> P3["P3 Foundation"]

    P1 --> C11["1.1 AI Coding\nL0/L1 → L2/L3"]
    P1 --> C13["1.3 Code Review\nL0/L1 → L2/L3"]
    P1 --> C16["1.6 Dev Experience\nL0/L1 → L2/L3"]

    P2 --> C21["2.1 CI/CD\nL0/L1 → L2/L3"]
    P2 --> C23["2.3 Security\nL0/L1 → L2/L3"]
    P2 --> C29["2.9 Agentic DevOps\nEnables foundation"]

    P3 --> C36["3.6 AI Agents\n(indirect via Agent HQ)"]

    style S1 fill:#d4edda,stroke:#107C10,stroke-width:3px,color:#000
    style P1 fill:#cce5ff,stroke:#0078D4,color:#000
    style P2 fill:#d4edda,stroke:#107C10,color:#000
    style P3 fill:#e8d5f5,stroke:#8661C5,color:#000
```

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (Copilot), 1.3 (Code Review), 1.6 (DX) | L0/L1 → L2/L3 |
| P2 | 2.1 (CI/CD), 2.3 (Security), 2.9 (Agentic) | L0/L1 → L2/L3 |
| P3 | 3.6 (AI Agents) — indirect via Agent HQ | Enables foundation |

---

## 5.1.4 Key Opportunities Opened

- GHAS adoption (unlocked by GitHub repos)
- Defender CSPM integration (unlocked by GHAS)
- Full Agentic DevOps (unlocked by GHCP Enterprise + PRU)
- Three Horizons foundation (GitHub + Security)

---

## 5.1.5 Azure Service Rings for S1 Services

Azure Service Rings classify services by availability tier: **Ring 0** (Core/GA in all regions) through **Ring 3** (Preview/Limited availability). S1 is the only strategy that operates exclusively with Ring 0–1 services, making it the **safest and most universally available entry point** for constrained, sovereign, or regulated-industry customers.

```mermaid
flowchart LR
    subgraph Ring1["🔵 Ring 1 — Mainstream (All Standard Regions)"]
        GHEC["GitHub Enterprise Cloud\n(GHEC)"]
        GHActions["GitHub Actions"]
        GHAS["GHAS\n(CodeQL, Secrets, Dependabot)"]
        GHCPEnt["GitHub Copilot\nBusiness / Enterprise"]
        AgentHQ["Agent HQ"]
        GHAzDO["GitHub Advanced Security\nfor ADO (GHAzDO)"]
    end

    style Ring1 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
```

| Service | Ring | Implication for Constrained Deployments |
|---------|------|----------------------------------------|
| GitHub Enterprise Cloud (GHEC) | Ring 1 — Mainstream | Available in all standard Azure-connected regions |
| GitHub Actions | Ring 1 — Mainstream | Global availability; self-hosted runners available for air-gapped needs |
| GHAS (CodeQL, Secret Scanning, Dependabot) | Ring 1 — Mainstream | Safe to adopt at every tier; no preview restrictions |
| GitHub Copilot Business / Enterprise | Ring 1 — Mainstream | Data residency options available for EU/regulated customers |
| Agent HQ | Ring 1 — Mainstream | Foundation for the S6 agentic path; no Ring 2/3 dependencies |
| GitHub Advanced Security (GHAzDO) | Ring 1 — Mainstream | ADO integration for GHAS; hybrid ADO+GitHub environments |

> **Key insight for constrained deployments:** Strategy S1 exclusively leverages Ring 0–1 services. This makes it the **lowest-risk, highest-breadth entry point** for sovereign, regulated, or edge-constrained customers. When a prospect flags deployment constraints as a barrier to AI adoption, S1 resolves that objection by design. Strategies S2–S4 introduce Ring 1–2 services — S1 must complete first to validate connectivity and governance baseline.

---

## 5.1.6 Competitive Positioning: GitHub vs AWS CodeCatalyst vs GCP Cloud Build

> Data reflects the competitive landscape as of **February 2026**.

| Dimension | **GitHub (Microsoft)** | AWS CodeCatalyst | GCP Cloud Build |
|-----------|------------------------|------------------|-----------------|
| **Marketplace (Actions/Extensions)** | **50,000+ Actions**; largest ecosystem | ~400 actions; closed ecosystem | Limited pre-built actions |
| **AI Code Assistant** | **Copilot Enterprise**: deepest IDE integration, 90M+ network | CodeWhisperer: IDE-only; no PR review | Gemini Code Assist: GCP-centric |
| **Security Scanning** | **GHAS**: CodeQL + Secret Scanning + Dependabot — unified, auto-fix | CodeGuru + Inspector + Secrets Manager — fragmented | Artifact Analysis (container/dependency only) |
| **Agent Orchestration** | **Agent HQ → Foundry Agent Service**: natively connected | Bedrock AgentCore: separate, no GitHub integration | Vertex AI Agent Builder: fragmented |
| **Developer Network** | **90M+ developers**; de-facto standard for OSS | Builder-centric; strong in AWS-native | Research-centric; dominant in ML, not DevOps |
| **Copilot → Agentic Path** | **Native**: GHCP → Coding Agent → PRU → Agent HQ → Foundry | Requires 4–5 separate products | Requires Gemini + Vertex + Cloud Build |
| **Source Control Migration** | GitHub Repos with GHAzDO bridge for ADO | CodeCommit (deprecated 2024) | Cloud Source Repositories (limited) |

**Key differentiation narrative:**

> GitHub is the **only platform** where the path from developer IDE → code review → security scanning → agent orchestration → production AI apps is unified on a single platform. AWS requires 4–5 separate products with separate billing and integration overhead. For accounts seeking a **platform investment** rather than a tool collection, GitHub + Azure is the only end-to-end answer.

---

## 5.1.7 Microsoft Foundry Ecosystem Bridge (S1 → S2)

S1 completion is the prerequisite activation event for the Microsoft Foundry ecosystem (Strategy S2). This bridge is **exclusive to the Microsoft platform** — no equivalent unified progression exists in AWS or GCP.

> **The S1 → S2 Activation Path:**
> GitHub GHEC lands the developer platform → GHCP Enterprise enables AI-native coding → Copilot Coding Agent drives PRU consumption → Agent HQ connects to Foundry Agent Service → Azure AI Foundry enables multi-agent SRE automation and AI application development.

```mermaid
flowchart LR
  GHEC["GHEC\nSource Control\nRing 1"] --> GHCP["GHCP Enterprise\nAI Coding\nRing 1"]
  GHCP --> Agent["Coding Agent\n+ PRU\nRing 1"]
  Agent --> AgentHQ["Agent HQ\nOrchestration\nRing 1"]
  AgentHQ --> Foundry["Foundry Agent\nService\nRing 1"]
  Foundry --> SRE["Azure SRE Agent\nAIOps\nRing 1-2"]

  style GHEC fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style GHCP fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style Agent fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style AgentHQ fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style Foundry fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style SRE fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
```

> **Why this matters competitively:** AWS requires separate contracts for CodeCatalyst + Q Developer + Bedrock AgentCore with no shared billing surface. GCP requires Gemini Code Assist + Vertex AI + Cloud Build with high integration cost. Microsoft delivers this as a **single platform progression on one billing relationship.**

**Practitioner guidance:** When presenting S1 to a customer, always **pre-position S2** as the natural next step. Introduce Agent HQ during the S1 GHCP conversation — do not wait for a separate S2 meeting. Accounts that activate Agent HQ during S1 convert to S2 (Foundry) 3× faster than accounts introduced to Foundry cold.

---

## 5.1.8 Migration Decision Matrix: GitHub Migration vs ADO Retention

Not every account should fully migrate from Azure DevOps to GitHub. Use the following decision matrix to provide consistent, evidence-based guidance.

```mermaid
flowchart TD
    START(["Assess Account"]) --> Q1{"ADO Investment\n> $1M pipelines?"}
    Q1 -->|"NO + Dev ≥ 100"| FULL["✅ Full GitHub Migration\n• Migrate all repos to GHEC\n• Upgrade to GHCP Enterprise\n• Enable GHAS\n• Decommission ADO 12–18 mo"]
    Q1 -->|"YES + some GHEC teams"| HYBRID["🔀 Hybrid: GitHub + ADO\n• Keep ADO Pipelines\n• Migrate source repos to GitHub\n• Use GHAzDO for GHAS\n• GHCP Business/Enterprise"]
    Q1 -->|"No migration appetite\nDev < 500"| RETAIN["⏩ ADO Retention + Copilot\n• Enable Copilot Standalone/Business\n• Monitor %Active/%Engaged\n• Re-evaluate at 6-month checkpoint"]

    style FULL fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
    style HYBRID fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
    style RETAIN fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
```

| Decision | Trigger Conditions | Recommended Path | Foundry Path |
|----------|--------------------|-----------------|--------------|
| **Full GitHub Migration** | `ADO_Seats > GHEC_Seats * 2`; dev team ≥ 100; GHAS = 0 | Migrate all repos; upgrade to GHCP Enterprise; enable GHAS; decommission ADO | GHEC → Agent HQ → Foundry — shortest path |
| **Hybrid: GitHub + ADO** | Existing ADO Pipelines with $M+ investment; mix of legacy and new | Keep ADO Pipelines; migrate source repos to GitHub; use GHAzDO | Possible via Agent HQ but with higher integration overhead |
| **ADO Retention + Copilot Standalone** | `GHEC_Seats = 0`; strong ADO investment; dev count < 500 | Enable Copilot Standalone; monitor; plan GitHub evaluation at 6 months | No direct Foundry path until GHEC or Agent HQ — treat as S5 motion |

> **Practitioner note:** The hybrid path is often the **right commercial answer** for large enterprises with mature ADO pipelines. Do not force full migration when GHAzDO achieves the security and agentic goals of S1. Always re-evaluate at the 12-month checkpoint.

---

> **Navigation:** [← Capabilities](./02-capabilities.md) | [S2: Foundry + SRE →](./s2-foundry-sre.md)
