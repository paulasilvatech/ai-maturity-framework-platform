# AI Maturity Pipeline — 7 Strategies Framework

> Navigation index for all chapters of the framework. The full narrative was split into focused documents to improve maintainability and readability.

---

## How to Navigate This Framework

```mermaid
flowchart TD
    README["📖 README\n(you are here)"]

    README --> OV["01-overview.md\nPillars, Maturity Levels\nFramework at a Glance"]
    README --> CAP["02-capabilities.md\n28 Capabilities Reference\nWeights + PE Indicators"]

    README --> S1["s1-github-migration.md\n🟢 S1: GitHub Platform Migration\nADO → GitHub, GHAS, Agent HQ"]
    README --> S2["s2-foundry-sre.md\n🟣 S2: Foundry + SRE Integration\nAgent Service, SRE Agent, AIOps"]
    README --> S3["s3-app-modernization.md\n🟡 S3: App Modernization\nThree Horizons, AKS/RHDH"]
    README --> S4["s4-ai-apps.md\n🔵 S4: AI Apps Development\nBuild/Modernize/Integrate"]
    README --> S5["s5-ghcp-acceleration.md\n🔴 S5: GHCP Acceleration\nWhitespace Expansion, PRU"]
    README --> S6["s6-agentic-activation.md\n🟠 S6: Agentic Activation\nCoding Agent, PRU Flywheel"]
    README --> S7["s7-security-governance.md\n⚫ S7: Security & Governance\nGHAS+Defender, Purview, XPIA"]

    README --> MAT["03-strategy-matrix.md\nStrategy × Pillar × Capability\nValue Chains + Dependencies"]
    README --> IMP["04-implementation.md\nT-Shirt Sizing, Color Codes\nExecution Sequence"]
    README --> APP["05-appendix.md\nGlossary, Ring References\nQuick Reference, Change Log"]

    style README fill:#1B1B1B,color:#FFF
    style OV fill:#f5f5f5,stroke:#999,color:#000
    style CAP fill:#f5f5f5,stroke:#999,color:#000
    style S1 fill:#d4edda,stroke:#107C10,color:#000
    style S2 fill:#e8d5f5,stroke:#8661C5,color:#000
    style S3 fill:#fff3cd,stroke:#FFB900,color:#000
    style S4 fill:#cce5ff,stroke:#0078D4,color:#000
    style S5 fill:#f8d7da,stroke:#D13438,color:#000
    style S6 fill:#ffe5cc,stroke:#FF8C00,color:#000
    style S7 fill:#e0e0e0,stroke:#1B1B1B,color:#000
    style MAT fill:#f5f5f5,stroke:#999,color:#000
    style IMP fill:#f5f5f5,stroke:#999,color:#000
    style APP fill:#f5f5f5,stroke:#999,color:#000
```

---

## Chapter Index

| File | Contents | Audience |
|------|----------|----------|
| [01-overview.md](./01-overview.md) | Executive summary, 3-pillar lifecycle, maturity levels L0→L4, DORA metrics | All |
| [02-capabilities.md](./02-capabilities.md) | All 28 capabilities across P1/P2/P3, weights, PE indicators, product mapping | Assessors |
| [s1-github-migration.md](./s1-github-migration.md) | 🟢 S1 triggers, value chain, rings, competitive positioning vs AWS/GCP, decision matrix | Field / GBBs |
| [s2-foundry-sre.md](./s2-foundry-sre.md) | 🟣 S2 triggers, SRE Agent details, Foundry vs Bedrock/Vertex competitive table, unified stack | Field / GBBs |
| [s3-app-modernization.md](./s3-app-modernization.md) | 🟡 S3 Three Horizons journey, Service Rings × Horizons, ModernizeApps Score mapping | Platform Eng |
| [s4-ai-apps.md](./s4-ai-apps.md) | 🔵 S4 AI Apps motions (Build/Modernize/Integrate), Foundry flywheel, ring classification | Architects |
| [s5-ghcp-acceleration.md](./s5-ghcp-acceleration.md) | 🔴 S5 whitespace expansion, market data, Copilot vs CodeWhisperer/Gemini, PRU multiplier | CSMs / AEs |
| [s6-agentic-activation.md](./s6-agentic-activation.md) | 🟠 S6 Coding Agent activation, Agent HQ → Foundry bridge, PRU consumption flywheel | GBBs / CEs |
| [s7-security-governance.md](./s7-security-governance.md) | ⚫ S7 code-to-cloud security, GHAS+Defender moat, AI governance, ring constraints | Security |
| [03-strategy-matrix.md](./03-strategy-matrix.md) | Strategy × Pillar × Capability impact matrix, level progressions, dependency rules | All |
| [04-implementation.md](./04-implementation.md) | T-shirt sizing models, color coding, 6-session discovery model, execution sequence | Delivery |
| [05-appendix.md](./05-appendix.md) | Glossary, Azure Service Rings reference (§11.4), quick reference card, improvement process | All |

