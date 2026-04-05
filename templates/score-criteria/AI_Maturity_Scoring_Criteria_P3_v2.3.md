# AI Maturity Scoring Criteria — Pillar 3: Application Platform v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Scoring_Criteria_P3_v2.3 |
| **Type** | Detailed Scoring Criteria |
| **Pillar** | P3 — Application Platform |
| **Capabilities** | 10 (C3.1 – C3.10) |
| **Version** | v2.3 |

---

## Overview

Detailed maturity level definitions (L0–L4) for each of the 10 capabilities in Pillar 3: Application Platform. Covers cloud architecture, platform engineering, AI/ML operations, and advanced AI capabilities.

---

## C3.1 — Cloud Architecture & Infrastructure

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | On-premises only. No cloud adoption. Monolithic architecture. | No cloud |
| **L1** | 1 | Lift-and-shift to cloud. Basic IaaS adoption. Single-region deployment. | Basic IaaS, single region |
| **L2** | 2 | Cloud-native services (PaaS). Containerized workloads (AKS/ARO). Multi-environment architecture. | Containers, PaaS adoption |
| **L3** | 3 | Microservices architecture. Multi-region deployment. Service mesh. Landing zones implemented. | Microservices, multi-region |
| **L4** | 4 | AI-optimized architecture. Serverless and event-driven. Auto-scaling with ML predictions. Multi-cloud capable. | AI-optimized, auto-scaling |

---

## C3.2 — Platform Engineering & Internal Developer Portal (IDP)

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No platform team. Tickets required for all infrastructure requests. No self-service. | No platform, ticket-driven |
| **L1** | 1 | Emerging platform team. Basic automation scripts shared. Initial golden path discussions. | Basic automation, team forming |
| **L2** | 2 | IDP exists (RHDH or equivalent). Basic golden paths (3-5 templates). Software catalog in place. 50%+ teams onboarded. | IDP operational, 3-5 golden paths |
| **L3** | 3 | Comprehensive IDP with 10+ golden paths. TechDocs integrated. Self-service provisioning <15 minutes. 80%+ adoption. Product mindset. | 10+ golden paths, <15min, 80%+ adoption |
| **L4** | 4 | AI-enhanced IDP. Intelligent recommendations. Natural language self-service. Proactive platform optimization. 95%+ adoption. | AI-enhanced, 95%+ adoption |

---

## C3.3 — AI/ML Operations (MLOps)

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No ML/AI development practices. No model lifecycle management. | No MLOps |
| **L1** | 1 | Ad-hoc ML experiments. Manual model deployment. No versioning or monitoring. | Ad-hoc experiments |
| **L2** | 2 | ML pipelines established. Model registry in use. Basic A/B testing. Azure AI Foundry or equivalent adopted. | ML pipelines, model registry |
| **L3** | 3 | Automated ML pipelines with CI/CD. Model monitoring and drift detection. Feature stores. Automated retraining triggers. | Automated pipelines, drift detection |
| **L4** | 4 | Autonomous MLOps. AI agents manage model lifecycle. Self-optimizing models. Continuous experimentation. AutoML at scale. | Autonomous MLOps, self-optimizing |

---

## C3.4 — Model Evaluation & AI Safety

**Weight:** 3 (High) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No AI safety practices. No evaluation framework. No responsible AI policies. | No safety practices |
| **L1** | 1 | Basic model evaluation (accuracy, performance). Initial responsible AI awareness. | Basic evaluation |
| **L2** | 2 | Comprehensive evaluation (fairness, bias, toxicity). Azure AI Content Safety adopted. Red teaming for critical models. | Content Safety, red teaming |
| **L3** | 3 | Automated evaluation pipelines. Continuous safety monitoring. AI Red Teaming Agent. Compliance frameworks integrated. | Automated evaluation, continuous monitoring |
| **L4** | 4 | Autonomous AI safety. Self-correcting models. Proactive bias detection and mitigation. Industry-leading responsible AI practices. | Autonomous safety, self-correcting |

---

