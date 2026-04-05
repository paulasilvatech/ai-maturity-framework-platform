# AI Maturity Assessment — Session Guide with Criteria v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.
> Content derived from the session guide and scoring criteria reference documents.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Session_Guide_with_Criteria_v2.3 |
| **Type** | Facilitator Session Guide |
| **Audience** | GBBs, Assessment Facilitators |
| **Version** | v2.3 |

---

## Table of Contents

- [1. Overview](#1-overview)
- [2. Before the Assessment](#2-before-the-assessment)
- [3. Session 1: Executive Discovery](#3-session-1-executive-discovery)
- [4. Session 2: Pillar 1 — Developer Productivity](#4-session-2-pillar-1--developer-productivity)
- [5. Session 3: Pillar 2 — DevOps Lifecycle](#5-session-3-pillar-2--devops-lifecycle)
- [6. Session 4: Pillar 3 — Application Platform](#6-session-4-pillar-3--application-platform)
- [7. Session 5: Scoring & Gap Analysis](#7-session-5-scoring--gap-analysis)
- [8. Session 6: Results & Roadmap](#8-session-6-results--roadmap)
- [9. Scoring Reference](#9-scoring-reference)
- [10. Post-Assessment Actions](#10-post-assessment-actions)

---

## 1. Overview

This guide provides the facilitator with structured instructions for conducting each of the 6 AI Maturity Assessment sessions. Each session includes objectives, agenda, questions, scoring criteria, and facilitator notes.

### Assessment Summary

| Attribute | Value |
|-----------|-------|
| Total Sessions | 6 |
| Total Duration | 12 hours |
| Total Questions | 175+ |
| Capabilities Assessed | 28 |
| Maturity Levels | L0–L4 |
| Scoring Method | SUMPRODUCT(scores, weights) / SUM(weights) |

## 2. Before the Assessment

### Pre-Assessment Checklist

- [ ] Customer accepted invitation
- [ ] Preparation guide sent to customer
- [ ] Pre-assessment forms (P1, P2, P3) sent and received
- [ ] Session invites sent for all 6 sessions
- [ ] Scoring workbook prepared (blank)
- [ ] Review customer's public profile (GitHub repos, tech blog, job postings)
- [ ] Familiarize yourself with customer's industry context

### Materials Needed

| Material | Purpose |
|----------|---------|
| Scoring Workbook (XLSX) | Record scores during sessions |
| Session Guide (this document) | Structured questions and criteria |
| Executive Deck (PPTX) | S1 and S6 presentation |
| Client Preparation Guide | Reference for customer context |
| One-Pagers | Quick reference during discussions |

## 3. Session 1: Executive Discovery

**Duration:** 2 hours | **Internal Priority:** High

### Objectives
- Understand organizational context and strategic priorities
- Map stakeholder landscape
- Assess current-state maturity at a high level
- Set expectations for the remaining sessions

### Agenda

| Time | Activity |
|------|----------|
| 0:00-0:15 | Introductions and assessment overview |
| 0:15-0:45 | Strategic context and business objectives |
| 0:45-1:15 | Current development landscape |
| 1:15-1:45 | AI strategy and adoption goals |
| 1:45-2:00 | Next steps and logistics |

### Key Questions

#### Strategic Context
1. What are your top 3 business objectives for the next 12-24 months?
2. How does technology/engineering support these objectives?
3. What competitive pressures are driving change?

#### Organizational Structure
4. How many developers are in the organization?
5. How are teams structured? (Product teams, platform team, DevOps team?)
6. What is the ratio of developers to operations/platform engineers?

#### Current State Overview
7. What is your primary source control platform? (GitHub, Azure DevOps, GitLab, Bitbucket?)
8. What CI/CD tools are in use?
9. What cloud provider(s) and services do you use?
10. What AI/ML tools or practices exist today?

#### AI Strategy
11. What is your organization's AI adoption strategy?
12. Are there AI governance policies in place?
13. What is your budget and timeline for AI transformation?

### Facilitator Notes
- This session is primarily **listening** (80-20 rule: 80% listening, 20% talking)
- Capture organizational context that informs scoring in later sessions
- Identify key champions and potential blockers
- Map responses to the 7 Strategies for preliminary assessment

## 4. Session 2: Pillar 1 — Developer Productivity

**Duration:** 2 hours | **Capabilities:** 8 (C1.1 – C1.8)

### Agenda

| Time | Activity |
|------|----------|
| 0:00-0:10 | Session overview and pillar introduction |
| 0:10-0:30 | C1.1 AI Coding Assistants (Weight: 3) |
| 0:30-0:45 | C1.2 Dev Environment Standardization (Weight: 2) |
| 0:45-0:55 | C1.3 Code Review Automation (Weight: 2) |
| 0:55-1:05 | C1.4 Testing & Test Generation (Weight: 2) |
| 1:05-1:15 | C1.5 Knowledge Management (Weight: 2) |
| 1:15-1:30 | C1.6 Developer Experience (Weight: 3) |
| 1:30-1:40 | C1.7 Onboarding & Productivity (Weight: 2) |
| 1:40-1:50 | C1.8 Code Quality & Tech Debt (Weight: 2) |
| 1:50-2:00 | Wrap-up and initial observations |

### Questions by Capability

#### C1.1 — AI Coding Assistants & GitHub Copilot (Weight: 3) [PE]

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | What percentage of developers have active Copilot licenses? | 1.0 | percentage |
| 2 | What is the average Copilot code acceptance rate? | 0.8 | percentage |
| 3 | Are custom instructions or knowledge bases configured for Copilot? | 0.5 | boolean |
| 4 | Do you track and report Copilot usage metrics? | 0.3 | boolean |
| 5 | Is Copilot Agent mode or Coding Agent in use? | 0.5 | boolean |
| 6 | What percentage of code suggestions come from AI? | 0.5 | percentage |

#### C1.2 — Development Environment Standardization (Weight: 2) [PE]

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | What percentage of projects have standardized dev environments? | 1.0 | percentage |
| 2 | Is GitHub Codespaces or equivalent cloud IDE available? | 0.8 | boolean |
| 3 | What is the average new-project environment setup time? | 0.5 | scale |
| 4 | Are dev containers or Dockerfiles standard for projects? | 0.5 | boolean |

#### C1.3 — Code Review Automation & Quality (Weight: 2)

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | Are pull request reviews required for all production branches? | 1.0 | boolean |
| 2 | What is the average PR cycle time (open to merge)? | 0.8 | scale |
| 3 | Are automated checks (linters, tests) required before merge? | 0.5 | boolean |
| 4 | Is AI-assisted code review in use (Copilot PR summaries)? | 0.5 | boolean |
| 5 | Are CODEOWNERS files configured? | 0.3 | boolean |

#### C1.4 — Testing & Test Generation (Weight: 2)

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | What is the overall automated test coverage percentage? | 1.0 | percentage |
| 2 | Are tests integrated into CI pipelines? | 0.8 | boolean |
| 3 | Is AI-assisted test generation used (Copilot, etc.)? | 0.5 | boolean |
| 4 | What types of testing are automated? (unit, integration, e2e, performance) | 0.3 | scale |

#### C1.5 — Knowledge Management & Documentation (Weight: 2) [PE]

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | Is there a centralized developer portal or documentation system? | 1.0 | boolean |
| 2 | What percentage of APIs and services are documented? | 0.8 | percentage |
| 3 | Is documentation-as-code practiced (markdown in repos, TechDocs)? | 0.5 | boolean |
| 4 | How is documentation freshness maintained? | 0.3 | scale |

#### C1.6 — Developer Experience & Cognitive Load (Weight: 3) [PE]

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | How many distinct tools do developers use in their daily workflow? | 1.0 | count |
| 2 | What percentage of common tasks can developers complete via self-service? | 0.8 | percentage |
| 3 | Do you measure developer satisfaction (NSAT, surveys)? | 0.5 | boolean |
| 4 | Are golden paths defined for common workflows? | 0.5 | boolean |
| 5 | What is the developer satisfaction score (if measured)? | 0.3 | scale |

#### C1.7 — Onboarding & Time to Productivity (Weight: 2) [PE]

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | How long does it take a new developer to make their first meaningful commit? | 1.0 | scale |
| 2 | Is there a structured onboarding program? | 0.8 | boolean |
| 3 | Is Copilot available to new developers from day 1? | 0.5 | boolean |
| 4 | Are self-service environment setup tools available? | 0.3 | boolean |

#### C1.8 — Code Quality Metrics & Technical Debt (Weight: 2)

| # | Question | Weight | Unit |
|---|----------|--------|------|
| 1 | Are code quality metrics tracked systematically? | 1.0 | boolean |
| 2 | What is the technical debt ratio? | 0.8 | percentage |
| 3 | Are quality gates enforced in CI pipelines? | 0.5 | boolean |
| 4 | Is there a dedicated budget/sprint allocation for tech debt reduction? | 0.3 | boolean |

## 5. Session 3: Pillar 2 — DevOps Lifecycle

**Duration:** 2 hours | **Capabilities:** 10 (C2.1 – C2.10)

### Agenda

| Time | Activity |
|------|----------|
| 0:00-0:10 | Session overview, DORA metrics review |
| 0:10-0:25 | C2.1 CI/CD Pipeline Automation (Weight: 3) |
| 0:25-0:35 | C2.2 Test Automation & Quality Gates (Weight: 3) |
| 0:35-0:50 | C2.3 Security Scanning & Compliance (Weight: 3) |
| 0:50-1:05 | C2.4 Release Management & Deployment (Weight: 3) |
| 1:05-1:15 | C2.5 Observability & Monitoring (Weight: 2) |
| 1:15-1:25 | C2.6 Incident Response & Management (Weight: 2) |
| 1:25-1:35 | C2.7 Infrastructure as Code (Weight: 2) |
| 1:35-1:40 | C2.8 DORA Metrics & Performance (Weight: 2) |
| 1:40-1:48 | C2.9 Agentic DevOps & SRE Automation (Weight: 2) |
| 1:48-1:55 | C2.10 Deployment Frequency & Velocity (Weight: 2) |
| 1:55-2:00 | Wrap-up |

### DORA Metrics Quick Reference

| Metric | L0 | L1 | L2 | L3 | L4 |
|--------|-----|-----|-----|-----|-----|
| Deploy Frequency | Monthly | Weekly | Daily | Multiple daily | Continuous |
| Lead Time | Weeks | Days | Hours | <1 hour | Minutes |
| Change Failure Rate | >30% | 15-30% | 10-15% | 5-10% | <5% |
| MTTR | Days | >4h | <2h | <30min | <5min |

## 6. Session 4: Pillar 3 — Application Platform

**Duration:** 2 hours | **Capabilities:** 10 (C3.1 – C3.10)

### Agenda

| Time | Activity |
|------|----------|
| 0:00-0:10 | Session overview and platform context |
| 0:10-0:25 | C3.1 Cloud Architecture (Weight: 2) |
| 0:25-0:40 | C3.2 Platform Engineering & IDP (Weight: 3) |
| 0:40-0:50 | C3.3 MLOps (Weight: 3) |
| 0:50-1:00 | C3.4 Model Evaluation & AI Safety (Weight: 3) |
| 1:00-1:10 | C3.5 RAG Systems (Weight: 2) |
| 1:10-1:25 | C3.6 AI Agents & Orchestration (Weight: 3) |
| 1:25-1:33 | C3.7 Data Management (Weight: 2) |
| 1:33-1:40 | C3.8 API Management (Weight: 2) |
| 1:40-1:47 | C3.9 DR & Business Continuity (Weight: 2) |
| 1:47-1:55 | C3.10 Cost Optimization & FinOps (Weight: 2) |
| 1:55-2:00 | Wrap-up |

## 7. Session 5: Scoring & Gap Analysis

**Duration:** 2 hours | **Internal Only** (no customer participation)

### Objectives
- Complete all capability scores in the workbook
- Calculate pillar and overall maturity scores
- Identify critical gaps (P0-P1 priorities)
- Map findings to 7 Strategies
- Generate PE readiness score

### Process

| Step | Activity | Duration |
|------|----------|----------|
| 1 | Review evidence collected from S1-S4 | 20 min |
| 2 | Score each capability (use 0.5 increments if needed) | 45 min |
| 3 | Calculate pillar scores (SUMPRODUCT) | 10 min |
| 4 | Run gap analysis (current vs. target) | 20 min |
| 5 | Prioritize gaps (P0-P3) | 15 min |
| 6 | Map to 7 Strategies | 10 min |

### Scoring Principles
1. Evidence-based: Every score needs documented evidence
2. Conservative: When unsure, score lower
3. Calibrate: Ensure scores across pillars are coherent
4. Use half-points (0.5) when clearly between levels

## 8. Session 6: Results & Roadmap

**Duration:** 2 hours | **All Key Stakeholders**

### Agenda

| Time | Activity |
|------|----------|
| 0:00-0:15 | Executive summary and overall maturity score |
| 0:15-0:35 | Pillar 1 findings and recommendations |
| 0:35-0:55 | Pillar 2 findings and recommendations |
| 0:55-1:15 | Pillar 3 findings and recommendations |
| 1:15-1:35 | Transformation roadmap (3 phases) |
| 1:35-1:50 | Investment sizing and next steps |
| 1:50-2:00 | Q&A and close |

### Key Deliverables to Present

| Deliverable | Content |
|-------------|---------|
| Maturity Radar | Visual 3-pillar score comparison |
| Capability Heatmap | 28 capabilities × L0-L4 levels |
| Gap Analysis | Top priorities with recommended actions |
| Roadmap | 3-phase: Modernize (0-12mo) → Platformize (12-24mo) → Transform (24-36mo) |
| Investment | T-shirt sizing with ACR estimate |
| Strategy Map | Findings mapped to 7 Strategies |

## 9. Scoring Reference

### Maturity Level Thresholds

| Score | Level | Name |
|-------|-------|------|
| 0.0-0.4 | L0 | Traditional |
| 0.5-1.4 | L1 | AI-Assisted |
| 1.5-2.4 | L2 | AI-Enhanced |
| 2.5-3.4 | L3 | AI-Optimized |
| 3.5-4.0 | L4 | Agentic/Autonomous |

### Capability Weight Summary

| Weight | Count | Capabilities |
|--------|-------|-------------|
| 3 (High) | 8 | P1: C1.1, C1.6 / P2: C2.1-C2.4 / P3: C3.2-C3.4, C3.6 |
| 2 (Medium) | 20 | All remaining capabilities |

### Formula
```
Overall = SUMPRODUCT(all_28_scores, all_28_weights) / SUM(all_28_weights)
```

## 10. Post-Assessment Actions

| # | Action | Owner | Timeline |
|---|--------|-------|----------|
| 1 | Finalize scoring workbook | GBB | Within 2 days of S5 |
| 2 | Generate assessment report | GBB | Within 3 days of S6 |
| 3 | Send final documents to customer | GBB | Within 1 week of S6 |
| 4 | Log assessment in MCEM pipeline | Account Team | Within 1 week |
| 5 | Schedule follow-up meeting (if needed) | GBB + Account Team | Within 2 weeks |
| 6 | Transition to STU for solution design | Account Team | Based on opportunity |

---

*This session guide is for internal use only. Do not share with customers. For customer preparation, see the Client Preparation Guide.*
