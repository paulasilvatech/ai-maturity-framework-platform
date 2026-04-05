# 7 Strategies Value Chain

> **Markdown version** of `7_strategies_value_chain.html` — AI Maturity Framework Engagement & Execution Model

| Attribute | Value |
|-----------|-------|
| **Document** | 7_strategies_value_chain.html |
| **Type** | Interactive HTML/SVG Visualization |
| **Purpose** | Visual representation of the 7 Strategies value chain and their interconnections |
| **Version** | v2.3 |

---

## Value Chain Overview

The 7 Strategies Value Chain shows how the AI Maturity Framework strategies connect and flow into each other, creating a comprehensive transformation path.

## Strategy Nodes

### GitHub Ecosystem (Blue)

| Strategy | Name | Key Products |
|----------|------|-------------|
| **S1** | GitHub Platform Migration | GHEC, GHAS, PRU, GitHub Copilot |
| **S5** | GHCP Expansion | Copilot Business, Copilot Enterprise |
| **S6** | Agentic Activation | Agent HQ, Agent Mode, Custom Agents (MCP) |

### AI Platform (Purple)

| Strategy | Name | Key Products |
|----------|------|-------------|
| **S2** | Foundry + SRE Agent Platform | Azure AI Foundry, Foundry Agent Service, SRE Agent |
| **S4** | AI-Native Applications | Foundry SDK, RHDH, Intelligent Workloads |

### App Modernization (Green)

| Strategy | Name | Key Products |
|----------|------|-------------|
| **S3** | App Modernization | AKS, ARO, RHDH, Platform Engineering |

### Security & Governance (Orange)

| Strategy | Name | Key Products |
|----------|------|-------------|
| **S7** | Security & Governance | Purview, Content Safety, Defender for Cloud |

## Primary Flow Connections

| From | To | Connection Label | Description |
|------|----|-----------------|-------------|
| S1 | S2 | Platform Foundation | GitHub migration enables AI platform readiness |
| S2 | S4 | AI Infrastructure Ready | Foundry platform enables AI app development |
| S1 | S5 | Copilot Synergy | GitHub landing drives Copilot seat expansion |
| S5 | S6 | Seat Expansion | Copilot adoption enables agentic capabilities |
| S6 | S2 | Agent HQ Bridge | Agentic tools connect to Foundry platform |
| S4 | S7 | AI Governance | AI apps require security and governance |
| S6 | S7 | Agent Governance | Agents require security boundaries |
| S7 | S3 | Platform Needs (S2+S7) | Security + AI requirements drive modernization |

## S7 Security Integration (Cross-Cutting)

S7 integrates with all other strategies as a cross-cutting concern:

| Target Strategy | Integration | Product |
|----------------|-------------|---------|
| S1 | Code-level security | GHAS (CodeQL, Secret Scanning, Dependabot) |
| S2 | Cloud security | Microsoft Defender for Cloud |
| S4 | AI governance | Microsoft Purview, AI Content Safety |
| S3 | Platform security | End-to-end secure platform |

## Visual Layout

```mermaid
flowchart LR
    S1["<b>S1</b><br/>GitHub Platform<br/>Migration"]
    S2["<b>S2</b><br/>Foundry + SRE<br/>Agent Platform"]
    S4["<b>S4</b><br/>AI-Native<br/>Applications"]
    S5["<b>S5</b><br/>GHCP<br/>Expansion"]
    S6["<b>S6</b><br/>Agentic<br/>Activation"]
    S7["<b>S7</b><br/>Security &<br/>Governance"]
    S3["<b>S3</b><br/>App<br/>Modernization"]

    S1 -->|Platform Foundation| S2
    S2 -->|AI Infrastructure Ready| S4
    S1 -->|Copilot Synergy| S5
    S5 -->|Seat Expansion| S6
    S6 -->|Agent HQ Bridge| S2
    S4 -->|AI Governance| S7
    S6 -->|Agent Governance| S7
    S7 -->|Platform Needs| S3

    style S1 fill:#87CEEB,stroke:#4A90D9,color:#000
    style S5 fill:#87CEEB,stroke:#4A90D9,color:#000
    style S6 fill:#87CEEB,stroke:#4A90D9,color:#000
    style S2 fill:#D8B4FE,stroke:#9B59B6,color:#000
    style S4 fill:#D8B4FE,stroke:#9B59B6,color:#000
    style S3 fill:#90EE90,stroke:#27AE60,color:#000
    style S7 fill:#FDBA74,stroke:#E67E22,color:#000
```


![7 Strategies Value Chain](7_strategies_value_chain.svg)

---

*For the interactive version, open [7_strategies_value_chain.html](7_strategies_value_chain.html) in a browser.*