---

## Strategy Selection Decision Tree

> **Which strategy should I prioritize for this account?** Start here.

```mermaid
flowchart TD
  START(["▶ START\nAssess Account"]) --> Q1{"ADO_Seats >\nGHEC_Seats × 2?"}
  Q1 -->|"YES"| S1["🟢 S1: GitHub Migration\ns1-github-migration.md"]
  Q1 -->|"NO"| Q2{"GHCP_Whitespace\n> 1,000 seats?"}
  Q2 -->|"YES"| S5["🔴 S5: GHCP Acceleration\ns5-ghcp-acceleration.md"]
  Q2 -->|"NO"| Q3{"Has GHCP seats\nbut PRU/1k < 10?"}
  Q3 -->|"YES"| S6["🟠 S6: Agentic Activation\ns6-agentic-activation.md"]
  Q3 -->|"NO"| Q4{"GHAS/Defender gap?\nFoundry without Purview?"}
  Q4 -->|"YES"| S7["⚫ S7: Security & Governance\ns7-security-governance.md"]
  Q4 -->|"NO"| Q5{"Foundry_ACR > 0\nor Agent_Flag = Y?"}
  Q5 -->|"YES"| S2["🟣 S2: Foundry + SRE\ns2-foundry-sre.md"]
  Q5 -->|"NO"| Q6{"ModernizeApps\nScore > 70?"}
  Q6 -->|"YES"| S3["🟡 S3: App Modernization\ns3-app-modernization.md"]
  Q6 -->|"NO"| Q7{"S2/S3 Progress\nexists?"}
  Q7 -->|"YES"| S4["🔵 S4: AI Apps\ns4-ai-apps.md"]
  Q7 -->|"NO"| FB["Start with S1 or S5\nas foundation"]

  style START fill:#1B1B1B,color:#FFF
  style S1 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style S4 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S5 fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S7 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style FB fill:#f5f5f5,stroke:#999,color:#000
```

---

## 7 Strategies Overview

| # | Name | Color | Trigger | Primary Pillars | Key Outcome |
|---|------|-------|---------|-----------------|-------------|
| **S1** | GitHub Platform Migration | 🟢 Green | ADO-Centric | P1, P2 | Land GitHub + GHAS |
| **S2** | Foundry + SRE Integration | 🟣 Purple | Universal | P2, P3 | Enable AI Agents |
| **S3** | App Modernization | 🟡 Yellow | ModernizeApps > 70 | P3 | Three Horizons Platform |
| **S4** | AI Apps Development | 🔵 Blue | S2/S3 progress | P3 | Build AI Applications |
| **S5** | GHCP Acceleration | 🔴 Red | Whitespace > 1,000 | P1 | Expand Copilot seats |
| **S6** | Agentic Activation | 🟠 Orange | GHCP but low PRU | P1, P2 | Activate PRU & Coding Agents |
| **S7** | Security & Governance | ⚫ Black | GHAS/Defender gap | P2, P3 | Code-to-Cloud Security |

---

## Strategy Interdependency Map

```mermaid
flowchart LR
  S1["🟢 S1\nGitHub Platform"]
  S2["🟣 S2\nFoundry + SRE"]
  S3["🟡 S3\nApp Modernization"]
  S4["🔵 S4\nAI Apps"]
  S5["🔴 S5\nGHCP Acceleration"]
  S6["🟠 S6\nAgentic Activation"]
  S7["⚫ S7\nSecurity & Governance"]

  S1 -->|"Platform enables"| S2
  S1 -.->|"Copilot Synergy"| S5
  S1 -->|"GHAS"| S7
  S2 -->|"Foundry enables"| S4
  S2 -->|"Foundry → Purview"| S7
  S5 -->|"Seats enable"| S6
  S6 -.->|"Agent HQ Bridge"| S2
  S6 -->|"Security Governance"| S7
  S4 -->|"AI Governance"| S7
  S7 -.->|"Platform needs"| S3
  S4 -.->|"Deploy on AKS"| S3

  style S1 fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style S4 fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S5 fill:#f8d7da,stroke:#D13438,stroke-width:2px,color:#000
  style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S7 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
```

---

## Related Documents

- [Parent Framework Directory](../README.md)
- [Scoring Criteria JSON](../scoring-criteria.json)
- [Improvement Process](../IMPROVEMENT-PROCESS.md)
- [Score Calculation Methodology](../../templates/score-criteria/AI_Maturity_Score_Calculation_Methodology_v2.3.md)
- [Assessment Sessions Guide](../../templates/session-guide/AI_Maturity_Session_Guide_with_Criteria_v2.3.md)

> **Archived source:** The original monolithic document is preserved at [`../7-strategies-framework.md`](../7-strategies-framework.md) and redirects to this index.
