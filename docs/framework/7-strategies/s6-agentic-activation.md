# Strategy S6 — Agentic Activation (PRU & Coding Agent Adoption)

> **Navigation:** [← S5: GHCP Acceleration](./s5-ghcp-acceleration.md) | [S7: Security & Governance →](./s7-security-governance.md)
>
> **Color:** 🟠 Orange (`#FF8C00`) | **Primary Pillars:** P1, P2

---

## Table of Contents

- [5.6.1 Trigger Conditions](#561-trigger-conditions)
- [5.6.2 Complete Value Chain](#562-complete-value-chain)
- [5.6.3 Capabilities Impacted](#563-capabilities-impacted)
- [5.6.4 Key Metrics to Track](#564-key-metrics-to-track)
- [5.6.5 Differentiation from S5](#565-differentiation-from-s5)
- [5.6.6 Synergy with S2](#566-synergy-with-s2)
- [5.6.7 Competitive Comparison: Coding Agent](#567-competitive-comparison-coding-agent-vs-aws-and-gcp)
- [5.6.8 Azure Service Rings for S6](#568-azure-service-rings-for-s6)
- [5.6.9 Agent HQ → Foundry: The Unique Multi-Agent Bridge](#569-agent-hq--foundry-the-unique-multi-agent-bridge)
- [5.6.10 S6 as the Agentic Revenue Engine](#5610-s6-as-the-agentic-revenue-engine)

---

## 5.6.1 Trigger Conditions

```mermaid
flowchart LR
    T1{"GHEC_Current_Seats > 0\n(billed or metered)"}
    T2{"GHCP_Seats > 0\n(already using Copilot)"}
    T3{"PRU_Actual_Use = 0\nor PRU/1k seats < 10"}
    T4{"Active_Agent_Flag = N"}

    T1 & T2 & T3 & T4 --> S6["🟠 Trigger S6:\nAgentic Activation"]

    style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:3px,color:#000
    style T1 fill:#ffe5cc,stroke:#FF8C00,color:#000
    style T2 fill:#ffe5cc,stroke:#FF8C00,color:#000
    style T3 fill:#ffe5cc,stroke:#FF8C00,color:#000
    style T4 fill:#ffe5cc,stroke:#FF8C00,color:#000
```

- `GHEC_Current_Seats > 0` (billed or metered)
- `GHCP_Seats > 0` (already using Copilot)
- `PRU_Actual_Use = 0` or `PRU_Per_1000_Seats < 10` (low/no agent usage)
- `Active_Agent_Flag = N` (no agent activation)

---

## 5.6.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Assess Copilot\nusage patterns\n%Active, %Engaged"] --> B["2. Enable Coding\nAgent for\npower users"]
  B --> C["3. Train teams\nAgent-assisted\nworkflows"]
  C --> D["4. Activate\nAgent HQ\nCentralized mgmt"]
  D --> E["5. Scale PRU\nconsumption\nacross org"]
  E --> F["6. Connect to\nFoundry Agent\nService (bridge S2)"]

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

---

## 5.6.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (AI Coding — Agent Mode), 1.4 (Test Generation) | L2 → L3/L4 |
| P1 | 1.6 (DX), 1.8 (Code Quality via AI refactoring) | L2 → L3 |
| P2 | 2.9 (Agentic DevOps) — direct enablement | L1/L2 → L3 |

> *Ring guidance: For S6-specific ring classification, see [§5.6.8](#568-azure-service-rings-for-s6). For the complete framework-wide ring reference, see [05-appendix.md §11.4](./05-appendix.md#114-azure-service-rings-reference).*

---

## 5.6.4 Key Metrics to Track

```mermaid
xychart-beta
    title "S6 PRU Activation Targets"
    x-axis ["PRU / 1k seats", "Coding Agent missions/wk", "Copilot Engaged %"]
    y-axis "Value" 0 --> 200
    bar [10, 0, 30]
    line [100, 50, 60]
```

| Metric | Baseline (Pre-S6) | Target (Post-S6) | Competitive Benchmark |
|--------|-------------------|------------------|----------------------|
| PRU per 1,000 seats | < 10 | > 100 | AWS: no PRU equivalent |
| Coding Agent missions/week | 0 | > 50 per team | AWS: no missions model; GCP: limited preview |
| Agent HQ activation | No | Yes | AWS: no centralized agent management |
| Copilot %Engaged → Agentic | < 30% | > 60% | GCP Gemini Code Assist: ~25% enterprise adoption (est.) |
| Azure ACR from PRU | $0 | Measurable growth | Unique to Microsoft PRU model |

---

## 5.6.5 Differentiation from S5

| Aspect | S5 (GHCP Acceleration) | S6 (Agentic Activation) |
|--------|------------------------|-------------------------|
| **Focus** | Expand seats (whitespace) | Deepen usage (PRU/Agents) |
| **Trigger** | Low penetration (< 70%) | Low PRU despite Copilot seats |
| **Outcome** | More developers with Copilot | Existing users doing more with agents |
| **Revenue** | Seat-based growth | Consumption-based growth (PRU) |
| **Level Jump** | L1 → L2 | L2 → L3/L4 |

---

## 5.6.6 Synergy with S2

S6 is the **critical bridge** to S2: Accounts that activate PRU and Agent HQ are primed for Foundry Agent Service integration.

```mermaid
flowchart LR
  S5a["🔴 S5: GHCP\nExpand seats"] -->|"Seats base"| S6a["🟠 S6: Agentic\nDeepen PRU usage"]
  S6a -->|"Agent HQ\nBridge"| S2a["🟣 S2: Foundry\nSRE Agent"]

  style S5a fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style S6a fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S2a fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
```

---

## 5.6.7 Competitive Comparison: Coding Agent vs AWS and GCP

| Dimension | GitHub Copilot Coding Agent (S6) | AWS CodeWhisperer Agents | GCP Gemini Code Assist (Agent Preview) |
|-----------|----------------------------------|--------------------------|----------------------------------------|
| **Repo Context** | Full GitHub repo + Actions + Issues | Limited project-level context | Limited project-level |
| **Multi-file Edits** | ✅ Full multi-file, branch creation, PR opening | ⚠️ Limited scope | ⚠️ Preview only |
| **CI/CD Integration** | ✅ Native GitHub Actions (trigger, monitor, fix) | ❌ Manual CodePipeline setup | ❌ Cloud Build separate; no native agent integration |
| **PRU Consumption Model** | ✅ Direct Azure consumption bridge | ❌ No equivalent | ❌ No equivalent |
| **Agent HQ Central Management** | ✅ Centralized monitoring, policy, governance | ❌ No equivalent | ❌ No equivalent |
| **Foundry Bridge** | ✅ Agent HQ → Foundry Agent Service (Ring 1, GA) | ❌ No Coding Agent bridge to Bedrock | ❌ No native bridge from Gemini to Vertex AI Agents |
| **Security Governance** | ✅ GHAS + Microsoft Entra RBAC | ⚠️ CodeGuru + AWS IAM (disconnected) | ⚠️ Cloud IAM only |

---

## 5.6.8 Azure Service Rings for S6

| Service | Ring | Production Guidance |
|---------|------|---------------------|
| **GitHub Copilot Coding Agent** | Ring 1 (Mainstream) | Available wherever GHCP Enterprise is licensed |
| **Agent HQ** | Ring 1 (Mainstream) | Central governance layer in all mainstream regions |
| **Foundry Agent Service** | Ring 1 (Mainstream) | Production multi-agent runtime globally; confirm regional PTU |
| **PRU (Premium Request Units)** | Ring 1 (Mainstream) | PRU consumption flows to Ring 0–1 Azure services |
| **Azure Cosmos DB (agent state)** | Ring 0 (Foundational) | Agent memory and conversation state always available |

> **Constrained deployment note:** The complete S6 agentic stack (Coding Agent → Agent HQ → Foundry Agent Service → Cosmos DB state) is entirely Ring 0–1, making agentic activation viable even in sovereign or constrained environments where Ring 2 services are blocked.

---

## 5.6.9 Agent HQ → Foundry: The Unique Multi-Agent Bridge

```mermaid
flowchart LR
    CodingAgent["GitHub Copilot\nCoding Agent\nRing 1"] --> AgentHQ["Agent HQ\nRing 1"]
    AgentHQ --> FoundryAgent["Foundry Agent Service\nRing 1"]
    FoundryAgent --> SREAgent["Azure SRE Agent\nRing 1"]

    subgraph SharedInfra["Shared Infrastructure (Ring 0–1)"]
        Entra["Microsoft Entra\nRBAC Identity"]
        AppIns["Application Insights\nEnd-to-End Tracing"]
        Cosmos["Cosmos DB\nAgent State Ring 0"]
    end

    CodingAgent & AgentHQ & FoundryAgent & SREAgent --- SharedInfra

    style CodingAgent fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
    style AgentHQ fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
    style FoundryAgent fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
    style SREAgent fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
    style SharedInfra fill:#d4edda,stroke:#107C10,color:#000
```

> - **AWS** offers Bedrock AgentCore (separate product) + Strands Agents (new open-source, no native integration) — **no unified bridge** from a coding agent to a production agent runtime.
> - **GCP** — Gemini Code Assist and Vertex AI Agents share a brand but **not an integrated orchestration plane**.
> - **Microsoft** uniquely connects: **Copilot Coding Agent → Agent HQ → Foundry Agent Service → Azure SRE Agent** — all under Entra RBAC, App Insights tracing, and Cosmos DB state at Ring 0–1.

---

## 5.6.10 S6 as the Agentic Revenue Engine

> **S6 creates the only consumption-based developer AI revenue model in the market.**
>
> - GitHub Copilot Enterprise seats **(S5)** generate **seat-based revenue**.
> - S6 PRU activation generates **Azure consumption revenue**: Foundry API calls, Cosmos DB reads/writes, AKS compute, App Insights telemetry.
> - AWS and GCP offer seat-based AI coding tools but have **no comparable developer-to-cloud consumption bridge**.
>
> **Every activated Coding Agent mission = measurable Azure ACR.** This makes S6 the lowest-effort, highest-leverage consumption growth motion for any account that already has GHCP seats.

---

> **Navigation:** [← S5: GHCP Acceleration](./s5-ghcp-acceleration.md) | [S7: Security & Governance →](./s7-security-governance.md)
