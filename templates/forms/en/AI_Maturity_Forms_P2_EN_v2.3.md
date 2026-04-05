---
title: "AI Maturity Assessment — Pillar 2: DevOps Lifecycle"
description: "Client-facing assessment form covering 10 capabilities in DevOps Lifecycle, plus S3/S6/S7 strategy trigger questions"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pillar-2", "devops-lifecycle", "forms", "en"]
---

# AI Maturity Assessment — Pillar 2: DevOps Lifecycle

> Discovery form for Pillar 2 (P2) of the AI Maturity Framework, covering CI/CD automation, security scanning, release management, observability, and strategy trigger assessments for S3, S6, and S7.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Added S3/S6/S7 strategy trigger sections |
| 2.0.0 | 2025-10-15 | Paula Silva | Initial structured form with L0–L4 maturity levels |

## Table of Contents

- [1. Respondent Information](#1-respondent-information)
- [2. Instructions](#2-instructions)
- [3. Capability 2.1 — CI/CD Pipeline Automation](#3-capability-21--cicd-pipeline-automation)
- [4. Capability 2.2 — Security Scanning and DevSecOps](#4-capability-22--security-scanning-and-devsecops)
- [5. Capability 2.3 — Release Management and Deployment](#5-capability-23--release-management-and-deployment)
- [6. Capability 2.4 — Observability and Incident Management](#6-capability-24--observability-and-incident-management)
- [7. Section 2.5 — App Modernization Readiness (S3 Trigger)](#7-section-25--app-modernization-readiness-s3-trigger)
- [8. Section 2.6 — Agentic Activation and PRU Readiness (S6 Trigger)](#8-section-26--agentic-activation-and-pru-readiness-s6-trigger)
- [9. Section 2.7 — Code-to-Cloud Security and AI Governance (S7 Trigger)](#9-section-27--code-to-cloud-security-and-ai-governance-s7-trigger)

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

## 3. Capability 2.1 — CI/CD Pipeline Automation

### Q1. How automated is your CI/CD pipeline?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the automation level and tools used:**

> _Response:_

### Q2. What is the average build time?

| ☐ >1 hour | ☐ 30–60 min | ☐ 15–30 min | ☐ 5–15 min | ☐ <5 min |
|-----------|-------------|-------------|------------|---------|

**\* Inform the exact average build time in minutes:**

> _Response:_

### Q3. How often are builds triggered?

| ☐ Weekly | ☐ Daily | ☐ Multiple/day | ☐ Per commit | ☐ On-demand |
|----------|---------|----------------|-------------|------------|

**\* Inform the approximate number of builds per day/week:**

> _Response:_

### Q4. Are pipeline configurations managed as code?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the CI/CD tools used (GitHub Actions, Azure DevOps, etc.):**

> _Response:_

---

## 4. Capability 2.2 — Security Scanning and DevSecOps

### Q5. Are security scans integrated in CI/CD?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List security scanning tools (SAST, DAST, SCA):**

> _Response:_

### Q6. How are vulnerabilities triaged and prioritized?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the triage process and SLAs:**

> _Response:_

### Q7. What is the average time to remediate critical vulnerabilities?

| ☐ >30 days | ☐ 15–30 days | ☐ 7–15 days | ☐ 1–7 days | ☐ <24 hours |
|-----------|-------------|-------------|-----------|------------|

**\* Inform the exact average remediation time:**

> _Response:_

### Q8. Is compliance checking automated?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List compliance frameworks and tools used:**

> _Response:_

---

## 5. Capability 2.3 — Release Management and Deployment

### Q9. What is your deployment frequency?

| ☐ Monthly | ☐ Weekly | ☐ Daily | ☐ Multiple/day | ☐ On-demand |
|-----------|----------|---------|----------------|------------|

**\* Inform the exact number of deployments per week/month:**

> _Response:_

### Q10. How are releases managed and orchestrated?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the release process and approvals:**

> _Response:_

### Q11. Are feature flags used for controlled rollouts?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List feature flag tools and usage percentage:**

> _Response:_

### Q12. What is the change failure rate?

| ☐ >30% | ☐ 15–30% | ☐ 5–15% | ☐ 1–5% | ☐ <1% |
|---------|----------|---------|--------|-------|

**\* Inform the exact change failure rate percentage:**

> _Response:_

---

## 6. Capability 2.4 — Observability and Incident Management

### Q13. How comprehensive is your monitoring coverage?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe monitoring tools and coverage percentage:**

> _Response:_

### Q14. What is the Mean Time to Recovery (MTTR)?

| ☐ >1 week | ☐ 1–7 days | ☐ 1–24 hours | ☐ 1–4 hours | ☐ <1 hour |
|-----------|-----------|-------------|------------|---------|

**\* Inform the exact average MTTR:**

> _Response:_

### Q15. Is distributed tracing implemented?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List tracing tools (Jaeger, Zipkin, App Insights, etc.):**

> _Response:_

### Q16. How is incident response handled?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the incident response process and on-call rotation:**

> _Response:_

---

## 7. Section 2.5 — App Modernization Readiness (S3 Trigger)

> This section captures data required to evaluate **Strategy S3 (App Modernization — Three Horizons)** applicability.

### Q17. What is your organization's estimated modernization potential?

| ☐ H1 — Foundation (score <40) | No containers; GitHub + CI/CD baseline needed |
|-------------------------------|-----------------------------------------------|
| ☐ H1→H2 (score 40–70) | Containers exist; IDP/Golden Paths pilot ready |
| ☐ H2→H3 (score 70–85) | AKS operational; evaluating AI agent services |
| ☐ H3 — Full Foundry (score >85) | Foundry Agent + SRE Agent in scope for production |

**\* Describe current application estate (legacy, containerized %, cloud-native %):**

> _Response:_

### Q18. What container platforms are in use or planned?

| ☐ None | ☐ AKS | ☐ ARO (Azure Red Hat OpenShift) | ☐ Azure Container Apps | ☐ EKS/GKE (migrating to Azure) |
|--------|-------|--------------------------------|------------------------|-------------------------------|

**\* List container platform versions and approximate workload count:**

> _Response:_

### Q19. Has your organization adopted any Azure AI Foundry or Foundry Agent Service capabilities?

| ☐ Yes — production | ☐ Yes — pilot/preview | ☐ Planned within 6 months | ☐ Not yet evaluated | ☐ No plans |
|--------------------|----------------------|--------------------------|---------------------|-----------|

**\* Describe current or planned AI services integration (model, use case, region):**

> _Response:_

### Q20. Are there deployment ring or SLA constraints that restrict use of GA-preview services in production?

| ☐ Yes — Ring 0 GA only required | ☐ Partial — Ring 1 acceptable with approval | ☐ No formal ring policy | ☐ Policy under development |
|---------------------------------|---------------------------------------------|------------------------|---------------------------|

**\* Describe approval process for adopting preview-tier (Ring 1–2) Azure services in production:**

> _Response:_

---

## 8. Section 2.6 — Agentic Activation and PRU Readiness (S6 Trigger)

> This section captures data required to evaluate **Strategy S6 (Agentic Activation)** applicability and size the PRU/Azure consumption opportunity.

### Q21. Are developers using Copilot Coding Agent (multi-file edits, branch creation, PR opening)?

| ☐ Yes — actively in production | ☐ Yes — pilot | ☐ Aware but not enabled | ☐ Not aware | ☐ No plans |
|--------------------------------|---------------|------------------------|-------------|-----------|

**\* Describe current agent-assisted DevOps use cases and approximate Coding Agent missions per week:**

> _Response:_

### Q22. Has your organization activated Agent HQ for centralized Copilot agent management?

| ☐ Yes — fully deployed | ☐ Yes — trial | ☐ Planned | ☐ Not yet evaluated | ☐ No |
|------------------------|---------------|-----------|---------------------|------|

**\* Describe agent governance policies and team scope currently managed through Agent HQ:**

> _Response:_

### Q23. Is Foundry Agent Service integrated or planned as the production multi-agent runtime?

| ☐ Yes — production | ☐ Yes — pilot | ☐ Planned (bridge from Agent HQ) | ☐ Using alternative (Bedrock AgentCore / Vertex AI) | ☐ Not yet |
|--------------------|---------------|----------------------------------|-----------------------------------------------------|-----------|

**\* Describe current or planned agentic orchestration topology (tools, triggers, agent roles):**

> _Response:_

### Q24. What is the current PRU consumption level per 1,000 Copilot seats?

| ☐ 0 (no agentic use) | ☐ 1–10 | ☐ 11–50 | ☐ 51–100 | ☐ >100 |
|----------------------|---------|---------|----------|--------|

**\* Provide exact PRU consumption figures and identify top agent use cases driving consumption:**

> _Response:_

---

## 9. Section 2.7 — Code-to-Cloud Security and AI Governance (S7 Trigger)

> This section captures data required to evaluate **Strategy S7 (Security & Governance)** applicability and code-to-cloud security posture.

### Q17. Is GHAS (CodeQL, Secret Scanning, Dependabot) active across your GitHub repositories?

| ☐ Yes — all repos | ☐ Yes — partial coverage | ☐ No — planned | ☐ No — using alternative SAST tools | ☐ No |
|-------------------|--------------------------|----------------|-------------------------------------|------|

**\* Provide GHAS enabled repo % and estimated active committer count:**

> _Response:_

### Q18. Is Microsoft Defender for Cloud (CSPM) enabled across your Azure subscriptions?

| ☐ Yes — all subscriptions | ☐ Yes — partial | ☐ No — using third-party CSPM | ☐ No |
|---------------------------|-----------------|-------------------------------|------|

**\* Describe subscription coverage % and top open CSPM recommendations:**

> _Response:_

### Q19. Is the GHAS + Defender code-to-cloud integration enabled (unified alert correlation)?

| ☐ Yes — active | ☐ No — using each product separately | ☐ Not aware of integration | ☐ Planned |
|----------------|--------------------------------------|---------------------------|-----------|

**\* Describe how code-level vulnerabilities are correlated to cloud runtime posture today:**

> _Response:_

### Q20. Are there deployment ring or sovereign-cloud constraints that restrict use of Ring 2 security services?

*(e.g., Azure AI Content Safety, advanced Purview DLP)*

| ☐ Yes — Ring 0–1 only required | ☐ Partial — some workloads restricted | ☐ No formal ring policy | ☐ Policy under development |
|--------------------------------|---------------------------------------|------------------------|---------------------------|

**\* Describe constrained-environment security baseline currently in place and gaps vs full S7 stack:**

> _Response:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
