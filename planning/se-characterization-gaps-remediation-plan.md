# SE Characterization Gaps — Remediation Plan

> **Version:** 1.0  
> **Date:** February 23, 2026  
> **Status:** Draft  
> **Purpose:** Comprehensive plan to close all identified gaps in software engineering practice characterizations, scoring completeness, and content accessibility across the AI Maturity Framework.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Gap Inventory](#2-gap-inventory)
3. [Workstream 1 — Complete the Scoring Criteria JSON](#3-workstream-1--complete-the-scoring-criteria-json)
4. [Workstream 2 — Fix Inaccessible Content Files](#4-workstream-2--fix-inaccessible-content-files)
5. [Workstream 3 — Add Missing SE Discipline Capabilities](#5-workstream-3--add-missing-se-discipline-capabilities)
6. [Workstream 4 — Replace Generic Maturity Levels with Practice-Specific Characterizations](#6-workstream-4--replace-generic-maturity-levels-with-practice-specific-characterizations)
7. [Workstream 5 — Shift from Product-Centric to Practice-Centric Characterizations](#7-workstream-5--shift-from-product-centric-to-practice-centric-characterizations)
8. [Workstream 6 — Strengthen DORA/SPACE Metrics Integration](#8-workstream-6--strengthen-doraspece-metrics-integration)
9. [Workstream 7 — Assessment Form Improvements](#9-workstream-7--assessment-form-improvements)
10. [Dependency Map](#10-dependency-map)
11. [Milestone Schedule](#11-milestone-schedule)
12. [Success Criteria](#12-success-criteria)
13. [Risks & Mitigations](#13-risks--mitigations)

---

## 1. Executive Summary

An audit of the AI Maturity Framework repository identified **7 categories of gaps** that weaken its ability to accurately characterize software engineering maturity. The gaps range from critical (89% of capabilities lack machine-readable scoring criteria) to medium (missing upstream SE disciplines like requirements engineering).

This plan organizes remediation into **7 parallel workstreams** with clear deliverables, priorities, and dependencies. The plan targets completion within **8 weeks** for critical items and **14 weeks** for all items.

### Priority Summary

| Priority | Gaps | Workstreams | Target |
|----------|------|-------------|--------|
| **P0 — Critical** | Incomplete scoring JSON; encrypted `.md` files | WS-1, WS-2 | Weeks 1–4 |
| **P1 — High** | Missing SE capabilities; generic maturity levels | WS-3, WS-4 | Weeks 3–8 |
| **P2 — Medium** | Product-centric focus; metrics gaps; form quality | WS-5, WS-6, WS-7 | Weeks 5–14 |

---

## 2. Gap Inventory

### 2.1 Complete Gap Register

| ID | Gap | Severity | Current State | Desired State |
|----|-----|----------|---------------|---------------|
| G-01 | Scoring JSON covers only 3/28 capabilities (C1–C3 of P1) | **Critical** | `scoring-criteria.json` has questions for P1-C1, P1-C2, P1-C3 only | All 28 capabilities with full question sets in JSON |
| G-02 | 4 scoring criteria `.md` files are DRM-encrypted DOCX binaries | **Critical** | Files unreadable: `AI_Maturity_Scoring_Criteria_P{1,2,3}_v2.3.md`, `AI_Maturity_Score_Calculation_Methodology_v2.3.md` | Proper Markdown content or clear DOCX files with MD equivalents |
| G-03 | 2 session guide `.md` files are DRM-encrypted DOCX binaries | **Critical** | Files unreadable: `AI_Maturity_Session_Guide_with_Criteria_v2.3.md`, `AI_Maturity_Client_Preparation_Guide_v2.3.md` | Proper Markdown content |
| G-04 | No software architecture & design capability | **High** | Zero coverage of architecture decisions, design patterns, modularity | Dedicated capability with L0–L4 characterizations |
| G-05 | No requirements engineering / backlog management capability | **High** | Not assessed at all | Dedicated capability or integrated into existing one |
| G-06 | No version control strategy characterization | **High** | Branching models, trunk-based dev not assessed | Explicit assessment within P1 or P2 |
| G-07 | No dependency management characterization | **High** | Only Dependabot (security lens); no engineering practice lens | Assessment of dependency strategy, internal libraries, monorepo/polyrepo |
| G-08 | No build engineering characterization | **Medium** | CI/CD pipeline capability doesn't cover build reproducibility, build times, caching | Build-specific questions within capability 2.1 or new sub-capability |
| G-09 | Generic maturity level descriptors reused across different capabilities | **High** | Same L0–L4 text for code review, tech debt, test maintenance | Domain-specific L0–L4 text per capability |
| G-10 | Product-adoption % as primary maturity indicator | **Medium** | Levels defined primarily by "% of developers using tool X" | Levels defined by practice sophistication with tool adoption as evidence |
| G-11 | DORA metrics not contextualized for non-GitHub/ADO teams | **Medium** | DORA thresholds exist but no measurement guidance | Measurement guidance for diverse toolchains |
| G-12 | Capabilities 2.8 and 2.10 overlap significantly | **Medium** | Deployment Frequency is both a DORA metric (2.8) and its own capability (2.10) | Deduplicate or clearly differentiate |
| G-13 | No SPACE framework metrics | **Medium** | Only DORA; no satisfaction, communication, efficiency metrics | SPACE dimensions integrated into developer productivity assessment |
| G-14 | Feature flagging not characterized as engineering practice | **Low** | Feature flags only mentioned as deployment mechanism | Progressive delivery / experimentation as SE practice |
| G-15 | Documentation-as-code not characterized | **Low** | Capability 1.5 focuses on Copilot Chat for docs, not docs-as-code | ADRs, API doc generation, docs pipelines assessed |

---

## 3. Workstream 1 — Complete the Scoring Criteria JSON

**Addresses:** G-01  
**Priority:** P0 — Critical  
**Owner:** TBD  
**Timeline:** Weeks 1–4

### 3.1 Current State

`docs/framework/scoring-criteria.json` defines questions, weights, KPIs, units, evidence requirements, and L0–L4 thresholds for only 3 capabilities:

- P1-C1: AI Coding Assistants (7 questions)
- P1-C2: Development Environment Standardization (6 questions)
- P1-C3: Code Review Automation & Quality (6 questions)

The remaining **25 capabilities** (P1-C4 through P1-C8, all P2, all P3) have no JSON representation.

### 3.2 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 1.1 | Extract questions from DOCX reference appendix (Section 1.4: 180+ questions) and assessment forms for P1-C4 through P1-C8 | JSON block for 5 capabilities | 8h |
| 1.2 | Extract and define scoring criteria for all 10 P2 capabilities | JSON block for 10 capabilities | 16h |
| 1.3 | Extract and define scoring criteria for all 10 P3 capabilities | JSON block for 10 capabilities | 16h |
| 1.4 | Define domain-specific KPIs, units, and evidence for each new question | KPI/unit/evidence fields populated | 8h |
| 1.5 | Cross-validate against the readable P1 form (`templates/forms/en/`) for consistency | Validation report | 4h |
| 1.6 | Add JSON schema validation (JSON Schema or similar) to ensure structural consistency | Schema file + CI check | 4h |

### 3.3 Question Target per Capability

Based on the existing pattern (6–7 questions per capability):

| Pillar | Capabilities | Est. Questions | Status |
|--------|-------------|----------------|--------|
| P1 (C1–C3) | 3 | ~19 | ✅ Done |
| P1 (C4–C8) | 5 | ~30 | ❌ To do |
| P2 (C1–C10) | 10 | ~60 | ❌ To do |
| P3 (C1–C10) | 10 | ~60 | ❌ To do |
| **Total** | **28** | **~169** | **11% done** |

### 3.4 Acceptance Criteria

- [ ] All 28 capabilities present in `scoring-criteria.json`
- [ ] Each capability has 5–7 questions minimum
- [ ] Each question has: `question`, `weight`, `unit`, `kpi`, `evidence`, and `levels` (L0–L4) with `threshold` + `description`
- [ ] JSON validates against a published schema
- [ ] Total question count ≥ 150

---

## 4. Workstream 2 — Fix Inaccessible Content Files

**Addresses:** G-02, G-03  
**Priority:** P0 — Critical  
**Owner:** TBD  
**Timeline:** Weeks 1–2

### 4.1 Current State

Six `.md` files in the repository are actually DRM-encrypted Office Open XML (DOCX) binaries. They cannot be rendered, read, or used as documentation:

| File | Location | True Format |
|------|----------|-------------|
| `AI_Maturity_Scoring_Criteria_P1_v2.3.md` | `templates/score-criteria/` | Encrypted DOCX |
| `AI_Maturity_Scoring_Criteria_P2_v2.3.md` | `templates/score-criteria/` | Encrypted DOCX |
| `AI_Maturity_Scoring_Criteria_P3_v2.3.md` | `templates/score-criteria/` | Encrypted DOCX |
| `AI_Maturity_Score_Calculation_Methodology_v2.3.md` | `templates/score-criteria/` | Encrypted DOCX |
| `AI_Maturity_Session_Guide_with_Criteria_v2.3.md` | `templates/session-guide/` | Encrypted DOCX |
| `AI_Maturity_Client_Preparation_Guide_v2.3.md` | `templates/session-guide/` | Encrypted DOCX |

### 4.2 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 2.1 | Identify original unencrypted DOCX sources for all 6 files | Source file inventory | 2h |
| 2.2 | **Option A (Preferred):** Convert each DOCX to proper Markdown and replace the corrupted `.md` files | 6 readable `.md` files | 12h |
| 2.3 | **Option B (Fallback):** Rename to `.docx` extension and add proper `.md` summaries alongside | 6 `.docx` + 6 `.md` summary files | 8h |
| 2.4 | Remove DRM/encryption from source documents before conversion (requires original author access) | Unprotected source files | 2h |
| 2.5 | Validate converted content against `docs/reference/docx-reference-appendix.md` summaries | Validation checklist | 2h |

### 4.3 Decision Required

> **Decision:** Should encrypted DOCX files be kept in the repo alongside Markdown, or replaced entirely?
>
> - **Option A:** Replace `.md` files with real Markdown content (clean repo, single source of truth)
> - **Option B:** Rename to `.docx`, keep both formats (preserves original formatting, dual maintenance)
>
> **Recommendation:** Option A — the repo already has a `docs/reference/docx-reference-appendix.md` that summarizes the DOCX content. Full Markdown conversion aligns with the repo's documentation strategy.

### 4.4 Acceptance Criteria

- [ ] All 6 files render correctly as Markdown on GitHub
- [ ] Content matches the summaries in `docs/reference/docx-reference-appendix.md`
- [ ] No binary/encrypted content remains with `.md` extension in the repo

---

## 5. Workstream 3 — Add Missing SE Discipline Capabilities

**Addresses:** G-04, G-05, G-06, G-07, G-08, G-14, G-15  
**Priority:** P1 — High  
**Timeline:** Weeks 3–8

### 5.1 Proposed New Capabilities

Adding 7 missing SE disciplines. These can be implemented as **new capabilities** or **integrated as sub-dimensions** into existing capabilities. Two options are presented below.

#### Option A: Add as New Capabilities (expands 28 → 35)

| New ID | Capability | Proposed Pillar | Weight | PE Relevant |
|--------|-----------|----------------|--------|-------------|
| 1.9 | Software Architecture & Design Practices | P1 | 3 (High) | Yes |
| 1.10 | Requirements Engineering & Backlog Management | P1 | 2 (Medium) | No |
| 1.11 | Version Control Strategy & Branching Models | P1 | 2 (Medium) | No |
| 2.11 | Build Engineering & Artifact Management | P2 | 2 (Medium) | Yes |
| 2.12 | Dependency Management & Supply Chain | P2 | 2 (Medium) | No |
| 1.12 | Documentation-as-Code & Knowledge Architecture | P1 | 2 (Medium) | Yes |
| 2.13 | Progressive Delivery & Experimentation | P2 | 2 (Medium) | No |

#### Option B: Integrate into Existing Capabilities (keeps 28)

| Missing Discipline | Integrate Into | How |
|---|---|---|
| Software Architecture & Design | 1.8 (Code Quality & Tech Debt) | Add architecture-specific questions and levels |
| Requirements Engineering | 1.6 (Developer Experience & Cognitive Load) | Add backlog/requirements sub-questions |
| Version Control Strategy | 2.1 (CI/CD Pipeline Automation) | Add branching model questions |
| Build Engineering | 2.1 (CI/CD Pipeline Automation) | Add build-specific questions |
| Dependency Management | 2.3 (Security Scanning & Compliance) | Expand beyond security to engineering practices |
| Documentation-as-Code | 1.5 (Knowledge Management) | Add docs-as-code questions alongside Copilot Chat |
| Progressive Delivery | 2.4 (Release Management & Deployment) | Add experimentation/feature-flag practice questions |

#### Recommendation

> **Recommended:** Option A for the 3 highest-impact gaps (Architecture, Requirements, Version Control) as new capabilities, and Option B for the remaining 4 (Build, Dependencies, Docs-as-Code, Progressive Delivery) integrated into existing capabilities. This balances coverage with framework stability.

### 5.2 Proposed L0–L4 Characterizations for New Capabilities

#### 1.9 Software Architecture & Design Practices

| Level | Characterization |
|-------|-----------------|
| **L0** | No formal architecture process. Decisions are ad-hoc and undocumented. Monolithic codebases with no modularity strategy. No architecture review gates. |
| **L1** | Informal architecture discussions occur. Some high-level diagrams exist but are rarely updated. Architecture decisions are tribal knowledge. Initial modularization attempts. |
| **L2** | Architecture Decision Records (ADRs) are maintained for major decisions. Design reviews happen before significant changes. Clear module/service boundaries defined. Component diagrams current. |
| **L3** | ADRs are mandatory and version-controlled. Fitness functions validate architectural constraints in CI. Architecture is continuously evaluated with automated dependency analysis. Domain-driven design applied. |
| **L4** | AI-assisted architecture analysis identifies drift, suggests improvements, and auto-generates ADRs from code changes. Architecture fitness functions self-tune. Autonomous refactoring proposals based on runtime telemetry. |

#### 1.10 Requirements Engineering & Backlog Management

| Level | Characterization |
|-------|-----------------|
| **L0** | Requirements captured informally (email, chat). No structured backlog. Acceptance criteria absent or vague. No traceability from requirement to code. |
| **L1** | Work items tracked in a backlog tool. User stories exist but lack consistent acceptance criteria. Refinement sessions are irregular. Basic prioritization. |
| **L2** | Structured refinement cadence. User stories follow a template (e.g., INVEST). Acceptance criteria are testable. Backlog is groomed regularly with stakeholders. Requirement-to-PR traceability exists. |
| **L3** | Backlog health metrics tracked (age, churn, cycle time). AI assists in story decomposition and acceptance criteria generation. Requirements linked to test cases and deployment verification. |
| **L4** | AI agents autonomously draft requirements from customer feedback, decompose epics, generate acceptance criteria, and suggest priority based on business impact and technical dependencies. |

#### 1.11 Version Control Strategy & Branching Models

| Level | Characterization |
|-------|-----------------|
| **L0** | No consistent branching strategy. Long-lived feature branches (weeks/months). Merge conflicts are frequent and painful. No branch protection rules. |
| **L1** | A branching model is documented (e.g., GitFlow). Branch protection rules exist on main. Merges happen weekly. Some teams use PRs consistently. |
| **L2** | Short-lived feature branches (< 2 days). Trunk-based development adopted by most teams. Branch policies enforced (reviews, status checks). Merge conflicts rare. |
| **L3** | Trunk-based development organization-wide. Feature flags decouple deployment from release. Automated branch cleanup. Commit conventions enforced (conventional commits). Monorepo tooling where applicable. |
| **L4** | AI-assisted merge conflict resolution. Automated impact analysis on branch creation. AI agents manage branch lifecycle, suggest optimal merge timing, and auto-rebase. Near-zero integration friction. |

#### 2.11 Build Engineering & Artifact Management

| Level | Characterization |
|-------|-----------------|
| **L0** | Builds run on developer machines. No centralized build system. Build instructions are tribal knowledge. No artifact versioning. |
| **L1** | CI server runs builds on push/PR. Build scripts exist but are fragile. Artifact storage is ad-hoc. Build times not tracked. |
| **L2** | Reproducible builds (deterministic output). Build caching reduces cycle times. Artifact registry with versioning and retention policies. Build times tracked and optimized. |
| **L3** | Incremental builds with intelligent change detection. Remote build caching shared across team. SBOM generated per build. Build performance SLOs defined and met. |
| **L4** | AI-optimized build graphs. Self-tuning build configurations based on change patterns. Predictive build pre-warming. Autonomous artifact promotion through environments. |

#### 2.12 Dependency Management & Supply Chain

| Level | Characterization |
|-------|-----------------|
| **L0** | Dependencies managed manually. No lock files or pinned versions. Transitive dependencies unknown. No vulnerability scanning of dependencies. |
| **L1** | Lock files committed. Dependabot or similar scans for known vulnerabilities. Dependency updates are manual and infrequent. No internal package registry. |
| **L2** | Automated dependency update PRs with CI validation. Internal package registry for shared libraries. Dependency licenses tracked. Update cadence defined (e.g., weekly). |
| **L3** | Dependency graph analysis across the organization. Automated compatibility testing for updates. Internal library versioning follows semver. Supply chain attestation (SLSA Level 2+). |
| **L4** | AI-driven dependency risk scoring and auto-remediation. Autonomous updates with automated rollback. Full SLSA Level 3+ supply chain security. Predictive impact analysis for dependency changes. |

### 5.3 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 3.1 | Finalize which new capabilities to add vs. integrate (decision with framework owner) | Decision document | 4h |
| 3.2 | Write full L0–L4 characterizations for each new capability | Characterization document | 16h |
| 3.3 | Define 5–7 assessment questions per new capability with KPIs, units, evidence | Question bank per capability | 20h |
| 3.4 | Add new capabilities to `scoring-criteria.json` | Updated JSON | 8h |
| 3.5 | Add new capabilities to `7-strategies-framework.md` capability tables | Updated framework doc | 4h |
| 3.6 | Update assessment forms (EN, ES, PT-BR) with new questions | Updated form files (9 files) | 12h |
| 3.7 | Update scoring formula weights documentation | Updated methodology doc | 4h |
| 3.8 | Map new capabilities to relevant strategies (S1–S7) | Updated strategy-capability matrix | 4h |

### 5.4 Acceptance Criteria

- [ ] Each new/integrated capability has practice-specific L0–L4 descriptions (not generic)
- [ ] Each new capability has ≥ 5 assessment questions with KPIs
- [ ] New capabilities are reflected in JSON, forms, and framework docs
- [ ] Strategy-capability matrix updated
- [ ] Weight recalculation documented

---

## 6. Workstream 4 — Replace Generic Maturity Levels with Practice-Specific Characterizations

**Addresses:** G-09  
**Priority:** P1 — High  
**Timeline:** Weeks 4–8

### 6.1 Problem Statement

Multiple capabilities in the assessment forms use identical, generic maturity descriptors:

```
☐ L0 - Traditional | Manual processes, no AI tools, siloed teams
☐ L1 - Starting    | Pilots underway (<20% adoption), basic automation
☐ L2 - Defined     | Scaled adoption (50%+), comprehensive automation
☐ L3 - Managed     | Wide adoption (75%+), AI agents for complex tasks
☐ L4 - Agentic     | Full integration (90%+), multi-agent, self-healing
```

This text is used verbatim for code review practices (Q9), technical debt management (Q12), and test maintenance processes (Q15) — disciplines with fundamentally different maturity indicators.

### 6.2 Capabilities Requiring Rewrite

| Capability | Form Question(s) | What Generic Text Should Become |
|---|---|---|
| 1.3 Code Review | Q9 (How are code reviews conducted?) | Review depth, reviewer assignment, approval policies, review-to-merge cycle |
| 1.4 Testing | Q15 (How are tests maintained?) | Test suite health, flaky test management, test-driven development adoption |
| 1.8 Tech Debt | Q12 (How is technical debt tracked?) | Debt inventory, refactoring cadence, debt-to-value ratios, debt budgets |
| All P2 capabilities | TBD (forms are encrypted) | DevOps-specific practice maturity per capability |
| All P3 capabilities | TBD (forms are encrypted) | Platform/AI-specific practice maturity per capability |

### 6.3 Example Rewrite: Capability 1.3 — Code Review

**Before (Generic):**

| Level | Description |
|-------|-------------|
| L0 | Manual processes, no AI tools, siloed teams |
| L1 | Pilots underway (<20% adoption), basic automation |
| L2 | Scaled adoption (50%+), comprehensive automation |
| L3 | Wide adoption (75%+), AI agents for complex tasks |
| L4 | Full integration (90%+), multi-agent, self-healing |

**After (Practice-Specific):**

| Level | Description |
|-------|-------------|
| L0 | No formal review process. Code merged without review or with rubber-stamp approvals. No branch protection. |
| L1 | PR-based reviews required for main branch. At least one reviewer per PR. Review is manual with no automation beyond build checks. |
| L2 | Review policies enforced (CODEOWNERS, minimum approvals). Automated linting, test, and security checks run on PR. Review SLAs defined. Review comments are actionable. |
| L3 | AI-assisted review suggestions (Copilot, Autofix). Reviewer assignment optimized by expertise. Review metrics tracked (time-to-review, comment density, defect escape rate). Architecture reviews for cross-cutting changes. |
| L4 | AI agents perform first-pass review with human oversight for critical paths only. Auto-fix applied for style/security issues. Review insights feed into team coaching. Near-zero defect escape rate. |

### 6.4 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 4.1 | Audit all form questions (EN) that use the generic maturity template | List of questions needing rewrite | 4h |
| 4.2 | Write practice-specific L0–L4 descriptions for each affected P1 capability | Rewritten level descriptions | 8h |
| 4.3 | Write practice-specific L0–L4 descriptions for each affected P2 capability | Rewritten level descriptions | 10h |
| 4.4 | Write practice-specific L0–L4 descriptions for each affected P3 capability | Rewritten level descriptions | 10h |
| 4.5 | Update assessment forms (EN, ES, PT-BR) with rewritten descriptions | 9 updated form files | 12h |
| 4.6 | Update `scoring-criteria.json` level descriptions to match | Updated JSON | 8h |

### 6.5 Acceptance Criteria

- [ ] Zero capabilities use the generic 5-line maturity template
- [ ] Each capability's L0–L4 levels describe domain-specific practices
- [ ] Forms, JSON, and framework docs are consistent
- [ ] Rewritten levels validated by at least one SME per pillar

---

## 7. Workstream 5 — Shift from Product-Centric to Practice-Centric Characterizations

**Addresses:** G-10  
**Priority:** P2 — Medium  
**Timeline:** Weeks 5–10

### 7.1 Problem Statement

Current maturity levels are primarily defined by tool adoption percentages:

- L1 = "<20% using tool"
- L2 = "50%+ using tool"  
- L3 = "75%+ using tool"
- L4 = "90%+ using tool"

This measures **tooling coverage**, not **engineering practice maturity**. An organization could have 90% Copilot license penetration but poor prompt engineering, no AI code review process, and no measurement of AI-assisted code quality — and still score L4.

### 7.2 Proposed Model — Dual-Axis Assessment

Each capability should be assessed on **two axes**:

| Axis | What It Measures | Example Indicators |
|------|------------------|-------------------|
| **Practice Maturity** (Primary) | How sophisticated are the engineering practices? | Process definition, review depth, automation quality, feedback loops, continuous improvement |
| **Tooling Enablement** (Secondary) | What tools support the practice and how widely adopted? | License coverage, active usage %, feature utilization, integration depth |

**Scoring:** Practice Maturity (70% weight) + Tooling Enablement (30% weight) = Capability Score

### 7.3 Example: Capability 1.1 — AI Coding Assistants

**Current (Product-Centric):**

| Level | Primary Indicator |
|-------|------------------|
| L0 | 0% licenses |
| L1 | <20% licenses |
| L2 | 50%+ licenses |
| L3 | 75%+ licenses |
| L4 | 90%+ licenses |

**Proposed (Practice-Centric with Tooling):**

| Level | Practice Maturity (70%) | Tooling Enablement (30%) |
|-------|------------------------|--------------------------|
| L0 | Developers write all code manually. No AI assistance in workflow. No awareness of AI coding tools. | No AI coding tools deployed. |
| L1 | Teams experimenting with AI-assisted coding. No guidelines for AI code review. Output used without validation. | Pilot licenses for < 20% of developers. Basic usage (autocomplete only). |
| L2 | AI coding guidelines documented. Developers validate AI suggestions before accepting. Prompt engineering basics trained. AI code included in standard review process. | 50%+ developers active. Acceptance rate tracked. Chat and inline suggestions used. |
| L3 | Custom instructions and knowledge bases configured per project. AI output quality metrics tracked. Code review specifically evaluates AI-generated code quality. Teams share prompt engineering patterns. | 75%+ adoption. Enterprise tier with knowledge bases. Agent mode for complex tasks. |
| L4 | AI agents autonomously handle coding tasks with human oversight at architectural level. Continuous prompt optimization feedback loop. AI code quality indistinguishable from human-authored. | 90%+ with full agent capabilities (PRU, Agent HQ). AI generates, reviews, tests, and deploys code. |

### 7.4 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 5.1 | Define dual-axis model (Practice Maturity + Tooling Enablement) with weighting | Model specification document | 4h |
| 5.2 | Rewrite L0–L4 for all P1 capabilities using dual-axis model | 8 capability rewrites | 16h |
| 5.3 | Rewrite L0–L4 for all P2 capabilities using dual-axis model | 10 capability rewrites | 20h |
| 5.4 | Rewrite L0–L4 for all P3 capabilities using dual-axis model | 10 capability rewrites | 20h |
| 5.5 | Update scoring formula to accommodate dual-axis weighting | Updated JSON + methodology doc | 8h |
| 5.6 | Update assessment forms with dual-axis questions | 9 form files + scoring guide | 12h |

### 7.5 Acceptance Criteria

- [ ] Every capability's L0–L4 description includes both practice and tooling dimensions
- [ ] Scoring formula documents the weighting between axes
- [ ] An organization with high tool coverage but poor practices cannot score above L2

---

## 8. Workstream 6 — Strengthen DORA/SPACE Metrics Integration

**Addresses:** G-11, G-12, G-13  
**Priority:** P2 — Medium  
**Timeline:** Weeks 6–10

### 8.1 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 6.1 | Resolve overlap between capability 2.8 (DORA Metrics) and 2.10 (Deployment Frequency) — either merge, or differentiate scope clearly | Decision + updated capability descriptions | 4h |
| 6.2 | Add DORA measurement guidance for teams not on GitHub/Azure DevOps (e.g., GitLab, Jenkins, Bitbucket) | Measurement guide appendix | 8h |
| 6.3 | Integrate SPACE framework dimensions into P1 assessment | New questions for capabilities 1.6 (DX), 1.7 (Onboarding) | 8h |
| 6.4 | Define SPACE-aligned KPIs for the scoring criteria JSON | Updated JSON with SPACE metrics | 4h |

### 8.2 SPACE Dimensions to Add

| SPACE Dimension | Where to Integrate | Proposed Questions |
|-----------------|-------------------|-------------------|
| **Satisfaction** | 1.6 (Developer Experience) | Developer satisfaction surveys? NPS/eNPS for developer tooling? |
| **Performance** | 1.4 (Testing), 2.2 (Quality Gates) | Code quality trends? Defect density? Customer-facing incident rate? |
| **Activity** | 1.1 (Copilot), 2.10 (Velocity) | PR throughput? Commit frequency? Already partially covered. |
| **Communication** | 1.5 (Knowledge Mgmt) | Cross-team knowledge sharing? PR comment quality? Documentation contribution rate? |
| **Efficiency** | 1.6 (DX), 2.1 (CI/CD) | Flow efficiency? Wait-time ratio? Context-switching frequency? |

### 8.3 Acceptance Criteria

- [ ] Capabilities 2.8 and 2.10 have clearly differentiated scopes (or merged)
- [ ] DORA measurement guidance covers at least 3 non-GitHub/ADO toolchains
- [ ] At least 3 SPACE dimensions integrated with assessment questions
- [ ] SPACE KPIs defined in scoring JSON

---

## 9. Workstream 7 — Assessment Form Improvements

**Addresses:** G-09, G-10 (form-level manifestation)  
**Priority:** P2 — Medium  
**Timeline:** Weeks 8–14

### 9.1 Tasks

| Task | Description | Deliverable | Est. Effort |
|------|-------------|-------------|-------------|
| 7.1 | Redesign form structure: add space for evidence links and assessor notes per question | Updated form template | 4h |
| 7.2 | Add "Evidence Quality" indicator to each question (Self-reported / Dashboard / Audit log) | Updated forms | 4h |
| 7.3 | Create form validation guide mapping each form question to JSON scoring criteria | Cross-reference document | 8h |
| 7.4 | Update Spanish (ES) forms with all changes from WS-4, WS-5, WS-7 | 3 updated ES forms | 8h |
| 7.5 | Update Portuguese (PT-BR) forms with all changes from WS-4, WS-5, WS-7 | 3 updated PT-BR forms | 8h |
| 7.6 | Add assessor calibration guide — how to score when evidence is ambiguous | Calibration appendix document | 6h |

### 9.2 Acceptance Criteria

- [ ] All EN forms updated with practice-specific levels, dual-axis questions, and evidence fields
- [ ] ES and PT-BR forms match EN content
- [ ] Calibration guide available for assessors
- [ ] Every form question traceable to a JSON scoring criteria entry

---

## 10. Dependency Map

```
WS-2 (Fix Files) ──────────────┐
                                ▼
WS-1 (Complete JSON) ──► WS-4 (Rewrite Generic Levels)
        │                       │
        │                       ▼
        │                 WS-5 (Practice-Centric Model)
        │                       │
        ▼                       ▼
WS-3 (New Capabilities) ──► WS-7 (Form Improvements)
                                ▲
WS-6 (DORA/SPACE) ─────────────┘
```

**Key Dependencies:**
- WS-2 must start immediately — encrypted files block understanding of P2/P3 current state
- WS-1 can start in parallel with WS-2 (using the DOCX reference appendix as source)
- WS-3 depends on WS-1 (new capabilities need to follow established JSON structure)
- WS-4 depends on WS-2 (need to see current P2/P3 form content to rewrite)
- WS-5 depends on WS-4 (practice-centric model builds on rewritten levels)
- WS-7 depends on WS-3, WS-4, WS-5, WS-6 (forms consolidate all upstream changes)

---

## 11. Milestone Schedule

| Week | Milestone | Workstreams | Key Deliverables |
|------|-----------|-------------|------------------|
| **W1–W2** | **M1: Content Accessible** | WS-2 | All `.md` files readable; encrypted content resolved |
| **W2–W4** | **M2: JSON Complete** | WS-1 | `scoring-criteria.json` covers all 28 capabilities |
| **W3–W5** | **M3: New Capabilities Defined** | WS-3 | New SE capabilities designed with L0–L4 levels |
| **W4–W6** | **M4: Generic Levels Eliminated** | WS-4 | All capabilities have practice-specific maturity levels |
| **W5–W8** | **M5: Practice-Centric Model** | WS-5 | Dual-axis scoring model implemented |
| **W6–W10** | **M6: Metrics Enhanced** | WS-6 | DORA/SPACE integrated, overlaps resolved |
| **W8–W14** | **M7: Forms Finalized** | WS-7 | All forms (EN, ES, PT-BR) updated and validated |
| **W14** | **M8: Plan Complete** | All | All workstreams closed, validation complete |

### Estimated Total Effort

| Workstream | Estimated Hours | Priority |
|------------|----------------|----------|
| WS-1: Complete JSON | 56h | P0 |
| WS-2: Fix Files | 26h | P0 |
| WS-3: New Capabilities | 72h | P1 |
| WS-4: Rewrite Levels | 52h | P1 |
| WS-5: Practice-Centric | 80h | P2 |
| WS-6: DORA/SPACE | 24h | P2 |
| WS-7: Form Improvements | 38h | P2 |
| **Total** | **348h** | |

---

## 12. Success Criteria

### Framework Completeness

- [ ] 100% of capabilities (28 current + new) have machine-readable scoring criteria in JSON
- [ ] 100% of `.md` files in the repo render correctly as Markdown
- [ ] Zero capabilities use generic/shared maturity level descriptions

### SE Practice Coverage

- [ ] Software architecture & design practices are assessed
- [ ] Requirements engineering / backlog management is assessed
- [ ] Version control strategy is assessed (branching models, trunk-based dev)
- [ ] Build engineering fundamentals are assessed
- [ ] Dependency management (beyond security scanning) is assessed

### Assessment Quality

- [ ] Every capability uses practice-specific L0–L4 characterizations
- [ ] Maturity levels measure practice sophistication, not just tool adoption %
- [ ] SPACE framework dimensions complement DORA metrics
- [ ] Capabilities 2.8 and 2.10 have no unresolved overlap
- [ ] Assessment forms include evidence quality indicators

### Multilingual Parity

- [ ] EN, ES, and PT-BR forms cover identical capabilities and questions
- [ ] New capabilities added to all 3 language variants

---

## 13. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Original DOCX authors unavailable to decrypt files | Medium | High | Use `docs/reference/docx-reference-appendix.md` as fallback content source; recreate from summaries |
| Expanding from 28 to 35 capabilities breaks existing assessments | Medium | High | Provide migration guide; make new capabilities optional in v2.x, mandatory in v3.0 |
| Dual-axis scoring model adds complexity for assessors | Medium | Medium | Provide worked examples and calibration sessions; keep forms user-friendly |
| Stakeholders resist practice-centric shift (prefer simple % metrics) | Low | Medium | Show side-by-side examples of misleading scores under current model |
| Multilingual translation delays | Medium | Low | Prioritize EN; ES and PT-BR can lag by one milestone |
| Scope creep from additional SE disciplines | Medium | Medium | Strict adherence to the gap register (G-01 through G-15); new gaps require plan amendment |

---

*This plan was generated based on a comprehensive audit of the `ai-maturity-framework` repository conducted on February 23, 2026.*
