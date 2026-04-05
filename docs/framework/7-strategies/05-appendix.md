# Appendix — Glossary, References, Quick Reference Card & Improvement Process

> **Navigation:** [← Implementation](./04-implementation.md) | [Index (README)](./README.md)

---

## Table of Contents

- [11. Appendix](#11-appendix)
  - [11.1 Glossary](#111-glossary)
  - [11.2 Source References](#112-source-references)
  - [11.3 Version History](#113-version-history)
  - [11.4 Azure Service Rings Reference](#114-azure-service-rings-reference)
- [12. Quick Reference Card](#12-quick-reference-card)
  - [7 Strategies Summary](#7-strategies-summary)
  - [Strategy Selection Decision Tree](#strategy-selection-decision-tree)
- [13. Framework Improvement Process](#13-framework-improvement-process)
  - [13.1 Improvement Lifecycle](#131-improvement-lifecycle)
  - [13.2 Priority Scoring Reference](#132-priority-scoring-reference)
  - [13.3 Open Improvement Issues (Feb 2026)](#133-open-improvement-issues-feb-2026)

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

---

### 11.2 Source References

- **Source:** AI Maturity Framework Documentation (`project_instructions_ai_maturity_agentic_devops_v3_0.md`)
- **Source:** FY26 MCEM Azure Pipeline Execution Guide (`FY26_MCEM_Azure_Pipeline_Execution_Guide.md`)
- **Source:** AI Maturity Pipeline Insights Plan (`AI_MATURITY_PIPELINE_INSIGHTS_PLAN.md`)
- **Source:** [Azure SRE Agent Billing](https://learn.microsoft.com/en-us/azure/sre-agent/billing)
- **Source:** [GitHub Copilot Premium Requests](https://docs.github.com/en/billing/concepts/product-billing/github-copilot-premium-requests)

---

### 11.3 Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Dec 2025 | paulasilva@microsoft.com | Initial framework with 4 strategies |
| 2.0 | Dec 2025 | paulasilva@microsoft.com | Added S5 (GHCP Acceleration), complete 28 capabilities |
| 3.0 | Dec 2025 | paulasilva@microsoft.com | Added S6 (Agentic Activation), updated value chains |
| 4.0 | Dec 2025 | paulasilva@microsoft.com | Added S7 (Security & Governance), Purview + Content Safety for Foundry users |
| 4.1 | Feb 2026 | rcataldi@microsoft.com | Added 16 Mermaid visualizations: framework overview, pillar lifecycle, maturity progression, strategy value chains (S1–S7), Three Horizons journey, S5→S6→S2 synergy, S7 dependencies, strategy flow diagram, discovery sessions, execution sequence, and decision tree. Replaced all ASCII art with Mermaid diagrams. |
| 4.2 | Feb 2026 | rcataldi@microsoft.com | Added section 13: Framework Improvement Process (BPMN-like diagram). Created IMPROVEMENT-PROCESS.md. Opened 9 GitHub Issues (#1–#9) for competitive and ring-aware enhancements to S1–S7 based on Feb 2026 competitive analysis and Azure Service Rings context. |
| 5.0 | 2026 | rcataldi@microsoft.com | Refactored `7-strategies-framework.md` into chapter files under `docs/framework/7-strategies/`. Added Mermaid diagrams throughout all chapters. |

---

### 11.4 Azure Service Rings Reference

Azure Service Rings define the deployment priority and regional availability of each Azure service. Use this reference when designing deployments for constrained, sovereign, or standard enterprise environments.

```mermaid
flowchart TD
    subgraph R0["Ring 0 — Foundational\n(Always Available)"]
        R0a["Azure Compute (VMs, AKS node pools)"]
        R0b["Azure Storage (Blob, Files, Queue)"]
        R0c["Azure Virtual Network"]
        R0d["Azure Cosmos DB"]
        R0e["Azure SQL Database / Managed Instance"]
    end

    subgraph R1["Ring 1 — Mainstream\n(All Standard Regions)"]
        R1a["AKS | GHEC | GitHub Actions"]
        R1b["GHCP Business / Enterprise"]
        R1c["GHAS | GHAzDO | Agent HQ"]
        R1d["Azure AI Foundry | SRE Agent"]
        R1e["Azure Monitor + App Insights"]
        R1f["Defender for Cloud | Containers | APIs"]
        R1g["Purview Core | PRU / Coding Agent"]
    end

    subgraph R2["Ring 2 — Specialized\n(Validate Regional Availability)"]
        R2a["Red Hat Developer Hub (RHDH)"]
        R2b["Azure Red Hat OpenShift (ARO)"]
        R2c["Azure AI Content Safety"]
        R2d["Purview DLP / Sensitivity Labels (advanced)"]
        R2e["Azure Machine Learning (advanced compute)"]
    end

    R0 --> R1 --> R2

    style R0 fill:#d4edda,stroke:#107C10,color:#000
    style R1 fill:#cce5ff,stroke:#0078D4,color:#000
    style R2 fill:#fff3cd,stroke:#FFB900,color:#000
```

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

> **Key insight:** The Microsoft AI strategy stack (S1→S6→S2) can be executed entirely on Ring 0–1 services, making it viable in constrained, sovereign, and air-gapped environments where AWS Bedrock AgentCore and GCP Vertex AI Agent Builder (both Ring 1–2 equivalents) may not be available.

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

---

### Strategy Selection Decision Tree

```mermaid
flowchart TD
  START(["START"]) --> Q1{"ADO_Seats >\nGHEC_Seats × 2?"}
  Q1 -->|"YES"| S1["🟢 S1: GitHub Migration"]
  Q1 -->|"NO"| Q2{"GHCP_Whitespace\n> 1,000?"}
  Q2 -->|"YES"| S5["🔴 S5: GHCP Acceleration"]
  Q2 -->|"NO"| Q3{"Has GHCP seats\nbut PRU/1k < 10?"}
  Q3 -->|"YES"| S6["🟠 S6: Agentic Activation"]
  Q3 -->|"NO"| Q4{"Security_Score > 50?\nGHAS/Defender gap or\nFoundry without Purview?"}
  Q4 -->|"YES"| S7["⚫ S7: Security & Governance"]
  Q4 -->|"NO"| Q5{"Foundry_ACR > 0 or\nActive_Agent_Flag = Y?"}
  Q5 -->|"YES"| S2["🟣 S2: Foundry + SRE"]
  Q5 -->|"NO"| Q6{"ModernizeApps_Score\n> 70?"}
  Q6 -->|"YES"| S3["🟡 S3: App Modernization"]
  Q6 -->|"NO"| Q7{"Has S2/S3\nProgress?"}
  Q7 -->|"YES"| S4["🔵 S4: AI Apps"]
  Q7 -->|"NO"| FALLBACK["Start with S1 or S5\nfoundation"]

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

This section provides a high-level view of how improvements to this framework are proposed, reviewed, validated, and merged. The full process description is in [docs/framework/IMPROVEMENT-PROCESS.md](../IMPROVEMENT-PROCESS.md).

### 13.1 Improvement Lifecycle

```mermaid
flowchart TD
    subgraph SOURCES["📥 Improvement Sources"]
        CI["Competitive Intel\n(e.g., competitive analysis)"]
        EL["Customer Engagement\nLearnings"]
        PU["Product Updates\n(GA announcements)"]
        GI["Gap Issues\n(GitHub Issues)"]
    end

    subgraph INTAKE["📋 Stage 1–2: Intake"]
        OI["Open GitHub Issue\nwith structured template"]
        LA["Apply Labels:\nstrategy / competitive-intel /\nazure-service-rings / foundry-ecosystem"]
    end

    subgraph TRIAGE["🔍 Stage 3: Triage and Prioritize"]
        TR["Weekly Maintainer Triage"]
        PRI{"Priority Score\nImpact x Urgency\nx Competitive Risk"}
        AS["Assign to Contributor"]
        DP["Defer / Parking Lot"]
    end

    subgraph DRAFT["✍️ Stage 4: Research and Draft"]
        VL["Validate Competitive\nClaims"]
        BR["Create Feature Branch"]
        DR["Draft Markdown Edits\n+ scoring-criteria.json\n+ templates"]
        MV["Validate Mermaid\nDiagrams Render"]
    end

    subgraph REVIEW["✅ Stage 5: Review Gates"]
        PR["Open Pull Request\n(Closes Issue N)"]
        PC["Peer Review\n(1+ GBB/maintainer)"]
        FC{"All Gates Passed?\n- Fact-check\n- Mermaid OK\n- JSON valid\n- Language OK"}
        RF["Request Changes"]
    end

    subgraph LANG["🌐 Stage 6: Multi-language Sync"]
        LF{"Templates\nAffected?"}
        TI["Open ES + PT-BR\nChild Issues"]
        SK["Skip - EN only"]
    end

    subgraph MERGE["🚀 Stage 7: Merge and Document"]
        MG["Merge to main"]
        VH["Update Version History\n(section 11.3)"]
        CI2["Close Issue\nwith Summary Comment"]
    end

    subgraph RETRO["🔄 Stage 8: Retrospective"]
        QR["Tag: reviewed-YYYY-QN"]
        EF["Record Customer\nEngagement Signal"]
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
    EF -.->|"New learnings trigger\nnext cycle"| OI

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

---

### 13.2 Priority Scoring Reference

| Score | Action | Sprint Target |
|-------|--------|--------------|
| >= 15 | Immediate | This sprint |
| 8–14 | Normal | Next sprint |
| < 8 | Defer | Parking lot |

> **Priority = Impact × Urgency × Competitive Risk** (each scored 1–3)

---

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

---

> **Navigation:** [← Implementation](./04-implementation.md) | [Index (README)](./README.md)
