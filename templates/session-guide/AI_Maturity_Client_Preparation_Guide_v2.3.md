# AI Maturity Assessment — Client Preparation Guide v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.
> Content derived from `ai_maturity_session_client_preparation_guide.pdf` reference.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Client_Preparation_Guide_v2.3 |
| **Type** | Client Preparation Guide |
| **Pages** | ~25 |
| **Audience** | Customer Technical and Business Stakeholders |
| **Version** | v2.3 |

---

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. What We Will Assess](#2-what-we-will-assess)
- [3. Maturity Level Definitions](#3-maturity-level-definitions)
- [4. Assessment Schedule](#4-assessment-schedule)
- [5. Preparation Checklist](#5-preparation-checklist)
- [6. Session-by-Session Question Preview](#6-session-by-session-question-preview)
- [7. Recommended Participants](#7-recommended-participants)
- [8. What to Expect](#8-what-to-expect)

---

## 1. Introduction

The AI Maturity Assessment is a structured discovery engagement designed to evaluate your organization's readiness for AI-driven software delivery. Over 6 sessions (12 hours total), we will assess 28 capabilities across 3 pillars to produce a comprehensive maturity scorecard and transformation roadmap.

This guide helps you prepare for each session by outlining what information and stakeholders you'll need.

## 2. What We Will Assess

### 3 Pillars, 28 Capabilities

| Pillar | Focus | Capabilities |
|--------|-------|-------------|
| **P1: Developer Productivity** | How developers write, test, and collaborate on code | 8 capabilities |
| **P2: DevOps Lifecycle** | How code moves from commit to production | 10 capabilities |
| **P3: Application Platform** | Infrastructure, platforms, and AI capabilities | 10 capabilities |

### 15 Platform Engineering [PE] capabilities tracked across all pillars

Capabilities marked with [PE] are used to calculate your Platform Engineering readiness score, which determines recommendations for Three Horizons Platform adoption.

## 3. Maturity Level Definitions

| Level | Name | Description | AI Adoption |
|-------|------|-------------|-------------|
| **L0** | Traditional | Manual processes dominate. No AI tooling. High cognitive load. | 0% |
| **L1** | AI-Assisted | Pilot AI tools (<20% adoption). Basic automation. Initial metrics. | <20% |
| **L2** | AI-Enhanced | 50%+ AI adoption. Comprehensive automation. Platform engineering emerges. | 50%+ |
| **L3** | AI-Optimized | 75%+ AI adoption. AI agents for complex tasks. Predictive capabilities. | 75%+ |
| **L4** | Agentic/Autonomous | Multi-agent systems. Self-healing. Continuous learning. Minimal human intervention. | 90%+ |

## 4. Assessment Schedule

| Session | Focus | Duration | Timing |
|---------|-------|----------|--------|
| **S1** | Executive Discovery | 2 hours | Week 1 |
| **S2** | Pillar 1 — Developer Productivity | 2 hours | Week 1-2 |
| **S3** | Pillar 2 — DevOps Lifecycle | 2 hours | Week 2 |
| **S4** | Pillar 3 — Application Platform | 2 hours | Week 2-3 |
| **S5** | Scoring & Gap Analysis | 2 hours | Week 3 (internal) |
| **S6** | Results & Roadmap | 2 hours | Week 3 |

## 5. Preparation Checklist

### General Preparation (All Sessions)
- [ ] Identify key stakeholders per session (see Section 7)
- [ ] Complete pre-assessment forms (P1, P2, P3) if provided
- [ ] Gather metrics and tool inventory data
- [ ] Prepare to share screens if demonstrating tools/dashboards

### Session 1: Executive Discovery
- [ ] Organization structure and developer team overview
- [ ] Current strategic priorities for next 12-24 months
- [ ] AI strategy and adoption goals
- [ ] Cloud strategy (Azure-first, multi-cloud, hybrid?)
- [ ] Budget and investment cycle information

### Session 2: Pillar 1 — Developer Productivity
- [ ] GitHub Copilot license count and adoption rate
- [ ] Development environment setup (Codespaces, containers, local)
- [ ] Code review process and PR cycle time data
- [ ] Test coverage metrics
- [ ] Developer portal or documentation system details
- [ ] Developer satisfaction survey results (if available)
- [ ] Onboarding time metrics (time to first commit)
- [ ] Code quality tools and technical debt metrics

### Session 3: Pillar 2 — DevOps Lifecycle
- [ ] DORA metrics: deployment frequency, lead time, change failure rate, MTTR
- [ ] CI/CD pipeline architecture (GitHub Actions, Jenkins, Azure Pipelines, etc.)
- [ ] Security scanning tools (GHAS, SonarQube, Snyk, etc.)
- [ ] Release management process and deployment frequency
- [ ] Monitoring and observability stack details
- [ ] Incident management process and MTTR data
- [ ] Infrastructure as Code coverage percentage
- [ ] SRE practices and automation level

### Session 4: Pillar 3 — Application Platform
- [ ] Cloud architecture overview (regions, services, patterns)
- [ ] Container orchestration platform (AKS, ARO, EKS, etc.)
- [ ] Internal developer portal details (if any)
- [ ] ML/AI development practices and tooling
- [ ] AI safety and evaluation processes
- [ ] RAG systems or knowledge retrieval implementations
- [ ] AI agents or multi-agent systems in use
- [ ] Data governance practices (Purview, etc.)
- [ ] API management strategy
- [ ] DR/BC plans and testing frequency
- [ ] Cloud cost optimization practices

## 6. Session-by-Session Question Preview

### Session 1: Executive Discovery (Strategic Context)

| Topic | Sample Questions |
|-------|-----------------|
| Strategy | What are your top business objectives for the next 12-24 months? |
| Organization | How many developers do you have? How are teams structured? |
| AI Adoption | What is your organization's AI strategy? |
| Cloud | What is your cloud strategy? (Azure-first, multi-cloud, hybrid?) |
| Current State | What are your biggest software delivery challenges today? |

### Session 2: Developer Productivity (Pillar 1)

| Capability | Sample Questions |
|-----------|-----------------|
| [PE] C1.1 AI Coding | What % of developers have active Copilot licenses? What is the acceptance rate? |
| [PE] C1.2 Dev Environment | Is Codespaces or equivalent available? What is average environment setup time? |
| C1.3 Code Review | What is PR cycle time? Are automated checks required? |
| C1.4 Testing | What is test coverage %? Is AI test generation used? |
| [PE] C1.5 Knowledge Mgmt | Is there a developer portal? How is documentation managed? |
| [PE] C1.6 Dev Experience | How many tools do developers use daily? Is self-service available? |
| [PE] C1.7 Onboarding | How long until new developers make their first meaningful commit? |
| C1.8 Code Quality | Is tech debt tracked? What quality gates exist? |

### Session 3: DevOps Lifecycle (Pillar 2)

| Capability | Sample Questions |
|-----------|-----------------|
| [PE] C2.1 CI/CD | What % of repos have CI/CD pipelines? Which platform(s)? |
| C2.2 Test Automation | Are quality gates automated? What coverage is required? |
| C2.3 Security | Is GHAS enabled? What is your vulnerability remediation SLA? |
| [PE] C2.4 Release Mgmt | How often do you deploy to production? Are rollbacks automated? |
| [PE] C2.5 Observability | What monitoring stack? Are SLIs/SLOs defined? |
| C2.6 Incident Response | What is your MTTR? Is there a structured incident process? |
| [PE] C2.7 IaC | What % of infrastructure is managed as code? |
| C2.8 DORA Metrics | Do you track DORA metrics? What are current values? |
| [PE] C2.9 Agentic DevOps | Are AI agents used in operations? Is SRE Agent deployed? |
| C2.10 Deploy Velocity | What is current deployment frequency? |

### Session 4: Application Platform (Pillar 3)

| Capability | Sample Questions |
|-----------|-----------------|
| [PE] C3.1 Cloud Arch | What cloud services are used? Single or multi-region? |
| [PE] C3.2 Platform/IDP | Is there an internal developer portal? How many golden paths? |
| [PE] C3.3 MLOps | How are ML models developed and deployed? |
| C3.4 AI Safety | What AI evaluation and safety practices exist? |
| [PE] C3.5 RAG Systems | Are RAG patterns implemented? What search technology? |
| [PE] C3.6 AI Agents | Are AI agents or multi-agent systems in production? |
| C3.7 Data Governance | Is Microsoft Purview or equivalent in use? |
| [PE] C3.8 API Mgmt | Is there an API management platform? Service mesh? |
| C3.9 DR/BC | What is your RPO/RTO? How often is DR tested? |
| C3.10 FinOps | Is there a FinOps practice? Cost allocation by team? |

## 7. Recommended Participants

| Session | Recommended Roles |
|---------|------------------|
| **S1** | CIO, CTO, VP Engineering, VP Platform |
| **S2** | Engineering leads, Dev managers, Architects, Senior developers |
| **S3** | DevOps leads, SRE managers, Security engineers, Release managers |
| **S4** | Platform engineers, Cloud architects, AI/ML engineers, Data engineers |
| **S6** | All S1 participants + key technical leads from S2-S4 |

> **Note:** S5 (Scoring & Analysis) is internal — no customer participation required.

## 8. What to Expect

### During the Assessment
- Open, collaborative discussions (not audits)
- Evidence-based scoring with transparent criteria
- Confidential treatment of all information shared

### After the Assessment
You will receive:

| Deliverable | Description |
|-------------|-------------|
| **Maturity Scorecard** | Weighted scores across 28 capabilities with L0-L4 levels |
| **Gap Analysis** | Current vs. target state with prioritized gaps (P0-P3) |
| **Transformation Roadmap** | 12-36 month phased plan (Modernize → Platformize → Transform) |
| **Investment Sizing** | T-shirt sizing with estimated investment ranges |
| **Executive Summary** | High-level findings and strategic recommendations |

---

*Please review this guide before your first session. For questions, contact your assessment facilitator.*
