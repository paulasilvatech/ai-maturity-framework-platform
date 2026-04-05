# Strategy-Pillar-Capability Matrix & Value Chain Dependencies

> **Navigation:** [← S7: Security & Governance](./s7-security-governance.md) | [Implementation →](./04-implementation.md)

---

## Table of Contents

- [6. Strategy-Pillar-Capability Matrix](#6-strategy-pillar-capability-matrix)
  - [6.1 Primary Impact Matrix](#61-primary-impact-matrix)
  - [6.2 Level Progression by Strategy](#62-level-progression-by-strategy)
- [7. Value Chains & Dependencies](#7-value-chains--dependencies)
  - [7.1 Strategy Flow Diagram](#71-strategy-flow-diagram)
  - [7.2 Key Dependencies](#72-key-dependencies)
  - [7.3 Completion Requirements](#73-completion-requirements)

---

## 6. Strategy-Pillar-Capability Matrix

This matrix shows which capabilities are impacted by each strategy and the expected level progression. Use this for T-shirt sizing and roadmap planning.

### 6.1 Primary Impact Matrix

```mermaid
quadrantChart
    title Strategy Coverage vs. Pillar Depth
    x-axis "P1 Capabilities Touched" --> "Many P1 Capabilities"
    y-axis "P2/P3 Depth" --> "Deep P2/P3"
    quadrant-1 "Full Stack"
    quadrant-2 "Platform / Infrastructure"
    quadrant-3 "Foundation"
    quadrant-4 "Developer / AI Coding"
    S1-GitHub: [0.65, 0.45]
    S2-Foundry: [0.30, 0.80]
    S3-Modernization: [0.25, 0.70]
    S4-AI-Apps: [0.10, 0.90]
    S5-GHCP: [0.85, 0.20]
    S6-Agentic: [0.70, 0.55]
    S7-Security: [0.50, 0.75]
```

| Strategy | P1 Capabilities | P2 Capabilities | P3 Capabilities |
|----------|-----------------|-----------------|-----------------|
| **S1:** GitHub Platform | 1.1, 1.3, 1.6 | 2.1, 2.3, 2.9 | Foundation only |
| **S2:** Foundry + SRE | 1.1 (Agent), 1.5 | 2.6, 2.9 | 3.3, 3.6 |
| **S3:** App Modernization | 1.2, 1.7 | 2.1, 2.7 | 3.1, 3.2, 3.8 |
| **S4:** AI Apps | — | 2.9 (indirect) | 3.3, 3.4, 3.5, 3.6, 3.7 |
| **S5:** GHCP Acceleration | 1.1, 1.3, 1.6, 1.8 | 2.9 (via PRU) | — |
| **S6:** Agentic Activation | 1.1 (Agent), 1.4, 1.6, 1.8 | 2.9 (direct) | Bridge to 3.6 |
| **S7:** Security & Governance | 1.3 (Code Review Security) | 2.3 (Security), 2.5 (Observability) | 3.4 (AI Safety), 3.7 (Governance) |

---

### 6.2 Level Progression by Strategy

```mermaid
xychart-beta
    title "Typical Level Jump per Strategy (0=L0, 4=L4)"
    x-axis ["S1", "S2", "S3", "S4", "S5", "S6", "S7"]
    y-axis "Maturity Level" 0 --> 4
    bar [2, 3, 2, 3, 2, 3, 3]
    line [1, 2, 1, 2, 1, 2, 1]
```

> **Reading the chart:** `bar` = typical target level reached; `line` = typical starting level before the strategy is applied.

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
    S1["🟢 S1\nGitHub Platform\nMigration"]
    S2["🟣 S2\nFoundry + SRE\nIntegration"]
    S4["🔵 S4\nAI Apps\nDevelopment"]
  end

  subgraph bottom["Copilot & Agentic Flow"]
    direction LR
    S5["🔴 S5\nGHCP\nAcceleration"]
    S6["🟠 S6\nAgentic\nActivation"]
  end

  S7["⚫ S7\nSecurity &\nGovernance"]
  S3["🟡 S3\nApp\nModernization"]

  S1 -->|"Platform\nenables"| S2
  S2 -->|"Foundry\nenables"| S4
  S1 -.->|"Copilot\nSynergy"| S5
  S5 -->|"Seats\nenable"| S6
  S6 -.->|"Agent HQ\nBridge"| S2
  S4 -->|"AI\nGovernance"| S7
  S6 -->|"Security\nGovernance"| S7
  S1 -->|"GHAS"| S7
  S2 -->|"Defender +\nFoundry"| S7
  S7 -.->|"Platform needs\nfrom S2 + S7"| S3
  S4 -.->|"Deploy on\nAKS infra"| S3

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

---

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

---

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

> **Navigation:** [← S7: Security & Governance](./s7-security-governance.md) | [Implementation →](./04-implementation.md)
