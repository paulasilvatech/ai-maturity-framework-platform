---
title: "AI Maturity Assessment — Pillar 1: Developer Productivity"
description: "Client-facing assessment form covering 8 capabilities in Developer Productivity, plus S1/S5 strategy trigger questions"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pillar-1", "developer-productivity", "forms", "en"]
---

# AI Maturity Assessment — Pillar 1: Developer Productivity

> Discovery form for Pillar 1 (P1) of the AI Maturity Framework, covering AI coding assistants, development environments, code review, testing, and strategy trigger assessments for S1 and S5.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Added S1/S5 strategy trigger sections, deployment constraint questions |
| 2.0.0 | 2025-10-15 | Paula Silva | Initial structured form with L0–L4 maturity levels |

## Table of Contents

- [1. Respondent Information](#1-respondent-information)
- [2. Instructions](#2-instructions)
- [3. Capability 1.1 — AI Coding Assistants and GitHub Copilot](#3-capability-11--ai-coding-assistants-and-github-copilot)
- [4. Capability 1.2 — Development Environment Standardization](#4-capability-12--development-environment-standardization)
- [5. Capability 1.3 — Code Review and Quality](#5-capability-13--code-review-and-quality)
- [6. Capability 1.4 — Testing and Test Generation](#6-capability-14--testing-and-test-generation)
- [7. Section 1.9 — Platform and Migration Readiness (S1 Trigger)](#7-section-19--platform-and-migration-readiness-s1-trigger)
- [8. Section 1.10 — GHCP Expansion and PRU Readiness (S5 Trigger)](#8-section-110--ghcp-expansion-and-pru-readiness-s5-trigger)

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

## 3. Capability 1.1 — AI Coding Assistants and GitHub Copilot

### Q1. What percentage of developers actively use GitHub Copilot?

| ☐ 0% | ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% |
|-------|--------|----------|----------|--------|

**\* Inform the exact number of developers using Copilot and total developers:**

> _Response:_

### Q2. How is Copilot usage measured and tracked?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the tools/dashboards used for measurement:**

> _Response:_

### Q3. What is the average acceptance rate of Copilot suggestions?

| ☐ <10% | ☐ 10–20% | ☐ 20–30% | ☐ 30–40% | ☐ >40% |
|---------|----------|----------|----------|--------|

**\* Inform the exact acceptance rate percentage if known:**

> _Response:_

### Q4. Are developers using Copilot Chat for code explanations?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* Describe specific use cases and adoption level:**

> _Response:_

### Q4b. What is the primary source control platform?

| ☐ GitHub Enterprise Cloud (GHEC) | ☐ Azure DevOps (Repos) | ☐ GitHub.com (free/team) | ☐ GitLab | ☐ Bitbucket | ☐ Other |
|----------------------------------|------------------------|--------------------------|----------|-------------|---------|

**\* If multiple platforms, describe the split and the primary one:**

> _Response:_

### Q4c. What is the approximate ratio of Azure DevOps repositories to GitHub repositories?

| ☐ ADO only (0% GitHub) | ☐ Mostly ADO (>70% ADO) | ☐ Mixed (30–70% each) | ☐ Mostly GitHub (>70% GitHub) | ☐ GitHub only (0% ADO) |
|------------------------|-------------------------|----------------------|------------------------------|------------------------|

**\* Inform the total repository count per platform (ADO count / GitHub count):**

> _Response:_

### Q4d. Are there deployment or data-residency constraints that affect AI tool adoption?

*(e.g., sovereign cloud, air-gapped environments, government compliance, regulated industry)*

| ☐ Yes — significant constraints | ☐ Partial — some workloads constrained | ☐ No constraints | ☐ Unknown / not yet assessed |
|---------------------------------|----------------------------------------|------------------|------------------------------|

**\* Describe the specific constraints and which workloads are affected:**

> _Response:_

---

## 4. Capability 1.2 — Development Environment Standardization

### Q5. Are standardized development environments provided?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the tools used (Dev Containers, Codespaces, etc.):**

> _Response:_

### Q6. How quickly can a new developer start coding?

| ☐ >1 week | ☐ Days | ☐ Hours | ☐ Minutes | ☐ <30 min |
|-----------|--------|---------|-----------|-----------|

**\* Inform the average time in hours/minutes:**

> _Response:_

### Q7. What is the process to onboard a new developer?

**\* Describe the complete onboarding process step by step:**

> _Response:_

### Q8. Is environment configuration managed as code?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the IaC tools used (Terraform, Bicep, etc.):**

> _Response:_

---

## 5. Capability 1.3 — Code Review and Quality

### Q9. How are code reviews conducted?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the code review process and tools:**

> _Response:_

### Q10. What percentage of PRs receive automated suggestions?

| ☐ 0% | ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% |
|-------|--------|----------|----------|--------|

**\* Inform the approximate number of PRs per week:**

> _Response:_

### Q11. Are code quality gates enforced before merge?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the quality gates configured:**

> _Response:_

### Q12. How is technical debt tracked and managed?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe tools and metrics used for tracking:**

> _Response:_

---

## 6. Capability 1.4 — Testing and Test Generation

### Q13. What is the current code coverage percentage?

| ☐ <20% | ☐ 20–40% | ☐ 40–60% | ☐ 60–80% | ☐ >80% |
|---------|----------|----------|----------|--------|

**\* Inform the exact coverage percentage:**

> _Response:_

### Q14. Are AI tools used for test generation?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* List the AI tools used for test generation:**

> _Response:_

### Q15. How are tests maintained and updated?

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | Manual processes, no AI tools, siloed teams |
| ☐ L1 — AI-Assisted | Pilots underway (<20% adoption), basic automation |
| ☐ L2 — AI-Enhanced | Scaled adoption (50%+), comprehensive automation |
| ☐ L3 — AI-Optimized | Wide adoption (75%+), AI agents for complex tasks |
| ☐ L4 — Agentic | Full integration (90%+), multi-agent, self-healing |

**\* Describe the test maintenance process:**

> _Response:_

### Q16. Is test data generation automated?

| ☐ Yes | ☐ Partial | ☐ No | ☐ Planned |
|-------|-----------|------|-----------|

**\* Describe the test data generation approach:**

> _Response:_

---

## 7. Section 1.9 — Platform and Migration Readiness (S1 Trigger)

> This section captures data required to evaluate **Strategy S1 (GitHub Platform Migration & Acceleration)** applicability.

### Q17. Has the organization assessed Azure Service Ring availability for AI tooling and developer services?

*(Ring 0 = Core GA everywhere, Ring 1 = Mainstream global, Ring 2 = Emerging, Ring 3 = Preview)*

| Level | Description |
|-------|-------------|
| ☐ L0 — Traditional | No ring awareness; tools adopted without availability validation |
| ☐ L1 — AI-Assisted | Ring constraints known informally; not formally documented |
| ☐ L2 — AI-Enhanced | Ring classifications documented for critical tooling; reviewed annually |
| ☐ L3 — AI-Optimized | Ring awareness embedded in procurement and vendor evaluation processes |
| ☐ L4 — Agentic | Ring constraints automatically validated in IaC/deployment pipelines |

**\* List any services currently blocked or delayed due to ring/availability constraints:**

> _Response:_

### Q18. What is the current GitHub Copilot seat penetration relative to total developers?

| ☐ Not deployed | ☐ <20% (pilot) | ☐ 20–50% (growing) | ☐ 50–75% (scaled) | ☐ >75% (broad adoption) |
|----------------|-----------------|--------------------|--------------------|------------------------|

**\* Inform the exact Copilot seat count and total developer count:**

> _Response:_

### Q19. Has a migration from Azure DevOps to GitHub been discussed or planned?

| ☐ No discussion | ☐ Discussed but no plan | ☐ Plan exists — not started | ☐ Migration in progress | ☐ Migration completed |
|-----------------|------------------------|----------------------------|------------------------|----------------------|

**\* Describe the migration timeline and any blocking factors:**

> _Response:_

### Q20. Are GitHub Actions used for CI/CD pipelines, or is ADO Pipelines the primary CI/CD tool?

| ☐ ADO Pipelines only | ☐ Mostly ADO Pipelines | ☐ Mixed (both) | ☐ Mostly GitHub Actions | ☐ GitHub Actions only |
|----------------------|------------------------|-----------------|------------------------|-----------------------|

**\* Describe the CI/CD toolset in use and any migration plans:**

> _Response:_

---

## 8. Section 1.10 — GHCP Expansion and PRU Readiness (S5 Trigger)

> This section captures data required to evaluate **Strategy S5 (GitHub Copilot Acceleration)** applicability and size the seat expansion opportunity.

### Q17. What is the current GitHub Copilot seat adoption rate across your GHEC-licensed developer population?

| ☐ <20% (pilot only) | ☐ 20–50% | ☐ 50–70% | ☐ 70–90% | ☐ >90% | ☐ No GHEC licenses yet |
|---------------------|----------|----------|----------|--------|------------------------|

**\* Provide exact GHEC seats licensed vs GHCP seats activated:**

> _Response:_

### Q18. Which GitHub Copilot tier is in use or planned?

| ☐ Copilot Business ($19/mo) | ☐ Copilot Enterprise ($39/mo) | ☐ Both | ☐ Evaluating | ☐ None |
|-----------------------------|------------------------------|--------|-------------|--------|

**\* Describe what is blocking Enterprise upgrade if applicable (Knowledge Bases, SSO, policy):**

> _Response:_

### Q19. Are developers using Copilot Coding Agent / Agent HQ (PRU-based agentic mode)?

| ☐ Yes — actively in production | ☐ Yes — pilot | ☐ Aware but not enabled | ☐ Not aware | ☐ No plans |
|--------------------------------|---------------|------------------------|-------------|-----------|

**\* Describe current agent-assisted workflow use cases and PRU consumption estimate:**

> _Response:_

### Q20. Is there a competing AI coding tool in use (CodeWhisperer, Gemini Code Assist, Cursor, etc.)?

| ☐ Yes — AWS CodeWhisperer | ☐ Yes — Google Gemini Code Assist | ☐ Yes — Cursor/other | ☐ No competing tool | ☐ Multiple tools in use |
|---------------------------|----------------------------------|---------------------|---------------------|------------------------|

**\* Describe co-existence strategy or migration plan to GitHub Copilot:**

> _Response:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
