# AI Maturity Framework - Source Documents Reference Appendix

**Version:** 1.0  
**Date:** December 7, 2025  
**Purpose:** Comprehensive summary of all .docx source documents for the AI Maturity Tracker project

---

## Table of Contents

1. [Core Assessment Framework Documents](#1-core-assessment-framework-documents)
2. [AI Transformation Roadmap Series](#2-ai-transformation-roadmap-series)
3. [Three Horizons Platform Documents](#3-three-horizons-platform-documents)
4. [Supporting & Operational Documents](#4-supporting--operational-documents)
5. [Key Framework Definitions](#5-key-framework-definitions)
6. [28 Capabilities Reference](#6-28-capabilities-reference)
7. [Scoring & Weighting Rules](#7-scoring--weighting-rules)

---

## 1. Core Assessment Framework Documents

### 1.1 ai_maturity_framework_session_guide.docx

**Purpose:** Primary facilitator guide for conducting the 6-session AI Maturity Assessment engagement with customers.

**Key Sections:**
- Session-by-session agenda and timing
- Participant requirements per session
- Scoring methodology and calibration guidance
- Evidence collection checklists
- MCEM (Microsoft Customer Engagement Model) integration

**Key Content Summary:**
- **6-Session Model:** 12 hours total discovery engagement
  - Session 1: Executive Discovery & Landscape (2h)
  - Session 2: Developer Productivity Deep Dive (2h)
  - Session 3: DevOps Lifecycle Deep Dive (2h)
  - Session 4: Application Platform Deep Dive (2h)
  - Session 5: Scoring & Gap Analysis (2h)
  - Session 6: Roadmap & Next Steps (2h)
- **Scoring Guidelines:** 0-4 scale with half-point increments allowed
- **Platform Engineering (PE) indicators** marked throughout for Three Horizons qualification

**Relevance to AI Maturity Tracker:** Defines the session structure and participant requirements that the Excel workbook should support and track.

---

### 1.2 ai_maturity_session_client_preparation_guide.docx

**Purpose:** External-facing document sent to clients before assessment sessions to ensure proper preparation and participation.

**Key Sections:**
- Introduction and framework overview
- Session-by-session preparation requirements
- Evidence and data to prepare (DORA metrics, headcount, tools inventory)
- Recommended participants by session
- Complete preparation checklist

**Key Content Summary:**
- **All 175+ assessment questions** organized by session and capability
- **Evidence requirements:** License counts, adoption dashboards, DORA metrics, test coverage reports
- **Participant mapping:** Which stakeholders attend which sessions
- **DORA Metrics Template:**
  - Deployment Frequency: Target = On-demand (multiple/day)
  - Lead Time for Changes: Target = Less than 1 hour
  - Mean Time to Recovery (MTTR): Target = Less than 1 hour
  - Change Failure Rate: Target = Less than 5%

**Relevance to AI Maturity Tracker:** Source for all assessment questions to include in the Excel workbook question bank.

---

### 1.3 ai_maturity_framework_discovery_guide.docx

**Purpose:** Detailed interview framework for assessors with maturity indicators, evidence collection guidance, and scoring calibration.

**Key Sections:**
- Session overview and objectives
- Discovery questions by capability
- Maturity level indicators (L0-L4) for each capability
- Evidence collection tips
- Red flags to watch for
- Best practices for assessment

**Key Content Summary:**
- **Maturity Level Descriptions:**
  - L0: Traditional - Manual processes, no AI tooling
  - L1: AI-Assisted - Pilot (<20% adoption), basic automation
  - L2: AI-Enhanced - 50%+ adoption, comprehensive automation
  - L3: AI-Optimized - 75%+ adoption, AI agents for complex tasks
  - L4: Agentic/Autonomous - Multi-agent systems, self-healing
- **MCEM Integration:** Maps assessment stages to sales stages
- **Red Flags:** Stated vs. Reality Gap, Pilot Purgatory, Tool Sprawl, Shadow IT, No Metrics

**Relevance to AI Maturity Tracker:** Defines maturity level criteria and scoring indicators for workbook validation.

---

### 1.4 ai_maturity_framework_discovery_assessment_questions.docx

**Purpose:** Comprehensive question bank with 180+ targeted assessment questions organized by capability.

**Key Sections:**
- Executive Discovery questions
- Pillar 1: Developer Productivity questions (8 capabilities)
- Pillar 2: DevOps Lifecycle questions (10 capabilities)
- Pillar 3: Application Platform questions (10 capabilities)
- Maturity level reference tables for each capability

**Key Content Summary:**
- **180+ assessment questions** with session mapping
- **Weight indicators:** High (3), Medium (2) per capability
- **Detailed maturity level definitions** for each of the 28 capabilities
- **Framework Alignment:** Links to Agentic DevOps Platform, GitHub Enterprise, Azure AI & Foundry

**Relevance to AI Maturity Tracker:** Primary source for the question bank in the Excel workbook.

---

### 1.5 ai_maturity_framework_implementation_guide.docx

**Purpose:** Comprehensive methodology for executing AI transformation following the assessment phase.

**Key Sections:**
- MCEM Integration Framework
- AI Maturity Transformation Methodology
- Phase 1: Modernize (0-12 months)
- Phase 2: Platformize (12-24 months)
- Phase 3: Transform (24-36 months)
- T-Shirt Sizing Framework
- Risk Mitigation Strategies

**Key Content Summary:**
- **Technology Stack by Phase:**
  - P1: GitHub Copilot, GHAS, GitHub Actions, Codespaces
  - P2: Azure Developer CLI, IDP, Azure AI Foundry, RAG Foundation
  - P3: Copilot Workspace, Semantic Kernel, SRE Agents, AI Safety
- **Success Metrics by Phase:**
  - P1: 50% Copilot adoption, >30% acceptance rate, 90%+ security remediation
  - P2: 80% platform adoption, 70% self-service, daily deployments
  - P3: 50% autonomous task completion, <1hr MTTR, <5% change failure rate
- **T-Shirt Sizing:**
  - Small: 25-100 devs, $50K-$200K, 12-18 months
  - Medium: 100-500 devs, $200K-$1M, 18-24 months
  - Large: 500-2000 devs, $1M-$5M, 24-36 months
  - X-Large: 2000+ devs, $5M+, 36+ months

**Relevance to AI Maturity Tracker:** Provides implementation timelines and investment sizing for roadmap generation.

> **📌 Update Note — February 2026 (Issue #2):** The S2 strategy section of `docs/framework/7-strategies-framework.md` has been extended with competitive differentiation and ring-awareness content that practitioners should use when positioning Foundry-based Phase 2 (Platformize) technology stacks:
>
> - **§5.2.4 SRE Agent Competitive Differentiators** — expanded table comparing Azure SRE Agent vs AWS Systems Manager/EventBridge and GCP Cloud Operations; particularly useful for customers with existing CloudWatch investments.
> - **§5.2.5 Azure Service Rings for S2 Services** — ring classifications for Foundry Agent Service, Cosmos DB (Ring 0), App Insights, Azure Monitor, SRE Agent, and Azure AI Content Safety (Ring 2). Content Safety's Ring 2 status is a practitioner action item for sovereign/regulated customers.
> - **§5.2.6 Foundry vs Bedrock AgentCore vs Vertex AI** — 12-row competitive comparison covering model catalog (11,000+), exclusive GPT-4o/o1 access, XPIA protection, state persistence, multi-agent orchestration, GA status, and billing surface; replaces improvised field talking points.
> - **§5.2.7 Microsoft Foundry Unified Stack Narrative** — the AI Factory narrative (GitHub Copilot → Agent HQ → Foundry → SRE Agent unified by Entra + App Insights + Cosmos DB); recommended for executive briefings and Phase 2 → Phase 3 roadmap presentations.
>
> When generating Phase 2 investment proposals, cross-reference the ACR ranges in §1.8 with the Foundry vs Bedrock/Vertex billing surface comparison in §5.2.6.

> **Update Note (Issue #7 — S7 Service Rings Security Architecture):** The live framework
> file (`docs/framework/7-strategies-framework.md`) extends this source document with the
> following new content in §5.7:
>
> - **§5.7.5** — Security Motions table expanded with Constrained/Sovereign and Standard
>   Enterprise ring-aware rows
> - **§5.7.9** — Azure Service Ring classification for all S7 services (GHAS, GHAzDO,
>   Defender CSPM, Defender Containers/APIs, Purview, Content Safety) + constrained
>   deployment guidance for ring-safe security baseline
> - **§5.7.10** — Competitive Security Differentiator Table (7 dimensions: Microsoft vs AWS
>   vs GCP, including code-to-cloud visibility and XPIA protection uniqueness)
> - **§5.7.11** — GHAS + Defender code-to-cloud security moat narrative
> - **§5.7.12** — Foundry AI Governance vs AWS Bedrock Guardrails vs GCP Vertex AI Safety
>   comparison (scope, XPIA, data lineage, compliance mapping)
> - **§5.7.13** — Security Motion by Ring Constraint table (4 deployment profiles:
>   constrained/sovereign, regulated enterprise, standard enterprise, Foundry without governance)
>
> The P2 Assessment Form (`templates/forms/en/AI_Maturity_Forms_P2_EN_v2.3.md`) also
> received a new §2.7 Code-to-Cloud Security & AI Governance section (Q17–20) covering
> GHAS coverage, Defender CSPM adoption, code-to-cloud integration, and ring constraints.

---

### 1.6 ai_maturity_framework_quick_reference_card.docx

**Purpose:** Single-page quick reference for field teams with framework overview, discovery questions, and scoring guidance.

**Key Content Summary:**
- **Framework Overview:** 3 Pillars, 5 Levels, 28 Capabilities
- **PE Readiness Scoring:**
  - 0.0-1.5: Three Horizons Strong Candidate
  - 1.5-2.5: Good Candidate with Hybrid Approach
  - 2.5+: Enhancement Path
- **Top Discovery Questions by Pillar**
- **T-Shirt Sizing Quick Reference**

**Relevance to AI Maturity Tracker:** Provides quick reference metrics and thresholds for dashboard displays.

---

### 1.7 ai_maturity_assessment_report_template.docx

**Purpose:** Template for generating assessment reports with findings, gaps, and recommendations.

**Key Sections:**
- Executive Summary with maturity snapshot
- Assessment Methodology
- Current State Analysis (by capability)
- Gap Analysis & Priorities
- Target Vision
- Investment Summary

**Key Content Summary:**
- **Report Structure:** Placeholders for all 28 capabilities
- **Per-Capability Format:** Evidence, Observations, Current Score, Target Score, Gap, Weight, Recommendations
- **Priority Legend:** P1 (0-6 months), P2 (6-12 months), P3 (12-24 months)
- **PE Readiness Summary** with Three Horizons recommendation

**Relevance to AI Maturity Tracker:** Template structure for automated report generation from workbook data.

---

### 1.8 ai_maturity_framework_MCEM_pipeline_creation_acr_guide.docx

**Purpose:** Product quantification and Azure Consumption Revenue (ACR) sizing guide for MCEM pipeline creation.

**Key Sections:**
- How to Use by MCEM Stage
- T-Shirt Sizing Framework
- Product Quantification by Size (S/M/L/XL)
- Azure DevOps Migration Considerations
- Assessment Methodology
- Pricing References & Sources

**Key Content Summary:**
- **ACR Ranges by Size:**
  - Small (100-1K devs): $142K-$327K annual
  - Medium (1K-5K devs): $1.68M-$7.21M annual
  - Large (5K-15K devs): $7.21M-$22.37M annual
  - X-Large (15K+ devs): $22.37M-$58.51M annual
- **Product Pricing (November 2025):**
  - GitHub Enterprise Cloud: $21/user/month
  - GitHub Copilot Business: $19/user/month
  - GitHub Copilot Enterprise: $39/user/month
  - GHAS Code Security: $30/active committer/month
  - GHAS Secret Protection: $19/active committer/month
- **Calculation Assumptions:** 50% Copilot Business, 25% Enterprise adoption, ~20% active committers

**Relevance to AI Maturity Tracker:** Provides pricing formulas for investment calculator features.

> **📌 Update Note — February 2026 (Issue #1):** The S1 strategy section of `docs/framework/7-strategies-framework.md` has been extended with four new sub-sections that complement the pricing data in this guide:
>
> - **§5.1.5 Azure Service Rings for S1 Services** — ring classifications for all S1 services; relevant when sizing for sovereign or regulated-industry customers where ring compliance affects licensing scope.
> - **§5.1.6 Competitive Positioning: GitHub vs AWS CodeCatalyst vs GCP Cloud Build** — structured comparison table for field use in competitive deals; should be used alongside GHEC/GHCP pricing from §1.8 above when building a TCO comparison.
> - **§5.1.7 Microsoft Foundry Ecosystem Bridge (S1 → S2)** — explicit connection between S1 completion and S2 (Foundry) activation; relevant when projecting downstream ACR beyond the initial S1 motion.
> - **§5.1.8 Migration Decision Matrix: GitHub Migration vs ADO Retention** — decision criteria for full migration vs. hybrid vs. ADO retention; maps to the `ADO_Seats > GHEC_Seats * 2` trigger in the MCEM pipeline creation guide.
>
> When generating investment proposals for S1-triggered accounts, cross-reference these sections with the ACR ranges in §1.8 above.

---

## 2. AI Transformation Roadmap Series

### 2.1 AI_Transformation_Roadmap_Part1_Developer_Productivity.docx

**Purpose:** Detailed implementation guide for Pillar 1 (Developer Productivity) transformation with transition plans for each capability.

**Key Sections:**
- Pillar 1 Overview (8 capabilities)
- Capability-by-capability transition plans (L0→L1, L1→L2, L2→L3, L3→L4)
- Technology products per transition
- Project milestones and success metrics
- Key risks and mitigations

**Key Content Summary:**
- **8 Developer Productivity Capabilities:**
  1. AI Coding Assistants & GitHub Copilot (Weight: 3)
  2. Development Environment Standardization (Weight: 2)
  3. Code Review Automation & Quality (Weight: 2)
  4. Testing & Test Generation (Weight: 2)
  5. Knowledge Management & Documentation (Weight: 2)
  6. Developer Experience & Cognitive Load (Weight: 3)
  7. Onboarding & Time to Productivity (Weight: 2)
  8. Code Quality Metrics & Technical Debt (Weight: 2)

- **Maturity Level Definitions (Capability 1.1 - AI Coding):**
  - L0: No AI coding tools; developers write all code manually
  - L1: Pilot AI tools with <20% developer adoption
  - L2: 50%+ developers using AI assistants daily
  - L3: 75%+ adoption with custom instructions, knowledge bases
  - L4: AI agents autonomously write, review, test, optimize code

- **Standard Milestone Structure:**
  - M0: Kickoff & Planning (Weeks 1-2)
  - M1: Infrastructure/Licensing Ready (Weeks 3-4)
  - M2: Pilot/MVP Deployed (Weeks 5-8)
  - M3: Target Adoption Achieved (Weeks 9-12)
  - M4: Metrics Validated & Sustained (Weeks 13-16)

**Relevance to AI Maturity Tracker:** Provides detailed transition plans for roadmap generation functionality.

> **Update Note (Issue #5 — S5 GHCP Market Context & Competitive Positioning):** The live
> framework file (`docs/framework/7-strategies-framework.md`) extends this source document
> with the following new content in §5.5:
>
> - **§5.5.5** — Market Context block ($419B FY2025, Q4 2025 +30% YoY, AI = ~50% of cloud
>   infrastructure spending growth; Copilot as #1 enterprise AI coding assistant)
> - **§5.5.6** — GitHub Copilot vs AWS CodeWhisperer vs Google Gemini Code Assist
>   competitive table (8 dimensions including Agent Mode, Knowledge Bases, PRU consumption)
> - **§5.5.7** — PRU → Azure Consumption Multiplier flywheel narrative (2x revenue
>   opportunity: seat expansion + downstream Azure ACR via Foundry/Cosmos DB/AKS)
> - **§5.5.8** — Azure Service Ring classification for Copilot Business, Enterprise, and
>   PRU/Coding Agent/Agent HQ
>
> The P1 Assessment Form (`templates/forms/en/AI_Maturity_Forms_P1_EN_v2.3.md`) also
> received a new §1.10 GHCP Expansion & PRU Readiness section (Q17–Q20) covering seat
> adoption rate, tier selection, agentic mode usage, and competing tool landscape.

---

### 2.2 AI_Transformation_Roadmap_Part2_DevOps_Lifecycle.docx

**Purpose:** Detailed implementation guide for Pillar 2 (DevOps Lifecycle) transformation.

**Key Sections:**
- Pillar 2 Overview (10 capabilities)
- DORA metrics baseline requirements
- Transition plans for each capability
- GitHub Actions and GHAS integration

**Key Content Summary:**
- **10 DevOps Lifecycle Capabilities:**
  1. CI/CD Pipeline Automation (Weight: 3) [PE]
  2. Test Automation & Quality Gates (Weight: 3)
  3. Security Scanning & Compliance (Weight: 3)
  4. Release Management & Deployment (Weight: 3) [PE]
  5. Observability & Monitoring (Weight: 2) [PE]
  6. Incident Response & Management (Weight: 2)
  7. Infrastructure as Code & Automation (Weight: 2) [PE]
  8. DORA Metrics & Performance (Weight: 2)
  9. Agentic DevOps & SRE Automation (Weight: 2) [PE]
  10. Deployment Frequency & Velocity (Weight: 2)

- **DORA Metrics by Level:**
  - L0: Monthly deployments, days/weeks lead time
  - L1: Weekly deployments, days lead time
  - L2: Daily deployments, hours lead time
  - L3: Multiple daily deployments, <1 hour lead time
  - L4: Continuous deployment, minutes lead time

**Relevance to AI Maturity Tracker:** Provides DevOps-specific transition plans and DORA metric targets.

> **Update Note (Issue #6 — S6 Foundry-PRU Agentic Bridge):** The live framework file
> (`docs/framework/7-strategies-framework.md`) extends this source document with the
> following new content in §5.6:
>
> - **§5.6.4** — Key Metrics table updated with competitive benchmark column (PRU vs AWS/GCP
>   equivalents; Azure ACR from PRU as unique metric)
> - **§5.6.7** — Competitive comparison table: Coding Agent vs AWS CodeWhisperer Agents vs
>   GCP Gemini Code Assist Agent Preview (7 dimensions)
> - **§5.6.8** — Azure Service Ring classification for all S6 services (Coding Agent, Agent
>   HQ, Foundry Agent Service, PRU, Cosmos DB agent state) + constrained deployment note
> - **§5.6.9** — Agent HQ → Foundry Agent Service bridge uniqueness narrative (vs AWS
>   Bedrock AgentCore and GCP Vertex AI Agents)
> - **§5.6.10** — S6 as the Agentic Revenue Engine (consumption bridge vs seat-only AWS/GCP)
>
> The P2 Assessment Form (`templates/forms/en/AI_Maturity_Forms_P2_EN_v2.3.md`) also
> received a new §2.6 Agentic Activation & PRU Readiness section (Q21–Q24) covering
> Coding Agent adoption, Agent HQ activation, Foundry integration, and PRU consumption level.

---

### 2.3 AI_Transformation_Roadmap_Part3_Application_Platform.docx

**Purpose:** Detailed implementation guide for Pillar 3 (Application Platform) transformation.

**Key Sections:**
- Pillar 3 Overview (10 capabilities)
- Cloud architecture evolution
- Platform Engineering & IDP implementation
- AI/ML Operations and AI Safety
- RAG Systems and AI Agents

**Key Content Summary:**
- **10 Application Platform Capabilities:**
  1. Cloud Architecture & Infrastructure (Weight: 2) [PE]
  2. Platform Engineering & Internal Developer Portal (Weight: 3) [PE]
  3. AI/ML Operations (MLOps) (Weight: 3) [PE]
  4. Model Evaluation & AI Safety (Weight: 3)
  5. RAG Systems & Knowledge Retrieval (Weight: 2) [PE]
  6. AI Agents & Orchestration (Weight: 3) [PE]
  7. Data Management & Governance (Weight: 2)
  8. API Management & Service Mesh (Weight: 2) [PE]
  9. Disaster Recovery & Business Continuity (Weight: 2)
  10. Cost Optimization & FinOps (Weight: 2)

- **Platform Engineering Levels:**
  - L0: No Platform - Tickets required for all infrastructure
  - L1: Basic Automation - Some automation scripts
  - L2: Emerging Platform - IDP exists, basic golden paths
  - L3: Platform Product - Comprehensive self-service
  - L4: Intelligent Platform - AI-enhanced with proactive recommendations

**Relevance to AI Maturity Tracker:** Provides platform engineering maturity definitions and AI capabilities assessment criteria.

> **Update Note (Issue #3 — S3 Three Horizons + Service Rings):** The live framework file
> (`docs/framework/7-strategies-framework.md`) extends this source document with the
> following new content in §5.3:
>
> - **§5.3.4** — Azure Service Rings × Three Horizons alignment table (Ring 0–1 per horizon,
>   with constrained-deployment guidance for H1, H2, and H3)
> - **§5.3.5** — Competitive framing table: Microsoft Three Horizons vs AWS Well-Architected
>   Modernization vs GCP App Modernization Framework (5 dimensions)
> - **§5.3.6** — H3 Foundry Ecosystem Play narrative (AKS + Foundry Agent + Cosmos DB +
>   App Insights as a fully Ring 0–1 AI factory vs AWS 5+ and GCP 4+ services)
> - **§5.3.7** — ModernizeApps Score × Ring Readiness mapping table (score bands <40 / 40–70
>   / 70–85 / >85 → horizon entry + ring constraint)
>
> The P2 Assessment Form (`templates/forms/en/AI_Maturity_Forms_P2_EN_v2.3.md`) also
> received a new §2.5 App Modernization Readiness section (Q17–Q20) to capture the data
> needed for horizon assignment during the S2/P2 discovery session.

> **Update Note (Issue #4 — S4 AI Apps Competitive Positioning):** The live framework file
> (`docs/framework/7-strategies-framework.md`) extends this source document with the
> following new content in §5.4:
>
> - **§5.4.2** — BUILD/MODERNIZE/INTEGRATE motions updated with competitive angles
>   (exclusive GPT-4o/o1 access, Semantic Kernel native integration, MCP tool support)
> - **§5.4.5** — AI Apps Competitive Differentiator Table (8 dimensions: Azure vs AWS
>   Bedrock vs GCP Vertex AI, including model catalog breadth and XPIA protection)
> - **§5.4.6** — Azure Service Ring classification for all S4 services (Cosmos DB Ring 0
>   advantage explicitly documented; Content Safety Ring 2 regional check guidance)
> - **§5.4.7** — Foundry AI Apps Flywheel narrative (exclusive models, unified SDK,
>   production-grade defaults, Ring 0 state persistence, built-in AI governance)
>
> The P3 Assessment Form (`templates/forms/en/AI_Maturity_Forms_P3_EN_v2.3.md`) also
> received a new §3.12 AI Apps & Foundry Readiness section (Q17–Q21) covering motion
> scope, model evaluation, state management, AI safety tooling, and orchestration framework.

---

### 2.4 AI_Transformation_Roadmap_Part4_Implementation_Guide.docx

**Purpose:** Operational framework for executing AI transformation with governance, templates, and success metrics.

**Key Sections:**
- Project Management Templates
- RACI Matrix Framework
- Change Management Guide
- Governance Framework
- KPIs & Success Metrics
- Risk Management Framework
- MCEM Sales Process Alignment

**Key Content Summary:**
- **Project Charter Template:** Objectives, Success Criteria, Budget, Milestones
- **RACI Framework:** Roles by phase (Modernize, Platformize, Transform)
- **Change Management:** Stakeholder analysis, communication plans, training requirements
- **Adoption Curve Expectations:** Week 1-4 (Early Adopters), Week 5-12 (Early Majority), Week 13-24 (Late Majority)
- **Success Metrics by Category:**
  - DORA Metrics, Developer Productivity, Platform Adoption, Business Outcomes
- **Risk Categories:** Adoption Resistance, Security Concerns, Integration Complexity, Skill Gaps, Governance Gaps

**Relevance to AI Maturity Tracker:** Provides governance structure and success metric definitions for workbook tracking.

> **Update Note (Issue #8 — Framework Azure Service Rings Appendix):** The live framework
> file (`docs/framework/7-strategies-framework.md`) now includes a comprehensive Azure
> Service Rings reference section (**§11.4 Azure Service Rings Reference**) with:
>
> - Complete Ring 0–2 classification for all services across all 7 strategies
> - Deployment Guidance Matrix (Global Enterprise / Sovereign Cloud / Constrained DC /
>   Standard Azure Region)
> - Strategy-Level Ring Summary table (minimum rings per strategy + optional Ring 2
>   additions)
> - Glossary entries (§11.1) for Ring 0, Ring 1, Ring 2, Ring 3, and Azure Service Rings
> - Cross-reference callouts in each strategy's Capabilities Impacted section (§5.1–§5.7)
>
> This change is particularly relevant for deployment planning in constrained, sovereign,
> or air-gapped environments — use §11.4 as the authoritative ring reference when
> advising customers on which strategies are viable given their ring constraints.

---

## 3. Three Horizons Platform Documents

### 3.1 three_horizons_battlecard.docx

**Purpose:** Competitive positioning guide for Three Horizons Platform against market alternatives.

**Key Sections:**
- Executive Summary with key differentiators
- Quick Competitive Comparison Table
- Competitor Battlecards (Backstage, Harness, Cortex, Port, FURY)
- Quick Win Talking Points
- Common Objections Quick Responses

**Key Content Summary:**
- **Key Differentiators:**
  - Complete Platform vs. Point Solution
  - 80-90% Adoption Target (vs. 10% industry average)
  - 224% ROI in 6 Months (Forrester TEI)
  - Industry Standards, Not Lock-In
  - AI-First Architecture
  - Enterprise-Ready Day One

- **Competitor Comparison:**
  | Competitor | Strength | Weakness | Three Horizons Advantage |
  |------------|----------|----------|--------------------------|
  | Backstage | Open-source, CNCF backing | 6-12mo implementation, $1M-$3M TCO | Days/weeks deployment |
  | Harness | Unified platform | Lock-in, $65-69/user | No lock-in, flexible licensing |
  | Cortex | Best scorecards | Portal only, no deployment | Complete platform |
  | Port | No-code blueprints | 3-6mo implementation | Weeks not months |
  | FURY | 30K microservices scale | Recently commercialized | Proven external customers |

**Relevance to AI Maturity Tracker:** Provides competitive context and positioning for Platform Engineering recommendations.

---

### 3.2 three_horizons_discovery_guide.docx

**Purpose:** Strategic discovery questions for Three Horizons Platform sales qualification.

**Key Sections:**
- Initial Discovery (First Meeting)
- Business Stakeholder Questions
- Technical Stakeholder Questions
- Financial Stakeholder Questions
- Developer & End-User Questions
- MEDDIC Qualification Checklist

**Key Content Summary:**
- **Discovery Philosophy:** "80% listening, 20% talking"
- **Key Questions by Stakeholder:**
  - Business: Strategic objectives, competitive pressures, AI strategy
  - Technical: Current tooling, repositories, Kubernetes usage
  - Financial: Annual DevOps spend, budget cycle, ROI requirements
  - Developer: Frustrations, onboarding time, AI assistant usage
- **MEDDIC Framework:** Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion

**Relevance to AI Maturity Tracker:** Provides discovery questions for platform engineering readiness assessment.

---

### 3.3 three_horizons_competitive_analysis.docx

**Purpose:** Deep-dive market analysis of Internal Developer Portal (IDP) competitors.

**Key Sections:**
- Market Overview (7.8-15.2B opportunity)
- Detailed Competitor Analysis
- Competitive Win Strategy
- Market Positioning Recommendations

**Key Content Summary:**
- **IDP Market Size:** $7.8-15.2B by 2033 with 22-24% CAGR
- **Key Finding:** 10% average IDP adoption vs. 96% at companies with dedicated platform teams
- **Competitor Deep Dives:** Technology capabilities, pricing, strengths, weaknesses, recommended talk tracks

**Relevance to AI Maturity Tracker:** Provides market context for platform engineering maturity assessment.

---

### 3.4 three_horizons_fud_response_guide.docx

**Purpose:** Guide for handling Fear, Uncertainty, and Doubt (FUD) objections and competitive claims.

**Key Sections:**
- Financial Objections (Too expensive, Backstage is free, No budget)
- Technical Objections (Too complex, Multi-cloud concerns, Already have Backstage)
- Organizational Objections (Lack capacity, Developer resistance, Leadership not aligned)
- Competitive FUD responses
- Post-Objection Actions

**Key Content Summary:**
- **Response Framework:** ❌ Bad Response → ✅ Good Response → 🎯 Follow-up → ⚠️ Trap to Avoid
- **Common Objections:**
  - "Too expensive" → Contextualize ROI (10% productivity = $50M/year value)
  - "Backstage is free" → Real TCO: $1.8M+ over 3 years in FTEs
  - "Too complex" → Three Horizons REDUCES complexity through integration

**Relevance to AI Maturity Tracker:** Provides objection handling guidance for platform recommendations.

---

### 3.5 three_horizons_ai_maturity_integration_guide.docx

**Purpose:** Clarifies relationship between AI Maturity Framework (assessment methodology) and Three Horizons Platform (solution).

**Key Sections:**
- Product Definitions
- How the Products Connect
- Score-Based Solution Recommendation
- Seller Decision Tree
- Quick Reference Card

**Key Content Summary:**
- **Key Principle:** AI Maturity Framework identifies the problem (current state gaps); Three Horizons Platform is ONE OF THE SOLUTIONS recommended based on assessment results
- **Phase Mapping:**
  - P1: Modernize → H1: Foundation
  - P2: Platformize → H2: Enhancement
  - P3: Transform → H3: Innovation
- **Solution Path Recommendations:**
  | Maturity Score | Recommended Path |
  |----------------|------------------|
  | L0-L2 (<2.5) | Path A: Three Horizons Platform |
  | L3 (2.5-3.4) | Path B: Enhancement with Microsoft AI |
  | L4 (>3.5) | Path C: Strategic Partnership |

- **Qualification Criteria (Green Flags):**
  - No existing IDP or fragmented point solutions
  - Seeking complete transformation
  - Multi-cloud strategy
  - Platform Engineering as strategic initiative
  - Executive sponsorship for 18-36 month transformation

**Relevance to AI Maturity Tracker:** Critical for solution recommendation logic in the workbook.

---

## 4. Supporting & Operational Documents

### 4.1 executive_overview_5W2H.docx

**Purpose:** Executive summary of the AI Maturity Framework using 5W2H structure for stakeholder communication.

**Key Sections:**
- WHAT: Framework components (28 criteria, 3 pillars, 5 levels)
- WHY: Business challenges addressed
- WHERE: Geographic scope, target profiles
- WHEN: Implementation phases
- WHO: RACI matrix, stakeholder roles
- HOW: Methodology overview
- HOW MUCH: Investment and ROI

**Key Content Summary:**
- **Framework Scope:**
  - 28 assessment criteria across 3 pillars
  - 5-level maturity model (0-4)
  - 6-session discovery engagement (12 hours)
  - 175+ targeted questions
- **Per-Assessment Investment:** ~32 hours (4 days GBB effort)
- **Expected ROI:** If 10 assessments/year generate $2M pipeline, ROI = 50:1
- **Success Metrics:**
  - Short-term (0-3 months): 100% GBBs trained, 5+ pilots, satisfaction ≥4.0
  - Medium-term (3-6 months): 10+ completed, win rate +15%, pipeline +$5M
  - Long-term (6-12 months): Standard methodology, 25+ completed, $20M+ pipeline

**Relevance to AI Maturity Tracker:** Provides executive context and ROI expectations for the framework.

---

### 4.2 email_templates_ai_maturity_assessment_customer_multilingual.docx

**Purpose:** Pre-formatted email templates in Portuguese, Spanish, and English for customer engagement.

**Key Content Summary:**
- **Three Language Versions:** PT-BR, ES, EN
- **Template Structure:**
  - Subject line
  - Assessment overview
  - Session schedule
  - Recommended participants
  - Next steps
- **Placeholders:** Client name, company name, proposed date, sender details
- **Required Attachment:** ai_maturity_session_client_preparation_guide.docx

**Relevance to AI Maturity Tracker:** Not directly relevant to workbook; used for customer communication.

---

## 5. Key Framework Definitions

### 5.1 Maturity Levels (L0-L4)

| Level | Name | Description |
|-------|------|-------------|
| L0 | Traditional | Manual processes dominate. No AI tooling. High cognitive load. |
| L1 | AI-Assisted | Pilot AI tools (<20% adoption). Basic automation. Initial metrics. |
| L2 | AI-Enhanced | 50%+ AI adoption. Comprehensive automation. Platform engineering emerges. |
| L3 | AI-Optimized | 75%+ AI adoption. AI agents for complex tasks. Predictive capabilities. |
| L4 | Agentic/Autonomous | Multi-agent systems. Self-healing. Continuous learning. Minimal human intervention. |

### 5.2 Three Pillars

| Pillar | Focus | Capabilities |
|--------|-------|--------------|
| P1: Developer Productivity | How developers write, test, and collaborate on code | 8 capabilities |
| P2: DevOps Lifecycle | How code moves from commit to production | 10 capabilities |
| P3: Application Platform | Infrastructure, platforms, and AI capabilities | 10 capabilities |

### 5.3 Transformation Phases

| Phase | Timeline | Focus |
|-------|----------|-------|
| Modernize | Months 1-12 | Foundation & Quick Wins (L0→L1, L1→L2) |
| Platformize | Months 6-24 | Scale & Standardize (L2→L3) |
| Transform | Months 18-36 | Optimize & Innovate (L3→L4) |

### 5.4 Three Horizons Mapping

| Framework Phase | Platform Horizon | Primary Outcomes |
|-----------------|------------------|------------------|
| P1: Modernize | H1: Foundation | Copilot 50%+, GHAS 100%, CI/CD automated |
| P2: Platformize | H2: Enhancement | IDP operational, 10+ golden paths, self-service <15 min |
| P3: Transform | H3: Innovation | Multi-agent systems, self-healing, autonomous operations |

---

## 6. 28 Capabilities Reference

### Pillar 1: Developer Productivity (8 Capabilities)

| ID | Capability | Weight | PE Relevant |
|----|------------|--------|-------------|
| 1.1 | AI Coding Assistants & GitHub Copilot Adoption | 3 (High) | Yes |
| 1.2 | Development Environment Standardization | 2 (Medium) | Yes |
| 1.3 | Code Review Automation & Quality | 2 (Medium) | No |
| 1.4 | Testing & Test Generation | 2 (Medium) | No |
| 1.5 | Knowledge Management & Documentation | 2 (Medium) | Yes |
| 1.6 | Developer Experience & Cognitive Load | 3 (High) | Yes |
| 1.7 | Onboarding & Time to Productivity | 2 (Medium) | Yes |
| 1.8 | Code Quality Metrics & Technical Debt | 2 (Medium) | No |

### Pillar 2: DevOps Lifecycle (10 Capabilities)

| ID | Capability | Weight | PE Relevant |
|----|------------|--------|-------------|
| 2.1 | CI/CD Pipeline Automation | 3 (High) | Yes |
| 2.2 | Test Automation & Quality Gates | 3 (High) | No |
| 2.3 | Security Scanning & Compliance (GHAS) | 3 (High) | No |
| 2.4 | Release Management & Deployment | 3 (High) | Yes |
| 2.5 | Observability & Monitoring | 2 (Medium) | Yes |
| 2.6 | Incident Response & Management | 2 (Medium) | No |
| 2.7 | Infrastructure as Code & Automation | 2 (Medium) | Yes |
| 2.8 | DORA Metrics & Performance | 2 (Medium) | No |
| 2.9 | Agentic DevOps & SRE Automation | 2 (Medium) | Yes |
| 2.10 | Deployment Frequency & Velocity | 2 (Medium) | No |

### Pillar 3: Application Platform (10 Capabilities)

| ID | Capability | Weight | PE Relevant |
|----|------------|--------|-------------|
| 3.1 | Cloud Architecture & Infrastructure | 2 (Medium) | Yes |
| 3.2 | Platform Engineering & Internal Developer Portal | 3 (High) | Yes |
| 3.3 | AI/ML Operations (MLOps) | 3 (High) | Yes |
| 3.4 | Model Evaluation & AI Safety | 3 (High) | No |
| 3.5 | RAG Systems & Knowledge Retrieval | 2 (Medium) | Yes |
| 3.6 | AI Agents & Orchestration | 3 (High) | Yes |
| 3.7 | Data Management & Governance | 2 (Medium) | No |
| 3.8 | API Management & Service Mesh | 2 (Medium) | Yes |
| 3.9 | Disaster Recovery & Business Continuity | 2 (Medium) | No |
| 3.10 | Cost Optimization & FinOps | 2 (Medium) | No |

---

## 7. Scoring & Weighting Rules

### 7.1 Weighted Score Calculation

**Formula:** `SUMPRODUCT(scores, weights) / SUM(weights)`

**Weight Distribution:**
- Weight 3 (High Impact): 8 capabilities
- Weight 2 (Medium Impact): 20 capabilities
- Total Weight Points: 64 (8×3 + 20×2)

### 7.2 Platform Engineering (PE) Readiness Calculation

**PE-Relevant Capabilities:** 14 out of 28 capabilities marked as PE-relevant

| PE Score Range | Recommendation |
|----------------|----------------|
| 0.0 - 1.5 | Three Horizons Strong Candidate - Full platform implementation |
| 1.5 - 2.5 | Three Horizons Good Candidate - Hybrid approach |
| 2.5 - 3.5 | Enhancement Path - Improve existing platform with AI |
| 3.5+ | Strategic Partnership - Co-innovation opportunities |

### 7.3 Gap Prioritization Matrix

| Gap Size | Business Impact | Implementation Effort | Priority |
|----------|-----------------|----------------------|----------|
| ≥2 levels | High | Any | P0 - Critical |
| 1-2 levels | High | Low-Medium | P1 - High |
| 1 level | Medium | Low | P2 - Medium |
| <1 level | Low-Medium | Any | P3 - Low |

### 7.4 Scoring Guidelines

1. **Evidence-Based:** All scores must be supported by documented evidence
2. **Conservative:** When uncertain between levels, choose the lower score
3. **Calibration:** Review scores across pillars to ensure coherence
4. **Consensus:** Validate scores with multiple stakeholders
5. **Half-Points:** Use 0.5 increments when capability is clearly between levels

### 7.5 T-Shirt Sizing for Investment

| Size | Developers | Annual ACR Range | Duration |
|------|------------|------------------|----------|
| Small (S) | 100-1,000 | $142K-$327K | 6-12 months |
| Medium (M) | 1,000-5,000 | $1.68M-$7.21M | 12-18 months |
| Large (L) | 5,000-15,000 | $7.21M-$22.37M | 18-30 months |
| X-Large (XL) | 15,000+ | $22.37M-$58.51M | 24-36 months |

---

## Document Cross-Reference Matrix

| Document | Assessment | Scoring | Roadmap | Pricing | Competitive |
|----------|------------|---------|---------|---------|-------------|
| Session Guide | ✓ | ✓ | | | |
| Client Prep Guide | ✓ | | | | |
| Discovery Guide | ✓ | ✓ | | | |
| Discovery Questions | ✓ | ✓ | | | |
| Implementation Guide | | | ✓ | | |
| Quick Reference | ✓ | ✓ | | | |
| Report Template | | ✓ | ✓ | | |
| MCEM Pipeline Guide | | | | ✓ | |
| Roadmap Parts 1-4 | | | ✓ | | |
| Battlecard | | | | | ✓ |
| Discovery Guide (3H) | ✓ | | | | ✓ |
| Competitive Analysis | | | | | ✓ |
| FUD Response Guide | | | | | ✓ |
| Integration Guide | | ✓ | ✓ | | ✓ |
| Executive Overview | ✓ | | | | |
| Email Templates | | | | | |

---

*This reference appendix was generated from source .docx documents on December 7, 2025. For the most current information, refer to the original source documents.*
