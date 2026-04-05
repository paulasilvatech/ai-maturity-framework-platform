# Implementation Guide — T-Shirt Sizing, Color Coding & Discovery Model

> **Navigation:** [← Strategy Matrix](./03-strategy-matrix.md) | [Appendix →](./05-appendix.md)

---

## Table of Contents

- [8. T-Shirt Sizing Model](#8-t-shirt-sizing-model)
  - [8.1 T-Shirt 1: AI Maturity (Agentic DevOps)](#81-t-shirt-1-ai-maturity-agentic-devops)
  - [8.2 T-Shirt 2: Three Horizons Platform](#82-t-shirt-2-three-horizons-platform)
  - [8.3 T-Shirt Determination Formulas](#83-t-shirt-determination-formulas)
- [9. Strategy Color Coding Reference](#9-strategy-color-coding-reference)
- [10. Implementation Approach](#10-implementation-approach)
  - [10.1 Discovery Session Model (6 Sessions)](#101-discovery-session-model-6-sessions)
  - [10.2 Recommended Execution Sequence](#102-recommended-execution-sequence)
  - [10.3 Success Metrics](#103-success-metrics)

---

## 8. T-Shirt Sizing Model

### 8.1 T-Shirt 1: AI Maturity (Agentic DevOps)

**Focus:** Depth of GitHub + Azure adoption across P1/P2/P3 with emphasis on AI and agents.

```mermaid
xychart-beta
    title "T-Shirt 1: Sizing by Developer Count"
    x-axis ["Small\n(≤200)", "Medium\n(201-800)", "Large\n(801-2000)", "XL\n(>2000)"]
    y-axis "GHCP Seats Target" 0 --> 1400
    bar [100, 400, 1200, 1400]
```

| Size | Developers | Apps | Copilot Seats | GHAS Coverage | PRU/1k seats |
|------|------------|------|---------------|---------------|--------------|
| **Small** | ≤ 200 | ≤ 50 | < 100 | < 25% | < 20 |
| **Medium** | 201–800 | 51–200 | 100–400 | 25–60% | 20–100 |
| **Large** | 801–2,000 | 201–500 | 401–1,200 | 60–85% | 100–200 |
| **XL** | > 2,000 | > 500 | > 1,200 | > 85% | > 200 |

---

### 8.2 T-Shirt 2: Three Horizons Platform

**Focus:** Platform engineering and app modernization across H1/H2/H3 horizons.

```mermaid
xychart-beta
    title "T-Shirt 2: Apps to Migrate vs AI Apps Target"
    x-axis ["Small\n(H1)", "Medium\n(H1→H2)", "Large\n(H2→H3)", "XL\n(H3)"]
    y-axis "Count" 0 --> 220
    bar [20, 80, 200, 220]
    line [5, 15, 30, 35]
```

> **Reading the chart:** `bar` = apps to migrate; `line` = AI apps target.

| Size | Apps to Migrate | Clusters | Teams | AI Apps Target | ModernizeApps Score |
|------|-----------------|----------|-------|----------------|---------------------|
| **Small (H1)** | ≤ 20 | ≤ 2 | ≤ 5 | ≤ 5 | < 40 |
| **Medium (H1→H2)** | 21–80 | 3–6 | 6–15 | 6–15 | 40–70 |
| **Large (H2→H3)** | 81–200 | 7–12 | 16–30 | 16–30 | 70–85 |
| **XL (H3)** | > 200 | > 12 | > 30 | > 30 | > 85 |

---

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

```mermaid
flowchart LR
    S1["🟢 S1\nGitHub Platform\n#107C10"]
    S2["🟣 S2\nFoundry + SRE\n#8661C5"]
    S3["🟡 S3\nApp Modernization\n#FFB900"]
    S4["🔵 S4\nAI Apps\n#0078D4"]
    S5["🔴 S5\nGHCP Acceleration\n#D13438"]
    S6["🟠 S6\nAgentic Activation\n#FF8C00"]
    S7["⚫ S7\nSecurity & Governance\n#1B1B1B"]

    style S1 fill:#d4edda,stroke:#107C10,stroke-width:3px,color:#000
    style S2 fill:#e8d5f5,stroke:#8661C5,stroke-width:3px,color:#000
    style S3 fill:#fff3cd,stroke:#FFB900,stroke-width:3px,color:#000
    style S4 fill:#cce5ff,stroke:#0078D4,stroke-width:3px,color:#000
    style S5 fill:#f8d7da,stroke:#D13438,stroke-width:3px,color:#000
    style S6 fill:#ffe5cc,stroke:#FF8C00,stroke-width:3px,color:#000
    style S7 fill:#e0e0e0,stroke:#1B1B1B,stroke-width:3px,color:#000
```

| Strategy | Color | Hex Code | Use Case |
|----------|-------|----------|----------|
| **S1:** GitHub Platform Migration | 🟢 Green | `#107C10` | Land & Migrate motions |
| **S2:** Foundry + SRE Integration | 🟣 Purple | `#8661C5` | AI & Agents motions |
| **S3:** App Modernization | 🟡 Yellow | `#FFB900` | Modernize & Platform motions |
| **S4:** AI Apps Development | 🔵 Blue | `#0078D4` | Build & Innovate motions |
| **S5:** GHCP Acceleration | 🔴 Red | `#D13438` | Expand & Whitespace motions |
| **S6:** Agentic Activation | 🟠 Orange | `#FF8C00` | Deepen & PRU Adoption motions |
| **S7:** Security & Governance | ⚫ Black | `#1B1B1B` | Secure & Govern motions |

---

## 10. Implementation Approach

### 10.1 Discovery Session Model (6 Sessions)

```mermaid
flowchart LR
  S1s["Session 1\nExecutive\nVision & Strategy"] --> S2s["Session 2\nDeveloper Productivity\nP1: C1.1-1.8"]
  S2s --> S3s["Session 3\nCI/CD & Release\nP2: C2.1-2.5"]
  S3s --> S4s["Session 4\nOperations & SRE\nP2: C2.6-2.10"]
  S4s --> S5s["Session 5\nPlatform Engineering\nP3: C3.1-3.5"]
  S5s --> S6s["Session 6\nAI/ML & Agents\nP3: C3.6-3.10"]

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
| 2. Developer Productivity | Pillar 1 | 1.1–1.8 (8 capabilities) |
| 3. CI/CD & Release | Pillar 2 Part 1 | 2.1–2.5 (5 capabilities) |
| 4. Operations & SRE | Pillar 2 Part 2 | 2.6–2.10 (5 capabilities) |
| 5. Platform Engineering | Pillar 3 Part 1 | 3.1–3.5 (5 capabilities) |
| 6. AI/ML & Agents | Pillar 3 Part 2 | 3.6–3.10 (5 capabilities) |

---

### 10.2 Recommended Execution Sequence

```mermaid
flowchart TD
  step1["1. Identify ADO-Centric accounts"] --> step2["2. Run discovery sessions\nEstablish baseline levels"]
  step2 --> step3["3. Calculate whitespace\nGHCP expansion"]
  step2 --> step4["4. Assess PRU usage\nAgentic Activation"]
  step2 --> step5["5. Evaluate security gaps\nGHAS/Defender/Purview"]
  step3 --> step6["6. Assess Foundry readiness\nPlan S2 integration"]
  step4 --> step6
  step5 --> step6
  step6 --> step7["7. Evaluate modernization\nSize S3 scope"]
  step7 --> step8["8. Plan AI Apps roadmap\nConnect S4 to S2/S3"]
  step8 --> step9["9. Generate quarterly pipeline\nUpdate value chains monthly"]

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
5. **Evaluate security gaps** → Identify S7 for GHAS/Defender gaps and Foundry users without Purview
6. **Assess Foundry readiness** → Plan S2 (Foundry + SRE) integration
7. **Evaluate modernization potential** → Size S3 (App Modernization) scope
8. **Plan AI Apps roadmap** → Connect S4 to S2/S3 progress
9. **Generate quarterly pipeline** → Update value chains monthly

---

### 10.3 Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Level Advancement | +1 level per pillar per year | Before/after assessment |
| GHCP Penetration | > 80% | GHCP seats / GHEC seats |
| GHAS Coverage | > 70% committers | GHAS seats / committers |
| Pipeline Conversion | 30% Q/C to won | Qualified → Committed → Won |
| ACR Growth | 15% YoY | GitHub + Foundry + AKS ACR |

---

> **Navigation:** [← Strategy Matrix](./03-strategy-matrix.md) | [Appendix →](./05-appendix.md)
