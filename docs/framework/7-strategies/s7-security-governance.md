# Strategy S7 — Security & Governance Integration

> **Navigation:** [← S6: Agentic Activation](./s6-agentic-activation.md) | [Strategy Matrix →](./03-strategy-matrix.md)
>
> **Color:** ⚫ Black (`#1B1B1B`) | **Primary Pillars:** P1, P2, P3

---

## Table of Contents

- [5.7.1 Trigger Conditions](#571-trigger-conditions)
- [5.7.2 Complete Value Chain](#572-complete-value-chain)
- [5.7.3 Capabilities Impacted](#573-capabilities-impacted)
- [5.7.4 Security Products & SKUs](#574-security-products--skus)
- [5.7.5 Security Motions by Customer Profile](#575-security-motions-by-customer-profile)
- [5.7.6 Key Metrics to Track](#576-key-metrics-to-track)
- [5.7.7 Dependencies and Synergies](#577-dependencies-and-synergies)
- [5.7.8 Pricing Reference](#578-pricing-reference)
- [5.7.9 Azure Service Rings for S7](#579-azure-service-rings-for-s7)
- [5.7.10 Competitive Security Differentiator Table](#5710-competitive-security-differentiator-table)
- [5.7.11 GHAS + Defender: The Code-to-Cloud Security Moat](#5711-ghas--defender-the-code-to-cloud-security-moat)
- [5.7.12 Foundry AI Governance vs AWS Bedrock Guardrails](#5712-foundry-ai-governance-vs-aws-bedrock-guardrails)
- [5.7.13 Security Motion by Ring Constraint](#5713-security-motion-by-ring-constraint)

---

## 5.7.1 Trigger Conditions

```mermaid
flowchart LR
    T1{"Defender_Only_Flag = Y\n(CSPM, no GHAS)"}
    T2{"GHAS_Only_Flag = Y\n(GHAS, no Defender)"}
    T3{"Foundry_ACR > 0\nAND Purview_ACR = 0"}
    T4{"Foundry_ACR > 0\nAND Content_Safety\n= Disabled"}
    T5{"Security_Integration\n_Opportunity = Y"}

    T1 & T2 & T3 & T4 & T5 --> S7["⚫ Trigger S7:\nSecurity & Governance"]

    style S7 fill:#d0d0d0,stroke:#1B1B1B,stroke-width:3px,color:#000
    style T1 fill:#e0e0e0,stroke:#555,color:#000
    style T2 fill:#e0e0e0,stroke:#555,color:#000
    style T3 fill:#e0e0e0,stroke:#555,color:#000
    style T4 fill:#e0e0e0,stroke:#555,color:#000
    style T5 fill:#e0e0e0,stroke:#555,color:#000
```

- `Defender_Only_Flag = Y` (has Defender CSPM but no GHAS)
- `GHAS_Only_Flag = Y` (has GHAS but no Defender CSPM)
- `Foundry_ACR > 0` AND `Purview_Actual_ACR = 0` (Foundry users without data governance)
- `Foundry_ACR > 0` AND `Content_Safety_Enabled = N` (AI apps without content safety)
- `Security_Integration_Opportunity = Y` (any security gap flagged)

---

## 5.7.2 Complete Value Chain

```mermaid
flowchart LR
  A["1. Code Security\nGHAS: CodeQL,\nSecret Scanning,\nDependabot"] --> B["2. Cloud Security\nDefender for Cloud\n(CSPM)"]
  B --> C["3. Code-to-Cloud\nGHAS + Defender\nIntegration"]
  C --> D["4. AI Governance\nMicrosoft Purview\nData lineage + class."]
  D --> E["5. AI Safety\nAzure AI\nContent Safety"]
  E --> F["6. Runtime Security\nDefender for\nContainers & APIs"]

  style A fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style B fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style C fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style D fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style E fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
  style F fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
```

1. **Code Security:** GHAS adoption (CodeQL, Secret Scanning, Dependabot)
2. **Cloud Security:** Defender for Cloud (CSPM) integration
3. **Code-to-Cloud:** GHAS + Defender integration for full visibility
4. **AI Governance:** Microsoft Purview for data lineage, classification, and governance
5. **AI Safety:** Azure AI Content Safety for responsible AI
6. **Runtime Security:** Defender for Containers, Defender for APIs

---

## 5.7.3 Capabilities Impacted

| Pillar | Capabilities Advanced | Typical Level Jump |
|--------|----------------------|-------------------|
| P1 | 1.3 (Code Review Security), 1.8 (Code Quality) | L1 → L3 |
| P2 | 2.3 (Security Scanning), 2.5 (Observability) | L1 → L3, L2 → L4 |
| P3 | 3.4 (AI Safety), 3.7 (Data Governance) | L1 → L3, L2 → L4 |

> *Ring guidance: For S7-specific ring classification, see [§5.7.9](#579-azure-service-rings-for-s7). For the complete framework-wide ring reference, see [05-appendix.md §11.4](./05-appendix.md#114-azure-service-rings-reference).*

---

## 5.7.4 Security Products & SKUs

```mermaid
flowchart TD
    subgraph Code["Code Security (Ring 1)"]
        GHAS["GHAS\nCodeQL | Secret Scanning | Dependabot"]
        GHAzDO["GHAzDO\n(GitHub Advanced Security for ADO)"]
    end

    subgraph Cloud["Cloud Security (Ring 1)"]
        Defender["Defender for Cloud\nCSPM Plan 2"]
        DefContainers["Defender for Containers"]
        DefAPIs["Defender for APIs"]
    end

    subgraph AI["AI Governance (Ring 1–2)"]
        Purview["Microsoft Purview\nData Governance (Ring 1 core)"]
        ContentSafety["Azure AI\nContent Safety (Ring 2)"]
    end

    Integration["GHAS + Defender\nCode-to-Cloud Integration"]

    GHAS --> Integration
    Defender --> Integration
    Purview -.->|"AI data lineage"| ContentSafety

    style Code fill:#e0e0e0,stroke:#1B1B1B,color:#000
    style Cloud fill:#cce5ff,stroke:#0078D4,color:#000
    style AI fill:#d4edda,stroke:#107C10,color:#000
    style Integration fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
```

| Category | Products | Use Case |
|----------|----------|----------|
| **Code Security** | GHAS (CodeQL, Secret Scanning, Dependabot), GHAzDO | Shift-left security scanning |
| **Cloud Security** | Defender for Cloud (CSPM), Defender for Containers | Runtime protection, posture management |
| **Integration** | GHAS + Defender Integration | Code-to-cloud visibility |
| **Data Governance** | Microsoft Purview | Data lineage, classification, compliance |
| **AI Safety** | Azure AI Content Safety | Harmful content detection, responsible AI |
| **API Security** | Defender for APIs, APIM security | API protection and governance |

---

## 5.7.5 Security Motions by Customer Profile

| Profile | Primary Motion | Products | Level Target |
|---------|----------------|----------|--------------|
| **GHAS Only** | Add Defender CSPM | GHAS + Defender CSPM | P2 → L3 |
| **Defender Only** | Add GHAS | GHAS (CodeQL, Secrets, Dependabot) | P2 → L3 |
| **Neither** | Full DevSecOps | GHAS + Defender integration | P2 → L2/L3 |
| **Foundry without Purview** | Add AI Governance | Purview, Content Safety | P3 → L3 |
| **AI Apps in Production** | Full AI Safety | Purview + Content Safety + Defender | P3 → L4 |
| **Constrained/Sovereign Deployment** | Ring 0–1 security baseline | GHAS + Defender CSPM + Defender for Containers | P2 → L2+ |
| **Standard Enterprise** | Full DevSecOps + AI Governance (Ring 0–2) | GHAS + Defender + Purview + Content Safety | P2/P3 → L3/L4 |

---

## 5.7.6 Key Metrics to Track

| Metric | Baseline (Pre-S7) | Target (Post-S7) |
|--------|-------------------|------------------|
| GHAS Coverage | < 50% committers | > 80% committers |
| Defender CSPM Enabled | Partial/None | 100% subscriptions |
| GHAS + Defender Integration | No | Yes |
| Purview Enabled (for Foundry users) | No | Yes |
| Content Safety Enabled (for AI apps) | No | Yes |
| Security_Score | > 50 | < 20 (gaps closed) |

---

## 5.7.7 Dependencies and Synergies

```mermaid
flowchart LR
  subgraph inbound["Dependencies INTO S7"]
    direction TB
    S1i["🟢 S1: GHAS adoption"] --> S7c
    S2i["🟣 S2: Foundry → Purview"] --> S7c
    S4i["🔵 S4: AI Governance"] --> S7c
    S6i["🟠 S6: Agent Security"] --> S7c
  end

  S7c["⚫ S7: Security &\nGovernance"]

  subgraph outbound["S7 ENABLES"]
    direction TB
    S3o["🟡 S3: Compliant modernization"]
    S4o["🔵 S4: Production AI deploys"]
    S2o["🟣 S2: SRE Agent autonomy"]
  end

  S7c --> S3o
  S7c --> S4o
  S7c --> S2o

  style S7c fill:#e0e0e0,stroke:#1B1B1B,stroke-width:3px,color:#000
  style S1i fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
  style S2i fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style S4i fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S6i fill:#ffe5cc,stroke:#FF8C00,stroke-width:2px,color:#000
  style S3o fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
  style S4o fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
  style S2o fill:#e8d5f5,stroke:#8661C5,stroke-width:2px,color:#000
  style inbound fill:none,stroke:#999,stroke-dasharray:5 5
  style outbound fill:none,stroke:#999,stroke-dasharray:5 5
```

| From | To S7 | Dependency |
|------|-------|------------|
| S1 | S7 | GHAS adoption from GitHub platform enables security integration |
| S2 | S7 | Foundry adoption triggers Purview + Content Safety needs |
| S4 | S7 | AI Apps require AI governance and content safety |
| S6 | S7 | Agentic workflows require security governance for autonomous operations |

| From S7 | To | Enablement |
|---------|-----|------------|
| S7 | S3 | Security posture enables compliant app modernization |
| S7 | S4 | AI governance enables production AI deployments |
| S7 | S2 | Secure foundation enables SRE Agent autonomy |

---

## 5.7.8 Pricing Reference

| Product | SKU | Price | Billing |
|---------|-----|-------|---------|
| GHAS | Per committer | $49/mo | Active committers (90 days) |
| Defender for Cloud (CSPM) | Plan 2 | ~$15/server/mo | Per resource |
| Purview | Data Map | Variable | Per asset scanned |
| Content Safety | API calls | $1/1,000 requests | Usage-based |

---

## 5.7.9 Azure Service Rings for S7

Ring classification guides which security services can be used in constrained, sovereign, or standard enterprise environments without triggering regional availability reviews.

```mermaid
flowchart LR
    subgraph Ring0["Ring 0 — Foundational"]
        R0A["Azure Active Directory\n(Entra ID)"]
    end

    subgraph Ring1["Ring 1 — Mainstream"]
        R1A["GHAS\nCodeQL, Secrets, Dependabot"]
        R1B["GHAzDO"]
        R1C["Defender for Cloud CSPM"]
        R1D["Defender for Containers"]
        R1E["Defender for APIs"]
        R1F["Purview Core Catalog"]
        R1G["GHAS + Defender Integration"]
    end

    subgraph Ring2["Ring 2 — Specialized (Validate Region)"]
        R2A["Azure AI\nContent Safety"]
        R2B["Purview DLP /\nSensitivity Labels (advanced)"]
    end

    Ring0 --- Ring1 --- Ring2

    style Ring0 fill:#d4edda,stroke:#107C10,color:#000
    style Ring1 fill:#cce5ff,stroke:#0078D4,color:#000
    style Ring2 fill:#fff3cd,stroke:#FFB900,color:#000
```

| Service | Ring | Production Guidance |
|---------|------|--------------------|
| **GHAS (CodeQL, Secret Scanning, Dependabot)** | Ring 1 (Mainstream) | Available in all mainstream environments; no regional check needed |
| **GitHub Advanced Security for ADO (GHAzDO)** | Ring 1 (Mainstream) | Available wherever Azure DevOps is; confirm GHEC + ADO co-existence policy |
| **Microsoft Defender for Cloud (CSPM)** | Ring 1 (Mainstream) | Standard security posture globally available |
| **Microsoft Defender for Containers** | Ring 1 (Mainstream) | Runtime container protection broadly available in all mainstream regions |
| **Microsoft Defender for APIs** | Ring 1 (Mainstream) | API protection available in mainstream regions; validate APIM integration |
| **Microsoft Purview (Data Map / Catalog)** | Ring 1–2 (varies by feature) | Core catalog Ring 1; advanced DLP and sensitivity label features Ring 2 — validate per region |
| **Azure AI Content Safety** | Ring 2 (Specialized) | Regional availability check required before production commit |
| **GHAS + Defender Integration** | Ring 1 (Mainstream) | The full code-to-cloud security story is Ring 1 end-to-end |

> **Constrained/Sovereign Deployment Guidance for S7:**
>
> - **Ring 0–1 security baseline (safe everywhere):** GHAS + Defender CSPM + GHAS+Defender Integration — delivers the complete code-to-cloud security story without any Ring 2 services.
> - **Ring 2 additions (validate regional availability):** Azure AI Content Safety, advanced Purview DLP features, sensitivity labels.
> - **Recommended sequencing for constrained environments:** Prioritize Ring 0–1 security baseline first; add Ring 2 AI governance capabilities as target regions reach maturity.

---

## 5.7.10 Competitive Security Differentiator Table

| Capability | Microsoft (S7) | AWS | GCP |
|------------|---------------|-----|-----|
| **Code Security (SAST/SCA)** | GHAS: CodeQL + Secret Scanning + Dependabot — unified, Ring 1 | CodeGuru Reviewer + Inspector (fragmented, separate products) | Artifact Analysis (limited scope, no secrets scanning) |
| **Cloud Security Posture** | Defender for Cloud CSPM (Ring 1) | AWS Security Hub + GuardDuty (separate billing, separate config) | Security Command Center (GCP-native workloads only) |
| **Code-to-Cloud Visibility** | ✅ GHAS + Defender deep native integration (unique) | ❌ No equivalent native bridge between code and cloud security | ❌ No equivalent native bridge |
| **AI App Governance** | ✅ Purview + Content Safety + XPIA protection (Foundry-native) | Bedrock Guardrails (model-level prompt/response filtering only) | Vertex AI Safety (response filtering only, limited scope) |
| **XPIA Attack Protection** | ✅ Built into Foundry Agent Service by default | ❌ Not available | ❌ Not available |
| **Compliance Certifications** | 90+ (HIPAA, FedRAMP High, GDPR, ISO 27001, SOC 2) | ~100 compliance offerings | ~100 compliance offerings |
| **DevSecOps Integration** | GitHub-native: GHAS → Copilot Autofix → PR security review | CodePipeline + Inspector (non-native developer flow) | Cloud Build + Security Command Center (non-native) |

---

## 5.7.11 GHAS + Defender: The Code-to-Cloud Security Moat

```mermaid
flowchart LR
    Commit["Code Commit\n(GitHub)"] --> Scan["GHAS Scan\nCodeQL, Secrets, Deps"]
    Scan --> Autofix["Copilot Autofix\nSuggestion in PR"]
    Autofix --> SecurityPR["PR Security Review\n(human / bot)"]
    SecurityPR --> Merge["Merge to main"]
    Merge --> CSPM["Defender CSPM\nAlert Correlation"]
    CSPM --> Dashboard["Unified Security\nDashboard"]

    style Commit fill:#e0e0e0,stroke:#555,color:#000
    style Dashboard fill:#d4edda,stroke:#107C10,stroke-width:2px,color:#000
    style CSPM fill:#cce5ff,stroke:#0078D4,stroke-width:2px,color:#000
    style Autofix fill:#fff3cd,stroke:#FFB900,stroke-width:2px,color:#000
```

> **Microsoft is the only cloud provider** that integrates developer-side security (GHAS: static analysis, secret scanning, dependency review) with cloud security posture management (Defender CSPM) through a **native, first-party integration** — available on Ring 1 infrastructure globally.
>
> - **AWS** requires combining CodeGuru + Inspector + Security Hub + GuardDuty: four separate products with separate billing, separate consoles, and no unified developer-to-cloud alert correlation.
> - **GCP** requires Artifact Analysis + Security Command Center + Binary Authorization: three separate products with no unified code-to-cloud story for developer workflows.
> - **Microsoft** delivers a single causal chain:
>   **Code commit → GHAS scan → Copilot Autofix suggestion → Defender CSPM alert correlation → unified dashboard** — all on Ring 1, all under a single Entra ID identity plane.
>
> This integration is the reason GHAS + Defender is the **lowest-friction path to a DevSecOps L3/L4 maturity jump** for any account already on GHEC.

---

## 5.7.12 Foundry AI Governance vs AWS Bedrock Guardrails

| Capability | Microsoft (Purview + Content Safety + Foundry) | AWS (Bedrock Guardrails) | GCP (Vertex AI Safety) |
|------------|-----------------------------------------------|--------------------------|------------------------|
| **Scope** | Full data estate: files, databases, AI prompts, and outputs | Model-level prompt/response filtering only | Response content filtering only |
| **XPIA Protection** | ✅ Built-in for all Foundry agents | ❌ Not available | ❌ Not available |
| **Data Lineage** | ✅ Purview data catalog + full lineage tracking | ❌ Not available | ❌ Not available |
| **Compliance Mapping** | ✅ Purview Compliance Manager with regulatory framework mapping | ⚠️ AWS Config (infrastructure-focused, not AI-specific) | ⚠️ Security Command Center (infrastructure-focused) |
| **Sensitivity Classification** | ✅ Purview information protection labels (Ring 1) | ❌ No equivalent for AI data | ❌ No equivalent for AI data |
| **Ring Availability** | Core Purview: Ring 1; advanced DLP: Ring 2 | Mainstream (Bedrock-native) | Mainstream (Vertex-native) |

---

## 5.7.13 Security Motion by Ring Constraint

Use this table to recommend the appropriate security motion based on a customer's deployment ring constraints (sovereign cloud, regulated region, standard enterprise).

```mermaid
flowchart TD
    Q1{"Constrained or\nSovereign Cloud?"}
    Q1 -->|Yes| Ring01["Ring 0–1 Security Baseline\nGHAS + Defender CSPM +\nDefender for Containers"]
    Q1 -->|No| Q2{"Regulated\nEnterprise?"}
    Q2 -->|Yes| Regulated["Full DevSecOps + Validate Ring 2\nGHAS + Defender + Purview (R1)\n+ Content Safety (confirm region)"]
    Q2 -->|No| Q3{"Foundry User\nwithout Purview?"}
    Q3 -->|Yes| AIGov["AI Governance layer\nPurview + Content Safety\n+ XPIA via Foundry"]
    Q3 -->|No| Full["Standard Enterprise\nFull DevSecOps + AI Governance\nGHAS + Defender + Purview +\nContent Safety + XPIA (Foundry)"]

    style Ring01 fill:#d4edda,stroke:#107C10,color:#000
    style Regulated fill:#cce5ff,stroke:#0078D4,color:#000
    style AIGov fill:#fff3cd,stroke:#FFB900,color:#000
    style Full fill:#e0e0e0,stroke:#1B1B1B,stroke-width:2px,color:#000
```

| Deployment Profile | Primary Motion | Ring Focus | Recommended Products |
|--------------------|----------------|-----------|---------------------|
| **Constrained / Sovereign** | Ring 0–1 security baseline only | Ring 0–1 | GHAS + Defender CSPM + Defender for Containers |
| **Regulated Enterprise** | Full DevSecOps; validate Ring 2 before AI governance | Ring 0–1 core + Ring 2 optional | GHAS + Defender + Purview (Ring 1 features) + Content Safety (confirm region) |
| **Standard Enterprise** | Full DevSecOps + AI Governance | Ring 0–2 | GHAS + Defender + Purview + Content Safety + XPIA (via Foundry) |
| **Foundry Without Governance** | AI Governance layer | Ring 1 base + Ring 2 additions | Purview + Content Safety + XPIA protection (Foundry-native) |

---

> **Navigation:** [← S6: Agentic Activation](./s6-agentic-activation.md) | [Strategy Matrix →](./03-strategy-matrix.md)