## C3.5 — RAG Systems & Knowledge Retrieval

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No knowledge retrieval systems. No enterprise search. | No RAG |
| **L1** | 1 | Basic keyword search. Simple document retrieval. No vector search. | Basic search |
| **L2** | 2 | RAG patterns implemented. Vector search (Azure AI Search). Document chunking and embedding. Basic retrieval pipelines. | RAG implemented, vector search |
| **L3** | 3 | Advanced RAG with hybrid search. Multi-modal retrieval. Context-aware chunking. Retrieval quality metrics tracked. | Advanced RAG, quality metrics |
| **L4** | 4 | Autonomous RAG optimization. Self-improving retrieval. Agentic RAG with multi-step reasoning. Enterprise-wide knowledge graph. | Autonomous RAG, knowledge graph |

---

## C3.6 — AI Agents & Orchestration

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No AI agents. No automation beyond basic scripts. | No agents |
| **L1** | 1 | Simple chatbots or single-purpose AI assistants. No orchestration. | Basic chatbots |
| **L2** | 2 | Function-calling agents with tool use. Foundry Agent Service or equivalent. Basic multi-step workflows. | Function-calling agents, tool use |
| **L3** | 3 | Multi-agent systems. Semantic Kernel or AutoGen orchestration. Agents collaborate on complex tasks. Human-in-the-loop governance. | Multi-agent, orchestration frameworks |
| **L4** | 4 | Autonomous multi-agent systems. Self-organizing agent teams. Minimal human intervention. Agents design and deploy other agents. | Autonomous multi-agent, self-organizing |

---

## C3.7 — Data Management & Governance

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No data governance. Uncontrolled data sprawl. No data catalog. | No governance |
| **L1** | 1 | Basic data policies. Some data classification. Initial catalog efforts. | Basic policies |
| **L2** | 2 | Microsoft Purview or equivalent. Data classification and labeling. Access controls enforced. Data lineage for critical sources. | Purview, classification, lineage |
| **L3** | 3 | Comprehensive data catalog. Automated data quality checks. Privacy and compliance automated. Cross-domain data sharing policies. | Automated quality, compliance |
| **L4** | 4 | AI-managed data governance. Intelligent data discovery. Autonomous compliance enforcement. Self-organizing data domains. | AI-managed, autonomous compliance |

---

## C3.8 — API Management & Service Mesh

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No API management. Direct service-to-service calls. No service mesh. | No API management |
| **L1** | 1 | Basic API gateway. Some API documentation. No service mesh. | Basic gateway |
| **L2** | 2 | API Management platform (Azure APIM or equivalent). API versioning and lifecycle. Service mesh for critical services. | APIM, service mesh |
| **L3** | 3 | Comprehensive API platform with developer portal. Rate limiting, caching, analytics. Full service mesh. API-first design adopted. | Full API platform, API-first |
| **L4** | 4 | AI-optimized APIs. Autonomous traffic management. Self-documenting APIs. Intelligent rate limiting and caching. | AI-optimized, autonomous management |

---

## C3.9 — Disaster Recovery & Business Continuity

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No DR plan. No backups. No recovery testing. | No DR |
| **L1** | 1 | Basic backup strategy. DR plan documented but untested. RPO >24 hours. | Basic backups, RPO >24h |
| **L2** | 2 | Automated backups. Active-passive DR. Regular DR testing (quarterly). RPO <4 hours. RTO <8 hours. | RPO <4h, RTO <8h, quarterly testing |
| **L3** | 3 | Active-active multi-region. Automated failover. Monthly DR testing. RPO <1 hour. RTO <1 hour. | Multi-region, RPO <1h, RTO <1h |
| **L4** | 4 | Self-healing architecture. Autonomous DR with AI-managed failover. Continuous DR validation. RPO <5 minutes. RTO <5 minutes. | Self-healing, RPO <5min, RTO <5min |

---

## C3.10 — Cost Optimization & FinOps

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No cost visibility. No FinOps practices. Unexpected cloud bills. | No cost tracking |
| **L1** | 1 | Basic cost dashboards. Some tagging standards. Reactive cost management. | Basic dashboards |
| **L2** | 2 | FinOps team or practice. Cost allocation by team/service. Budget alerts. Reserved instances. Cost optimization reviews. | FinOps practice, allocation, RI |
| **L3** | 3 | Automated cost optimization. Intelligent scaling. Cost anomaly detection. Showback/chargeback implemented. Unit economics tracked. | Automated optimization, chargeback |
| **L4** | 4 | AI-driven FinOps. Autonomous cost optimization. Predictive spending models. Self-adjusting resource allocation. | AI-driven, autonomous optimization |

---

*For the machine-readable version of these criteria, see `docs/framework/scoring-criteria.json`.*
