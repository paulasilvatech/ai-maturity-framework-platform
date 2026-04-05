# Strategy S2 — GitHub + Azure AI Foundry + SRE Agent Integration

> **Navigation:** [← S1: GitHub Migration](./s1-github-migration.md) | [S3: App Modernization →](./s3-app-modernization.md)
>
> **Color:** 🟣 Purple (`#8661C5`) | **Primary Pillars:** P2, P3

---

## Table of Contents

- [5.2.1 Trigger Conditions](#521-trigger-conditions)
- [5.2.2 Complete Value Chain](#522-complete-value-chain)
- [5.2.3 Capabilities Impacted](#523-capabilities-impacted)
- [5.2.4 Azure SRE Agent Specifics](#524-azure-sre-agent-specifics)
- [5.2.5 Azure Service Rings for S2](#525-azure-service-rings-for-s2-services)
- [5.2.6 Competitive Comparison: Foundry vs Bedrock vs Vertex](#526-competitive-comparison-microsoft-foundry-vs-aws-bedrock-agentcore-vs-google-vertex-ai-agents)
- [5.2.7 Microsoft Foundry Unified Stack Narrative](#527-microsoft-foundry-unified-stack-narrative-the-ai-factory)

---

## 5.2.1 Trigger Conditions

```mermaid
flowchart LR
    T1["✅ All accounts qualify\n(universal strategy)"]
    T2["⭐ Priority: Foundry ACR > 0"]
    T3["🚀 Accelerate: Active_Agent_Flag = Y"]

    T1 & T2 & T3 --> S2["🟣 Trigger S2:\nFoundry + SRE Integration"]

    style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:3px,color:#000
    style T1 fill:#e8d5f5,stroke:#8661C5,color:#000
    style T2 fill:#e8d5f5,stroke:#8661C5,color:#000
    style T3 fill:#e8d5f5,stroke:#8661C5,color:#000
```

- All accounts qualify (universal strategy)
- Priority: Accounts with existing `Foundry ACR > 0`
- Accelerate: Accounts with `Active_Agent_Flag = Y`

---

## 5.2.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. GitHub Platform\nfrom S1 or existing"] --> B["2. Azure AI Foundry\nModels & tools"]
  B --> C["3. Agent HQ ↔\nFoundry Agent Service\nintegration"]
  C --> D["4. Azure SRE Agent\nCritical app\ndeployment"]
  D --> E["5. AIOps &\nSelf-healing\npipelines"]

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

---

## 5.2.3 Capabilities Impacted

```mermaid
flowchart LR
    S2["🟣 S2: Foundry + SRE"] --> P1C["P1 Capabilities"]
    S2 --> P2C["P2 Capabilities"]
    S2 --> P3C["P3 Capabilities"]

    P1C --> C11["1.1 Agent Mode\nL2 → L3/L4"]
    P1C --> C15["1.5 Knowledge\nL2 → L3/L4"]
    P2C --> C26["2.6 Incident Response\nL1/L2 → L3/L4"]
    P2C --> C29["2.9 Agentic DevOps\nL1/L2 → L3/L4"]
    P3C --> C33["3.3 MLOps\nL1/L2 → L3/L4"]
    P3C --> C36["3.6 AI Agents\nL1/L2 → L3/L4"]

    style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:3px,color:#000
    style P1C fill:#cce5ff,stroke:#0078D4,color:#000
    style P2C fill:#d4edda,stroke:#107C10,color:#000
    style P3C fill:#e8d5f5,stroke:#8661C5,color:#000
```

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.1 (Agent Mode), 1.5 (Knowledge) | L2 → L3/L4 |
| P2 | 2.6 (Incident Response), 2.9 (Agentic DevOps) | L1/L2 → L3/L4 |
| P3 | 3.3 (MLOps), 3.6 (AI Agents) | L1/L2 → L3/L4 |

> *Ring guidance: For complete Azure Service Ring classification of all S2 services, see [05-appendix.md §11.4](./05-appendix.md#114-azure-service-rings-reference).*

---

## 5.2.4 Azure SRE Agent Specifics

```mermaid
flowchart LR
    subgraph Billing["💰 SRE Agent Billing Model"]
        AAU["Azure Agent Units (AAU)\n$0.10 / AAU"]
        AlwaysOn["Always-On Cost\n4 AAUs/hour\n~$288/month per agent"]
        Active["Active Operations\n0.25 AAUs/second\nduring incidents"]
    end

    subgraph Platforms["🖥️ Supported Platforms"]
        AKS2["AKS"]
        AppSvc["App Service"]
        DBs["Azure Databases"]
    end
```

| Aspect | Details |
|--------|---------|
| Billing Model | Azure Agent Units (AAU) — $0.10/AAU |
| Always-On Cost | 4 AAUs/hour (~$288/month per agent) |
| Active Operations | 0.25 AAUs/second during incidents |
| Supported Platforms | AKS, App Service, Azure databases |

### SRE Agent Competitive Differentiators

| Differentiator | Azure SRE Agent | AWS Equivalent | GCP Equivalent |
|----------------|----------------|----------------|----------------|
| **Platform Integration** | Native Azure Monitor + App Insights + AKS; single-pane | CloudWatch + Systems Manager (separate config) | Cloud Operations Suite (partial integration) |
| **Autonomous Remediation** | ✅ GA — automatic for AKS, App Service, databases | ⚠️ SSM Automation Runbooks require manual trigger | ⚠️ Cloud Ops auto-healing limited to instance replacement |
| **GitHub-Integrated Workflows** | ✅ Issues + Actions native; incidents auto-create GitHub Issues | ❌ Requires custom EventBridge → Lambda bridge | ❌ Requires custom alert routing |
| **Billing Model** | AAU consumption-based ($0.10/AAU) | 4 separate meters (EventBridge + Lambda + SSM + CloudWatch) | Flat subscription; no incident-level granularity |
| **Identity Layer** | Microsoft Entra — unified RBAC | AWS IAM (separate from GitHub; requires federation) | Google IAM (requires Workload Identity Federation) |

---

## 5.2.5 Azure Service Rings for S2 Services

S2 introduces the first **Ring 2 service** in the AI Maturity path (Azure AI Content Safety). All core Foundry services are Ring 1; Cosmos DB is Ring 0.

```mermaid
flowchart TD
    subgraph Ring0["🟦 Ring 0 — Foundational (Always Available)"]
        CosmosDB["Azure Cosmos DB\nAgent state persistence"]
        EntraID["Microsoft Entra\nIdentity for agents"]
    end

    subgraph Ring1["🟩 Ring 1 — Mainstream (All Standard Regions)"]
        Foundry["Azure AI Foundry\n(Foundry Agent Service)"]
        AppInsights["Application Insights\nAgent tracing"]
        AzureMonitor["Azure Monitor\nOperational telemetry"]
        SREAgent["Azure SRE Agent"]
    end

    subgraph Ring2["🟨 Ring 2 — Specialized (Validate Availability)"]
        ContentSafety["Azure AI Content Safety\n⚠️ Not in all regions\nPlan as phased addition"]
    end

    style Ring0 fill:#d4edda,stroke:#107C10,color:#000
    style Ring1 fill:#cce5ff,stroke:#0078D4,color:#000
    style Ring2 fill:#fff3cd,stroke:#FFB900,color:#000
```

| Service | Ring | Implication |
|---------|------|-------------|
| Azure AI Foundry (Foundry Agent Service) | Ring 1 — Mainstream | All mainstream regions; suitable for sovereign |
| Azure Cosmos DB (agent state) | Ring 0 — Foundational | Always available; customer-managed keys supported |
| Application Insights (tracing) | Ring 1 — Mainstream | Production-grade distributed tracing everywhere |
| Azure Monitor (operational telemetry) | Ring 1 — Mainstream | Present in all Azure regions including sovereign |
| Azure SRE Agent | Ring 1 — Mainstream | Broadly available for AKS, App Service, databases |
| Azure AI Content Safety (XPIA protection) | Ring 2 — Specialized | ⚠️ Not available in all regions — plan as Phase 2 |
| Microsoft Entra (identity for agents) | Ring 0 — Foundational | Universal; no availability caveats |

> **Constrained deployment guidance:** The S2 core path — Foundry Agent Service + Cosmos DB + App Insights + SRE Agent — is **fully Ring 0–1**, viable for sovereign and regulated deployments. Azure AI Content Safety (Ring 2) should be scoped as a **phased Phase 2 milestone**.

---

## 5.2.6 Competitive Comparison: Microsoft Foundry vs AWS Bedrock AgentCore vs Google Vertex AI Agents

As of **February 2026**: Microsoft Foundry serves **80,000+ enterprises** including 80% of Fortune 500.

| Capability | **Microsoft Foundry (Azure)** | AWS Bedrock AgentCore | Google Vertex AI Agents |
|------------|-------------------------------|-----------------------|-------------------------|
| **Model Catalog** | **11,000+ models** — GPT-4o, o1, Phi-4, Llama, DeepSeek, Grok, Mistral | ~40 models — Claude, Llama, Titan | Gemini family + limited 3rd-party |
| **Exclusive Foundation Models** | ✅ GPT-4o and o1 (Azure-hosted exclusive) | ❌ No OpenAI access | ❌ Gemini-only |
| **MCP Tool Support** | ✅ Native, full support | ✅ MCP-compatible (Strands Agents) | ⚠️ Partial / preview |
| **XPIA Attack Protection** | ✅ Azure AI Content Safety (Ring 2) | ❌ Not available | ❌ Not available |
| **Identity & RBAC** | ✅ Microsoft Entra — shared with GitHub, Azure, M365 | ✅ AWS IAM — functional but fragmented | ✅ Google IAM — requires Workload Identity Federation |
| **Agent State Persistence** | ✅ Cosmos DB Ring 0 — customer-managed, multi-region, BCDR-ready | ⚠️ DynamoDB — managed-only | ⚠️ Datastore / Spanner — limited BCDR |
| **Multi-Agent Orchestration** | ✅ GA — supervisor/worker, YAML workflows | ✅ GA | ⚠️ Preview / GA for basic agents only |
| **Production Tracing** | ✅ App Insights Ring 1 | ✅ CloudWatch + OpenTelemetry | ✅ Cloud Trace (separate from agent platform) |
| **VNet / Network Isolation** | ✅ Full VNet + Private Link | ✅ VPC endpoints | ✅ VPC-SC |
| **SDK Languages** | Python, C#, JS/TS, Java; AutoGen + Semantic Kernel | Python (Strands Agents) | Python + Vertex SDK |
| **Unified Billing Surface** | ✅ Single Azure subscription covers GHCP + Foundry + SRE + Cosmos | ❌ Separate: Q Dev + Bedrock + AgentCore + DynamoDB | ❌ Separate: Gemini + Vertex + Cloud Build + Spanner |

> **Key competitive message:** Microsoft is the **only vendor** where a customer can access GPT-4o/o1 (exclusive), get built-in XPIA protection, persist agent state on Ring 0 (Cosmos DB), and pay on a single billing surface. Neither AWS nor GCP can replicate this from a single vendor.

---

## 5.2.7 Microsoft Foundry Unified Stack Narrative (The AI Factory)

The most powerful competitive differentiator is the **coherence of the end-to-end AI delivery stack** — from developer IDE to autonomous production operations, unified by one identity layer, one observability plane, and one billing surface.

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

> **The Microsoft AI Factory:**
> GitHub Copilot → Copilot Coding Agent + PRU → Agent HQ → Foundry Agent Service → Azure SRE Agent — all connected through:
> - **Identity:** Microsoft Entra (shared across GitHub, Azure, M365)
> - **Observability:** Application Insights + Azure Monitor (Ring 1 everywhere)
> - **State:** Cosmos DB (Ring 0, BCDR-ready)
> - **Security:** Azure AI Content Safety + GHAS (code-to-cloud)

**Practitioner guidance:** When a customer evaluates Foundry against Bedrock AgentCore or Vertex AI, ask: *"What is your plan for unified identity, tracing, and billing across your AI stack?"* AWS and GCP customers typically discover they need 4–6 separate integrations to replicate what Microsoft delivers natively. That integration cost — measured in FTE months — is the hidden TCO that makes the Microsoft platform economically superior.

---

> **Navigation:** [← S1: GitHub Migration](./s1-github-migration.md) | [S3: App Modernization →](./s3-app-modernization.md)
