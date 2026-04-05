# Chapter 1 — Framework Overview: Pillars, Maturity Levels & DORA Metrics

> **Navigation:** [← Index](./README.md) | [Capabilities →](./02-capabilities.md)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [3 Pillars Overview](#2-ai-maturity-framework---3-pillars-overview)
3. [Maturity Levels L0 → L4](#3-maturity-levels-l0--l4)

---

## 1. Executive Summary

This framework presents the comprehensive AI Maturity Pipeline combining **7 strategic motions** with the **AI-Native Software Delivery Maturity Framework** (3 Pillars, 5 Levels, 28 Capabilities) to generate actionable opportunities for accounts.

### 1.1 Framework at a Glance

| Dimension | Components | Purpose |
|-----------|------------|---------|
| **3 Pillars** | P1: Developer Productivity, P2: DevOps Lifecycle, P3: Application Platform | Assess maturity across the software delivery lifecycle |
| **5 Levels** | L0 Traditional → L4 Agentic/Autonomous | Measure maturity progression from manual to AI-native |
| **28 Capabilities** | 8 in P1, 10 in P2, 10 in P3 | Detailed assessment criteria for each pillar |
| **7 Strategies** | S1–S7 | Actionable motions to advance maturity levels |

```mermaid
block-beta
  columns 7

  block:header:7
    columns 1
    title["AI Maturity Pipeline Framework"]
  end

  block:pillars:7
    columns 3
    P1["P1: Developer Productivity\n8 Capabilities"]
    P2["P2: DevOps Lifecycle\n10 Capabilities"]
    P3["P3: Application Platform\n10 Capabilities"]
  end

  block:levels:7
    columns 5
    L0["L0\nTraditional\n0% AI"]
    L1["L1\nAI-Assisted\n<20% AI"]
    L2["L2\nAI-Enhanced\n50%+ AI"]
    L3["L3\nAI-Optimized\n75%+ AI"]
    L4["L4\nAgentic\n90%+ AI"]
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

## 2. AI Maturity Framework — 3 Pillars Overview

The framework organizes capabilities into three pillars covering the complete software delivery lifecycle.

```mermaid
flowchart LR
  P1["🧑‍💻 P1: Developer Productivity\n8 Capabilities\nAI Coding, DX, Quality"]
  P2["⚙️ P2: DevOps Lifecycle\n10 Capabilities\nCI/CD, Security, SRE"]
  P3["☁️ P3: Application Platform\n10 Capabilities\nCloud, IDP, AI Apps"]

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

### 2.4 Pillar Capability Count Overview

```mermaid
xychart-beta
    title "Capabilities per Pillar"
    x-axis ["P1: Dev Productivity", "P2: DevOps Lifecycle", "P3: App Platform"]
    y-axis "Number of Capabilities" 0 --> 12
    bar [8, 10, 10]
```

---

## 3. Maturity Levels (L0 → L4)

Each pillar is assessed across 5 maturity levels, from Traditional (no AI) to Agentic/Autonomous (full AI integration).

### 3.1 Level Progression

```mermaid
flowchart LR
  L0["L0: Traditional\n0% AI\nManual processes"]
  L1["L1: AI-Assisted\n<20% AI\nPiloting tools"]
  L2["L2: AI-Enhanced\n50%+ AI\nComprehensive automation"]
  L3["L3: AI-Optimized\n75%+ AI\nAI agents, predictive"]
  L4["L4: Agentic\n90%+ AI\nMulti-agent, self-healing"]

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

### 3.2 AI Adoption Rate by Level

```mermaid
xychart-beta
    title "AI Adoption Rate Thresholds by Maturity Level"
    x-axis ["L0 Traditional", "L1 AI-Assisted", "L2 AI-Enhanced", "L3 AI-Optimized", "L4 Agentic"]
    y-axis "AI Adoption %" 0 --> 100
    bar [0, 20, 50, 75, 90]
```

### 3.3 Evidence Requirements by Level

| Level | Evidence Type | Examples |
|-------|---------------|---------|
| L0 | Absence observation | No tools, no metrics, manual-only workflows |
| L1 | Pilot documentation | License counts <20%, pilot team lists, POC reports |
| L2 | Adoption dashboards | 50%+ adoption metrics, workflow automation logs |
| L3 | AI/Agent activity logs | PRU reports, GHAS dashboards, SRE Agent telemetry |
| L4 | Autonomous operation logs | Self-healing incident records, multi-agent orchestration |

### 3.4 DORA Metrics Reference by Level

```mermaid
quadrantChart
    title DORA Performance by Maturity Level
    x-axis "Low Deployment Frequency" --> "High Deployment Frequency"
    y-axis "Slow Recovery" --> "Fast Recovery"
    quadrant-1 Elite (L4)
    quadrant-2 High (L3)
    quadrant-3 Low (L0)
    quadrant-4 Medium (L1-L2)
    L0 Traditional: [0.1, 0.1]
    L1 AI-Assisted: [0.25, 0.25]
    L2 AI-Enhanced: [0.5, 0.5]
    L3 AI-Optimized: [0.75, 0.75]
    L4 Agentic: [0.95, 0.95]
```

| Metric | L0 | L1 | L2 | L3 | L4 |
|--------|----|----|----|----|-----|
| Deployment Frequency | < Monthly | Monthly | Weekly | Daily | On-demand |
| Lead Time for Changes | > 6 months | 1–6 months | 1 week–1 month | < 1 day | < 1 hour |
| Change Failure Rate | > 45% | 31–45% | 16–30% | 0–15% | < 5% |
| Mean Time to Recover | > 1 week | 1 day–1 week | < 1 day | < 1 hour | < 10 min |

---

> **Navigation:** [← Index](./README.md) | [Capabilities →](./02-capabilities.md)
