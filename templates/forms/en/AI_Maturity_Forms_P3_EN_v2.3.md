---
title: "AI Maturity Assessment — Pillar 3: Application Platform"
description: "Client-facing assessment form covering 10 capabilities in Application Platform, plus S2/S4 strategy trigger questions"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pillar-3", "application-platform", "forms", "en"]
---

# AI Maturity Assessment — Pillar 3: Application Platform

> Discovery form for Pillar 3 (P3) of the AI Maturity Framework, covering cloud architecture, platform engineering, MLOps, data governance, and strategy trigger assessments for S2 and S4.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Added S2/S4 strategy trigger sections, XPIA and agent platform questions |
| 2.0.0 | 2025-10-15 | Paula Silva | Initial structured form with L0–L4 maturity levels |

## Table of Contents

- [1. Respondent Information](#1-respondent-information)
- [2. Instructions](#2-instructions)
- [3. Capability 3.1 — Cloud Architecture and Infrastructure](#3-capability-31--cloud-architecture-and-infrastructure)
- [4. Capability 3.2 — Platform Engineering and IDP](#4-capability-32--platform-engineering-and-idp)
- [5. Capability 3.3 — AI/ML Operations (MLOps)](#5-capability-33--aiml-operations-mlops)
- [6. Capability 3.4 — Data Management and Governance](#6-capability-34--data-management-and-governance)
- [7. Section 3.11 — Agent Orchestration and SRE Readiness (S2 Trigger)](#7-section-311--agent-orchestration-and-sre-readiness-s2-trigger)
- [8. Section 3.12 — AI Apps and Foundry Readiness (S4 Trigger)](#8-section-312--ai-apps-and-foundry-readiness-s4-trigger)

---

## 1. Respondent Information

| Field | Response |
|-------|----------|
| **Company Name** | |
| **Respondent Name** | |
| **Role / Position** | |
| **Date** | |

---

## 2. Instructions

- For each question, select the option that best describes your current state.
- Fields marked with **\*** are **MANDATORY** — you must provide the requested information.
- Be specific with metrics and quantities when requested.

**Maturity Level Reference:**

| Level | Name | Description |
|-------|------|-------------|
| **L0** | Traditional | Manual processes, no AI tools, siloed teams |
| **L1** | AI-Assisted | Pilots underway (<20% adoption), basic automation |
| **L2** | AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| **L3** | AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| **L4** | Agentic | Full integration (90%+), multi-agent, self-healing |

---

## 3. Capability 3.1 — Cloud Architecture and Infrastructure

### Q1. How mature is your cloud architecture?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the cloud providers and architecture pattern:**

> _Response:_

### Q2. What percentage of applications are containerized?

| ☐ 0% | ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% |
|-------|--------|----------|----------|--------|

**\* Inform the exact number of containerized apps vs total:**

> _Response:_

### Q3. Is Kubernetes used for orchestration?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List Kubernetes platforms (AKS, EKS, GKE, etc.) and cluster count:**

> _Response:_

### Q4. How is infrastructure managed?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* List IaC tools and percentage of infrastructure as code:**

> _Response:_

---

## 4. Capability 3.2 — Platform Engineering and IDP

### Q5. Do you have an Internal Developer Platform (IDP)?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* Describe the IDP tools (Backstage, Port, etc.) and capabilities:**

> _Response:_

### Q6. Are golden paths defined for common scenarios?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the golden paths/templates available:**

> _Response:_

### Q7. How do developers provision resources?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the self-service provisioning process:**

> _Response:_

### Q8. What is the platform adoption rate?

| ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% | ☐ >90% |
|---------|----------|----------|--------|--------|

**\* Inform the exact number of teams using the platform:**

> _Response:_

---

## 5. Capability 3.3 — AI/ML Operations (MLOps)

### Q9. How mature are your MLOps practices?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the ML platforms and tools used:**

> _Response:_

### Q10. Are ML models versioned and tracked?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List model registry tools and number of models in production:**

> _Response:_

### Q11. How is model performance monitored?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe monitoring tools and metrics tracked:**

> _Response:_

### Q12. Are AI agents used in operations?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* Describe AI agent use cases and tools:**

> _Response:_

### Q12b. Which AI model and agent platform is currently in use or being evaluated?

| ☐ Azure AI Foundry (Foundry Agent Service) | ☐ AWS Bedrock / Bedrock AgentCore | ☐ Google Vertex AI / Agent Builder | ☐ OpenAI direct API | ☐ Hugging Face / open-source only | ☐ None / not yet evaluated |
|--------------------------------------------|----------------------------------|-----------------------------------|--------------------|---------------------------------|---------------------------|

**\* If multiple, describe the primary platform and use cases per platform:**

> _Response:_

### Q12c. Is XPIA (Cross-Prompt Injection Attack) protection or equivalent AI content safety enabled?

*(e.g., Azure AI Content Safety, guardrails, prompt filtering)*

| ☐ Yes — fully enabled | ☐ Partial — some workloads | ☐ No | ☐ Planned |
|----------------------|---------------------------|------|-----------|

**\* Describe the content safety / prompt protection tools and scope:**

> _Response:_

---

## 6. Capability 3.4 — Data Management and Governance

### Q13. How is data governance implemented?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe governance tools and policies:**

> _Response:_

### Q14. Are data quality checks automated?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List data quality tools and check frequency:**

> _Response:_

### Q15. Is data lineage tracked?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List lineage tools (Purview, DataHub, etc.):**

> _Response:_

### Q16. How is data access controlled?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe access control mechanisms and audit processes:**

> _Response:_

---

## 7. Section 3.11 — Agent Orchestration and SRE Readiness (S2 Trigger)

> This section captures data required to evaluate **Strategy S2 (GitHub + Azure AI Foundry + SRE Agent)** applicability and size the Foundry opportunity.

### Q17. Are AI agents orchestrated and running in production today?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | No AI agents deployed; all operations are manual |
| ☐ L1 — AI-Assisted | Agents in pilot/POC; not yet in production workloads |
| ☐ L2 — AI-Enhanced | Agents running in production for specific use cases; human oversight required |
| ☐ L3 — AI-Optimized | Agents orchestrated across multiple workflows; measured and monitored |
| ☐ L4 — Agentic | Multi-agent systems operating autonomously; self-healing and self-optimizing |

**\* Describe the production agent use cases, platforms, and task domains:**

> _Response:_

### Q18. How is agent state and session persistence managed?

| ☐ Azure Cosmos DB | ☐ AWS DynamoDB | ☐ Google Datastore / Spanner | ☐ Relational DB (Postgres, SQL Server) | ☐ In-memory only (no persistence) | ☐ Not applicable |
|-------------------|----------------|-----------------------------|-----------------------------------------|-------------------------------------|-------------------|

**\* Describe the state management approach and BCDR coverage:**

> _Response:_

### Q19. Is AIOps or SRE automation used for incident response?

*(Autonomous detection, triage, and remediation of production incidents)*

| ☐ Yes — fully automated remediation | ☐ Partial — automated detection; manual remediation | ☐ No | ☐ Planned within 12 months |
|--------------------------------------|-----------------------------------------------------|------|---------------------------|

**\* Describe the SRE / AIOps tools in use and the types of incidents handled automatically:**

> _Response:_

### Q20. What is the primary tool for AI agent tracing and observability in production?

| ☐ Azure Application Insights + Azure Monitor | ☐ AWS CloudWatch + X-Ray | ☐ Google Cloud Trace + Cloud Ops Suite | ☐ Datadog / Dynatrace / New Relic | ☐ Custom OpenTelemetry pipeline | ☐ No distributed tracing |
|----------------------------------------------|--------------------------|----------------------------------------|-----------------------------------|---------------------------------|--------------------------|

**\* Describe the tracing scope (which agents / services are instrumented) and SLA visibility:**

> _Response:_

### Q21. Is a unified identity layer (e.g., Microsoft Entra) used across AI agents, dev tools, and cloud resources?

| ☐ Yes — single identity platform | ☐ Partial — some layers federated | ☐ No — separate identity per platform | ☐ Unknown / not yet assessed |
|----------------------------------|-----------------------------------|---------------------------------------|------------------------------|

**\* Describe which identity platforms are in use per layer (code, CI/CD, cloud, agents):**

> _Response:_

---

## 8. Section 3.12 — AI Apps and Foundry Readiness (S4 Trigger)

> This section captures data required to evaluate **Strategy S4 (AI Apps Development)** applicability and size the Foundry opportunity.

### Q17. Which AI Apps motions are in scope for your organization?

| ☐ BUILD — net-new AI applications on AKS + Foundry | ☐ MODERNIZE — adding AI capabilities to existing apps | ☐ INTEGRATE — connecting enterprise systems via AI agents | ☐ None currently planned |
|----------------------------------------------------|-------------------------------------------------------|----------------------------------------------------------|--------------------------|

**\* Describe the primary AI use case and target user group:**

> _Response:_

### Q18. Which foundation models or model families are under evaluation or in use?

| ☐ GPT-4o / o1 (Azure OpenAI) | ☐ Open-source (Llama, Mistral, Phi) | ☐ Gemini (GCP) | ☐ Bedrock models (AWS) | ☐ Not yet evaluated |
|-------------------------------|--------------------------------------|-----------------|----------------------|---------------------|

**\* List model names, versions, and deployment regions:**

> _Response:_

### Q19. How is AI application state management (conversation history, vector search) handled?

| ☐ Cosmos DB (native vector + session state) | ☐ Separate vector DB (Pinecone, Weaviate, etc.) | ☐ Redis / in-memory cache | ☐ Not yet defined |
|----------------------------------------------|--------------------------------------------------|--------------------------|-------------------|

**\* Describe current or planned state management architecture and multi-region strategy:**

> _Response:_

### Q20. Is AI Safety / Content Safety tooling in place for AI applications in production?

| ☐ Yes — Azure AI Content Safety + XPIA protection | ☐ Yes — custom filters only | ☐ Partial | ☐ No | ☐ Planned |
|----------------------------------------------------|----------------------------|-----------|------|-----------|

**\* Describe guardrail approach and responsible AI review process:**

> _Response:_

### Q21. Has your organization adopted Semantic Kernel, AutoGen, or Foundry Agent Service for orchestration?

| ☐ Yes — Semantic Kernel | ☐ Yes — AutoGen | ☐ Yes — Foundry Agent Service | ☐ Evaluating | ☐ Using alternative (AWS Strands / LangChain) | ☐ Not yet |
|-------------------------|-----------------|-------------------------------|-------------|-----------------------------------------------|-----------|

**\* Describe orchestration framework, agent topology, and MCP tool integrations if any:**

> _Response:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
