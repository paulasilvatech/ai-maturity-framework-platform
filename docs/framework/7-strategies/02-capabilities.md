# Chapter 2 — 28 Capabilities Reference

> **Navigation:** [← Overview](./01-overview.md) | [S1: GitHub Migration →](./s1-github-migration.md)

---

## Table of Contents

- [4.1 Pillar 1: Developer Productivity](#41-pillar-1-developer-productivity-8-capabilities)
- [4.2 Pillar 2: DevOps Lifecycle](#42-pillar-2-devops-lifecycle-10-capabilities)
- [4.3 Pillar 3: Application Platform](#43-pillar-3-application-platform-10-capabilities)
- [Capability Weights Overview](#capability-weights-overview)
- [Platform Engineering (PE) Coverage](#platform-engineering-pe-coverage)

---

## 4.1 Pillar 1: Developer Productivity (8 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 1.1 | [PE] AI Coding Assistants & Copilot Adoption | **3** | 0.5 | GHCP Business/Enterprise, PRU, Agent HQ |
| 1.2 | [PE] Development Environment Standardization | 2 | 1.0 | Codespaces, Dev Containers, Dev Box |
| 1.3 | Code Review Automation & Quality | 2 | — | GHAS, Copilot Autofix, Actions |
| 1.4 | Testing & Test Generation | 2 | — | Actions, Azure Load Testing, Copilot |
| 1.5 | [PE] Knowledge Management & Documentation | 2 | 0.8 | GitHub Models, AI Search, Copilot Chat |
| 1.6 | [PE] Developer Experience & Cognitive Load | **3** | 1.0 | GHCP Enterprise, Copilot Extensions |
| 1.7 | [PE] Onboarding & Time to Productivity | 2 | 0.9 | Codespaces, Templates, Copilot |
| 1.8 | Code Quality Metrics & Technical Debt | 2 | — | GHAS, SonarQube, Copilot refactoring |

## 4.2 Pillar 2: DevOps Lifecycle (10 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 2.1 | [PE] CI/CD Pipeline Automation | **3** | 0.8 | Actions, Azure Pipelines, GitOps |
| 2.2 | Test Automation & Quality Gates | **3** | — | Actions, Test Plans, Chaos Studio |
| 2.3 | [PE] Security Scanning & Compliance | **3** | 0.6 | GHAS, GHAzDO, Defender CSPM |
| 2.4 | [PE] Release Management & Deployment | **3** | 0.7 | Actions, Deployment Slots, Feature Flags |
| 2.5 | Observability & Monitoring | 2 | — | Azure Monitor, App Insights, Prometheus |
| 2.6 | Incident Response & Management | 2 | — | Issues, Logic Apps, SRE Agent |
| 2.7 | [PE] Infrastructure as Code & Automation | 2 | 0.9 | Terraform, Bicep, GitOps workflows |
| 2.8 | DORA Metrics & Performance | 2 | — | GitHub Insights, DevOps Analytics |
| 2.9 | [PE] Agentic DevOps & SRE Automation | 2 | 1.0 | SRE Agent, Agent HQ, Foundry Agents |
| 2.10 | Deployment Frequency & Velocity | 2 | — | Actions, Feature Flags, Continuous Deployment |

## 4.3 Pillar 3: Application Platform (10 Capabilities)

| ID | Capability | Weight | PE Weight | Products Involved |
|----|------------|--------|-----------|-------------------|
| 3.1 | Cloud Architecture & Infrastructure | 2 | — | AKS, ARO, Container Apps, Arc |
| 3.2 | [PE] Platform Engineering & IDP | **3** | 1.0 | RHDH, Backstage, Golden Paths |
| 3.3 | [PE] AI/ML Operations (MLOps) | **3** | 0.6 | Azure ML, AI Foundry, Model Registry |
| 3.4 | [PE] Model Evaluation & AI Safety | **3** | 0.5 | AI Foundry Evaluation, Content Safety |
| 3.5 | RAG Systems & Knowledge Retrieval | 2 | — | AI Search, Cosmos DB, OpenAI |
| 3.6 | [PE] AI Agents & Orchestration | **3** | 0.8 | Foundry Agent Service, Semantic Kernel |
| 3.7 | Data Management & Governance | 2 | — | Purview, Fabric, Data Catalog |
| 3.8 | [PE] API Management & Service Mesh | 2 | 0.6 | APIM, Istio, Service Mesh |
| 3.9 | Disaster Recovery & Business Continuity | 2 | — | Site Recovery, Traffic Manager |
| 3.10 | [PE] Cost Optimization & FinOps | 2 | 0.4 | Cost Management, Advisor, AI optimization |

> ℹ️ **[PE]** = Platform Engineering relevance — these capabilities determine Three Horizons readiness.

---

## Capability Weights Overview

Weight 3 = High priority; Weight 2 = Standard priority. Only 8 of 28 capabilities carry weight 3.

```mermaid
flowchart LR
    subgraph P1["P1: Developer Productivity"]
        C11["1.1 AI Coding\n⚖️ Weight 3"]
        C12["1.2 Dev Env\n⚖️ Weight 2"]
        C13["1.3 Code Review\n⚖️ Weight 2"]
        C14["1.4 Testing\n⚖️ Weight 2"]
        C15["1.5 Knowledge\n⚖️ Weight 2"]
        C16["1.6 Dev Experience\n⚖️ Weight 3"]
        C17["1.7 Onboarding\n⚖️ Weight 2"]
        C18["1.8 Code Quality\n⚖️ Weight 2"]
    end
    subgraph P2["P2: DevOps Lifecycle"]
        C21["2.1 CI/CD\n⚖️ Weight 3"]
        C22["2.2 Test Automation\n⚖️ Weight 3"]
        C23["2.3 Security\n⚖️ Weight 3"]
        C24["2.4 Release Mgmt\n⚖️ Weight 3"]
        C25["2.5 Observability\n⚖️ Weight 2"]
        C26["2.6 Incident Resp.\n⚖️ Weight 2"]
        C27["2.7 IaC\n⚖️ Weight 2"]
        C28["2.8 DORA Metrics\n⚖️ Weight 2"]
        C29["2.9 Agentic DevOps\n⚖️ Weight 2"]
        C210["2.10 Deploy Velocity\n⚖️ Weight 2"]
    end
    subgraph P3["P3: App Platform"]
        C31["3.1 Cloud Arch.\n⚖️ Weight 2"]
        C32["3.2 Platform Eng.\n⚖️ Weight 3"]
        C33["3.3 MLOps\n⚖️ Weight 3"]
        C34["3.4 AI Safety\n⚖️ Weight 3"]
        C35["3.5 RAG Systems\n⚖️ Weight 2"]
        C36["3.6 AI Agents\n⚖️ Weight 3"]
        C37["3.7 Data Gov.\n⚖️ Weight 2"]
        C38["3.8 API Mgmt\n⚖️ Weight 2"]
        C39["3.9 DR/BC\n⚖️ Weight 2"]
        C310["3.10 FinOps\n⚖️ Weight 2"]
    end

    style P1 fill:#cce5ff,stroke:#0078D4,color:#000
    style P2 fill:#d4edda,stroke:#107C10,color:#000
    style P3 fill:#e8d5f5,stroke:#8661C5,color:#000
    style C11 fill:#fff3cd,stroke:#FFB900,color:#000
    style C16 fill:#fff3cd,stroke:#FFB900,color:#000
    style C21 fill:#fff3cd,stroke:#FFB900,color:#000
    style C22 fill:#fff3cd,stroke:#FFB900,color:#000
    style C23 fill:#fff3cd,stroke:#FFB900,color:#000
    style C24 fill:#fff3cd,stroke:#FFB900,color:#000
    style C32 fill:#fff3cd,stroke:#FFB900,color:#000
    style C33 fill:#fff3cd,stroke:#FFB900,color:#000
    style C34 fill:#fff3cd,stroke:#FFB900,color:#000
    style C36 fill:#fff3cd,stroke:#FFB900,color:#000
```

---

## Platform Engineering (PE) Coverage

Capabilities marked **[PE]** are specifically relevant to the Three Horizons Platform Engineering motion (S3). They determine IDP readiness, Golden Paths adoption, and agentic DevOps eligibility.

```mermaid
flowchart TD
    subgraph P1PE["P1 — PE Capabilities"]
        direction LR
        PE11["1.1 AI Coding\nPE Weight: 0.5"]
        PE12["1.2 Dev Environment\nPE Weight: 1.0"]
        PE15["1.5 Knowledge Mgmt\nPE Weight: 0.8"]
        PE16["1.6 Dev Experience\nPE Weight: 1.0"]
        PE17["1.7 Onboarding\nPE Weight: 0.9"]
    end
    subgraph P2PE["P2 — PE Capabilities"]
        direction LR
        PE21["2.1 CI/CD Automation\nPE Weight: 0.8"]
        PE23["2.3 Security Scanning\nPE Weight: 0.6"]
        PE24["2.4 Release Mgmt\nPE Weight: 0.7"]
        PE27["2.7 IaC Automation\nPE Weight: 0.9"]
        PE29["2.9 Agentic DevOps\nPE Weight: 1.0"]
    end
    subgraph P3PE["P3 — PE Capabilities"]
        direction LR
        PE32["3.2 Platform Eng. & IDP\nPE Weight: 1.0"]
        PE33["3.3 MLOps\nPE Weight: 0.6"]
        PE34["3.4 AI Safety\nPE Weight: 0.5"]
        PE36["3.6 AI Agents\nPE Weight: 0.8"]
        PE38["3.8 API Mgmt\nPE Weight: 0.6"]
        PE310["3.10 FinOps\nPE Weight: 0.4"]
    end

    style P1PE fill:#cce5ff,stroke:#0078D4,color:#000
    style P2PE fill:#d4edda,stroke:#107C10,color:#000
    style P3PE fill:#e8d5f5,stroke:#8661C5,color:#000
```

---

> **Navigation:** [← Overview](./01-overview.md) | [S1: GitHub Migration →](./s1-github-migration.md)
