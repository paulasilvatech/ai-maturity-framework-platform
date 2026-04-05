# AI Maturity Scoring Criteria — Pillar 1: Developer Productivity v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Scoring_Criteria_P1_v2.3 |
| **Type** | Detailed Scoring Criteria |
| **Pillar** | P1 — Developer Productivity |
| **Capabilities** | 8 (C1.1 – C1.8) |
| **Version** | v2.3 |

---

## Overview

This document provides detailed maturity level definitions (L0–L4) for each of the 8 capabilities in Pillar 1: Developer Productivity. Use these criteria to determine the appropriate maturity score during assessments.

---

## C1.1 — AI Coding Assistants & GitHub Copilot Adoption

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No AI coding tools deployed. All code written manually. No awareness of AI coding assistants. | 0% AI tool adoption |
| **L1** | 1 | Pilot AI coding tools with <20% developer adoption. Basic code completions only. No measurement of impact. | <20% adoption, no metrics |
| **L2** | 2 | 50%+ developers using GitHub Copilot daily. Acceptance rate >25%. Organization-level metrics tracked. Custom instructions emerging. | 50%+ adoption, >25% acceptance rate |
| **L3** | 3 | 75%+ developers using Copilot with custom instructions and knowledge bases. Acceptance rate >35%. Team-specific configurations. Agent mode used for multi-step tasks. | 75%+ adoption, >35% acceptance, custom instructions |
| **L4** | 4 | 90%+ adoption. AI coding agents autonomously write, review, test, and optimize code. Coding Agent handles full PRs. PRU active. Acceptance rate >45%. | 90%+ adoption, >45% acceptance, autonomous agents |

**Key Questions:**
- What percentage of developers have active Copilot licenses? (Weight: 1.0)
- What is the average Copilot acceptance rate? (Weight: 0.8)
- Are custom instructions or knowledge bases configured? (Weight: 0.5)
- Is Copilot usage measured and reported? (Weight: 0.3)

---

## C1.2 — Development Environment Standardization

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No standardized development environments. Each developer configures locally. "Works on my machine" issues common. | No standardization |
| **L1** | 1 | Basic shared configurations (e.g., .editorconfig). Some teams use Docker for development. Inconsistent environments. | Basic config files, <30% standardized |
| **L2** | 2 | GitHub Codespaces or containerized dev environments available. Dev containers configured for major projects. 50%+ teams using standardized environments. | 50%+ standardization, dev containers |
| **L3** | 3 | All projects have dev container configurations. Codespaces is default environment. Pre-built containers with caching. Environment provisioning <5 minutes. | 75%+ standardization, <5 min setup |
| **L4** | 4 | AI-optimized development environments. Intelligent environment configuration based on project type. Automated environment management. Zero-friction onboarding. | 90%+ standardization, <2 min setup |

**Key Questions:**
- What percentage of projects have standardized dev environments? (Weight: 1.0)
- Is Codespaces or equivalent cloud IDE available? (Weight: 0.8)
- What is the average environment setup time for new projects? (Weight: 0.5)

---

## C1.3 — Code Review Automation & Quality

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No formal code review process. Reviews are ad-hoc or skipped. No PR requirements. | No required reviews |
| **L1** | 1 | Basic PR-based reviews required. Manual reviews only. No automation. PR cycle time >48 hours. | PR reviews required, >48h cycle time |
| **L2** | 2 | Automated checks (linters, tests) run on PRs. Branch protection rules enforced. PR cycle time <24 hours. CODEOWNERS configured. | Automated checks, <24h cycle time |
| **L3** | 3 | AI-assisted code reviews (Copilot PR summaries). Auto-merge for low-risk changes. PR cycle time <4 hours. Review quality metrics tracked. | AI-assisted reviews, <4h cycle time |
| **L4** | 4 | AI agents autonomously review, suggest, and merge code. Continuous review with real-time feedback. PR cycle time <1 hour. Self-improving review policies. | Autonomous review agents, <1h cycle time |

---

## C1.4 — Testing & Test Generation

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No automated testing. Manual testing only. No test coverage metrics. | 0% automated test coverage |
| **L1** | 1 | Basic unit tests for some components. <30% code coverage. Tests run manually. | <30% coverage |
| **L2** | 2 | Comprehensive unit and integration tests. 60%+ coverage. Tests run in CI. AI-assisted test generation emerging. | 60%+ coverage, CI-integrated |
| **L3** | 3 | AI-generated tests (Copilot). 80%+ coverage. Performance and security tests automated. Test impact analysis in use. | 80%+ coverage, AI test generation |
| **L4** | 4 | Autonomous test generation and maintenance. Self-healing tests. Mutation testing. 90%+ coverage with intelligent test prioritization. | 90%+ coverage, autonomous test maintenance |

---

## C1.5 — Knowledge Management & Documentation

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No centralized documentation. Tribal knowledge dominates. No developer portal. | No documentation system |
| **L1** | 1 | Basic wiki or documentation site. Inconsistent quality. Documentation often outdated. | Wiki exists, <30% documented |
| **L2** | 2 | Developer portal with searchable docs. TechDocs integrated. Most APIs documented. Documentation as code. | 60%+ documented, developer portal |
| **L3** | 3 | Comprehensive knowledge base with AI-powered search. Auto-generated API docs. Documentation freshness tracked. | 80%+ documented, AI-powered search |
| **L4** | 4 | AI agents maintain and update documentation. Context-aware knowledge retrieval. Self-updating runbooks and procedures. | 90%+ documented, autonomous updates |

---

## C1.6 — Developer Experience & Cognitive Load

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | High cognitive load. 10+ tools required. No self-service capabilities. Ticket-driven workflows. | 10+ tools, ticket-based |
| **L1** | 1 | Some tool consolidation. Basic self-service for common tasks. Developer satisfaction not measured. | 7-10 tools |
| **L2** | 2 | Developer portal provides unified interface. 50%+ common tasks self-service. Developer satisfaction surveys conducted. NSAT tracked. | 5-7 tools, 50%+ self-service |
| **L3** | 3 | Golden paths for common workflows. <5 tools for daily work. 75%+ self-service. Developer satisfaction >4.0/5.0. Proactive experience optimization. | <5 tools, 75%+ self-service, NSAT >4.0 |
| **L4** | 4 | AI-optimized developer experience. Intelligent task routing. Natural language interfaces. 90%+ self-service. Near-zero friction for standard workflows. | <3 tools, 90%+ self-service, NSAT >4.5 |

---

## C1.7 — Onboarding & Time to Productivity

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No structured onboarding. Weeks to first meaningful contribution. Relies on tribal knowledge. | >4 weeks to first commit |
| **L1** | 1 | Basic onboarding documentation. 2-4 weeks to first meaningful commit. Some mentoring in place. | 2-4 weeks to first commit |
| **L2** | 2 | Structured onboarding program. Self-service environment setup. First commit within 1 week. Copilot available from day 1. | 3-5 days to first commit |
| **L3** | 3 | AI-assisted onboarding with guided paths. First meaningful commit within 2 days. Personalized learning recommendations. | 1-2 days to first commit |
| **L4** | 4 | Autonomous onboarding. AI agents guide new developers through codebase. First commit within hours. Continuous skill development tracking. | <1 day to first commit |

---

## C1.8 — Code Quality Metrics & Technical Debt

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No quality metrics tracked. No tech debt visibility. No quality gates. | No metrics |
| **L1** | 1 | Basic code quality tools (SonarQube, CodeClimate). Some tech debt identified. No systematic tracking. | Basic scanning, ad-hoc tracking |
| **L2** | 2 | Quality gates enforced in CI. Tech debt ratio tracked. Automated code smell detection. Regular tech debt reduction sprints. | Quality gates, tech debt ratio <10% |
| **L3** | 3 | AI-powered code quality analysis. Predictive tech debt identification. Tech debt budget allocated. Quality trends improving quarter-over-quarter. | AI analysis, tech debt ratio <5%, improving trend |
| **L4** | 4 | Autonomous code quality maintenance. AI agents proactively reduce tech debt. Self-improving quality standards. Near-zero escaped defects. | Autonomous maintenance, tech debt ratio <2% |

---

*For the machine-readable version of these criteria, see `docs/framework/scoring-criteria.json`.*
