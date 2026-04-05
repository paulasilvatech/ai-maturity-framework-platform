# PDF & PPTX Reference Appendix
## AI Maturity Tracker Project - Source Files Analysis

**Version:** 2.0  
**Generated:** December 2025  
**Framework Owner:** Paula Silva - Global Black Belt, Software Engineering | LATAM

---

## Table of Contents

1. [AI Maturity Framework Documents](#1-ai-maturity-framework-documents)
2. [Three Horizons Platform Documents](#2-three-horizons-platform-documents)
3. [Agentic DevOps & GitHub Documents](#3-agentic-devops--github-documents)
4. [Security & DevSecOps Documents](#4-security--devsecops-documents)
5. [Azure & Infrastructure Documents](#5-azure--infrastructure-documents)
6. [Technical Installation Guides](#6-technical-installation-guides)
7. [Cross-Reference Matrix](#7-cross-reference-matrix)

---

## 1. AI Maturity Framework Documents

### 1.1 AI Maturity Level Framework - Overview - FY26.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 23 |
| **Purpose** | Executive-level presentation of the AI-Native Software Delivery Maturity Assessment framework |
| **Audience** | Customer-facing (Executives, CTO, VP Engineering) |

**Key Topics:**
- Business Challenge & AI Opportunity
- Framework Overview (3 Pillars × 5 Levels)
- Assessment Methodology
- Business Value & ROI

**Key Content:**

**Three Pillars:**
| Pillar | Focus Area | Capabilities |
|--------|------------|--------------|
| **Developer Productivity** | Individual & team effectiveness | AI coding assistants, code review automation, test generation, developer experience |
| **DevOps Lifecycle** | End-to-end automation | CI/CD, security scanning, release management, incident response |
| **Application Platform** | AI-native infrastructure | Platform engineering, MLOps, RAG systems, AI agent orchestration |

**Five Maturity Levels:**
| Level | Name | Description |
|-------|------|-------------|
| L0 | Traditional | Manual processes, no AI tooling, high toil |
| L1 | AI-Assisted | Pilot AI tools (<20% adoption), basic automation |
| L2 | AI-Enhanced | 50%+ adoption, comprehensive CI/CD, platform emerges |
| L3 | AI-Optimized | 75%+ adoption, AI agents, RAG systems, predictive insights |
| L4 | Agentic/Autonomous | Multi-agent systems, self-healing, autonomous operations |

**Quantifiable Outcomes:**
- 25-55% faster code completion with AI assistants
- 40-60% reduction in pull request cycle time
- 15-25% fewer escaped defects to production

**DORA Metrics Targets:**
| Metric | Traditional | Elite |
|--------|-------------|-------|
| Deployment Frequency | Monthly | Multiple per day |
| Lead Time for Changes | Weeks | Hours or days |
| MTTR | Hours | Minutes |
| Change Failure Rate | 15-30% | <5% |

**Relevance to AI Maturity Tracker:** Core framework document defining the complete maturity model structure, scoring methodology, and capability definitions.

---

### 1.2 ai_maturity_framework_executive_deck.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 23 |
| **Purpose** | Customer-facing executive presentation for AI Maturity Assessment |
| **Audience** | C-level executives, VP Engineering |

**Key Topics:**
1. The Business Challenge - Why AI-native software delivery matters now
2. Framework Overview - Three pillars and five maturity levels
3. Assessment Methodology - Structured discovery and scoring approach
4. Business Value & ROI - Quantifiable outcomes and industry benchmarks
5. Transformation Roadmap - Best fit approach to implementation
6. Next Steps - Journey to AI-native excellence

**Key Content:**

**Evolving DevOps Definition:**
- **DevOps:** "Union of people, process, and technology to enable continuous delivery of value to end users"
- **DevSecOps:** Same + "security as a shared responsibility"
- **Agentic DevOps:** "AI-powered agents operating as a member of your dev team to automate, optimize, and accelerate every stage of the software development lifecycle"

**Assessment Deliverables:**
- 📊 Comprehensive Assessment Report
- 🗺️ Transformation Roadmap (12-36 months)
- 💰 ROI Analysis & Business Case
- 📈 Success Metrics & KPIs

**Relevance to AI Maturity Tracker:** Primary customer-facing deck for initiating AI Maturity assessments.

---

### 1.3 ai_maturity_framework_quick_reference_card.pdf/.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PDF (1 page) & PPTX (1 slide) |
| **Purpose** | Single-page reference card for quick framework lookup |
| **Audience** | Sales, Presales, Technical Account Managers |

**Key Content:**

**28 Capabilities Quick Reference:**
- **Pillar 1 (8 capabilities):** AI Coding Assistants, Development Environment, Code Review, Testing & Test Generation, Knowledge Management, Developer Experience, Onboarding & Productivity, Code Quality & Tech Debt
- **Pillar 2 (10 capabilities):** CI/CD Pipeline Automation, Test Automation & Quality Gates, Security Scanning & Compliance, Release Management, Observability & Monitoring, Incident Response, Infrastructure as Code, DORA Metrics, Agentic DevOps, Deployment Velocity
- **Pillar 3 (10 capabilities):** Cloud Architecture, Platform Engineering & IDP, MLOps, Model Evaluation & AI Safety, RAG Systems, AI Agents & Orchestration, Data Management, API Management, Disaster Recovery, Cost Optimization & FinOps

**15 Platform Engineering [PE] capabilities tracked across all pillars**

**6-Session Discovery Model (12 hours total):**
| Session | Focus | Duration |
|---------|-------|----------|
| S1 | Executive Discovery | 2h |
| S2 | Pillar 1 Deep Dive | 2h |
| S3 | Pillar 2 Deep Dive | 2h |
| S4 | Pillar 3 Deep Dive | 2h |
| S5 | Scoring & Gap Analysis | 2h |
| S6 | Roadmap & Next Steps | 2h |

**Relevance to AI Maturity Tracker:** Essential quick-reference for field teams during customer engagements.

---

### 1.4 ai_maturity_session_client_preparation_guide.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 25 |
| **Purpose** | Complete preparation guide for customers before assessment sessions |
| **Audience** | Customer technical and business stakeholders |

**Key Topics:**
- What We Will Assess (28 capabilities across 3 pillars)
- Maturity Level Definitions (L0-L4)
- Platform Engineering Focus [PE] markers
- Complete Preparation Checklist

**Session-by-Session Questions:**

**Session 1: Executive Discovery (2h)**
- Strategic Context questions
- Organizational Structure
- Current State Overview

**Session 2: Developer Productivity - Pillar 1 (2h)**
| Capability | Sample Questions |
|------------|------------------|
| [PE] 1.1 AI Coding Assistants | Copilot license %, acceptance rate, usage metrics |
| [PE] 1.2 Dev Environment | Codespaces availability, onboarding time |
| 1.3 Code Review | PR cycle time, automated checks |
| 1.4 Testing | Test coverage %, AI test generation |
| [PE] 1.5 Knowledge Management | Developer portal, documentation quality |
| [PE] 1.6 Developer Experience | Tool count, cognitive load |
| [PE] 1.7 Onboarding | Time to first commit, self-service level |
| 1.8 Code Quality | Tech debt tracking, quality gates |

**Session 3: DevOps Lifecycle - Pillar 2 (2h)**
- DORA Metrics to prepare
- CI/CD Pipeline Automation
- Security Scanning & Compliance
- Incident Response

**Session 4: Application Platform - Pillar 3 (2h)**
- Cloud Architecture
- Platform Engineering & IDP
- MLOps & AI Safety
- RAG Systems & AI Agents

**Relevance to AI Maturity Tracker:** Defines all 150+ discovery questions used in assessment sessions.

---

## 2. Three Horizons Platform Documents

### 2.1 Three Horizon - Platform Engineering Playbook - EN - Internal Only - Shared.pdf/.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PDF (19 pages) & PPTX (19 slides) |
| **Purpose** | Internal playbook for Three Horizons platform engineering approach |
| **Audience** | Internal (Microsoft, Red Hat, GitHub teams) |

**Key Content:**

**Platform Engineering Definition:**
> "Platform engineering is a practice, built on the principles of DevSecOps, that seeks to improve security, compliance, costs, and time to deliver value to the business for each development team through enhanced developer experiences and self-service in a secure, governed framework. It's a product-oriented mindset, with a set of tools and systems to support it."

**Three Horizons Framework:**
| Horizon | Focus | Timeframe |
|---------|-------|-----------|
| H1 (Present) | Optimizing current platform capabilities | Immediate value |
| H2 (Near Future) | Internal developer platforms, golden paths | Emerging capabilities |
| H3 (Future) | AI-powered developer experiences | Transformative innovations |

**Key Differentiators:**
- Unified Portal: Red Hat Developer Hub on ARO or AKS
- Complete Automation: GitHub Actions + ARM templates
- Flexibility: Deploy on AKS, ARO, or both
- Developer Experience: GitHub Copilot integration

**Measured Outcomes:**
- 40% faster application delivery through standardized golden paths
- 65% reduction in compliance issues through built-in governance
- Environment provisioning reduced from days to minutes
- 30% more features delivered per quarter through self-service

**Platform Components:**
- **Red Hat Developer Hub:** Software Catalog, Templates, TechDocs
- **GitHub Enterprise:** Copilot, Advanced Security
- **Azure:** Landing Zones, AKS/ARO, AI Foundry

**Relevance to AI Maturity Tracker:** Defines the transformation platform that implements maturity improvements.

---

### 2.2 Three Horizon - Solution Play - FY26 - Complete - Customer Version.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 67 |
| **Purpose** | Complete customer-facing presentation for Three Horizons solution |
| **Audience** | Customer decision-makers |

**Key Topics:**
- Developer Experience Challenges
- Platform Engineering Introduction
- Three Horizons Solution Overview
- Implementation Approach

**Key Challenges Addressed:**
- Poor developer experience (teams have limited bandwidth)
- Organizational waste (wasteful reworking of solved problems)
- Scaling limits (approved projects take days to weeks)
- Tribal knowledge and organizational amnesia

**Four Key Developer Experience Areas:**
1. **Talent & Happiness** - Developer satisfaction
2. **Collaboration & Scale** - Team efficiency
3. **Trust & Quality** - Code reliability
4. **Speed & Innovation** - Time to market

**Focus Metrics:**
- MTTR for incidents, security, and compliance bugs
- DORA metrics
- Code velocity
- Open Source & Inner Source contributions
- NSAT (Net satisfaction score)

**Relevance to AI Maturity Tracker:** Customer-facing value proposition for platform engineering transformation.

---

### 2.3 Three Horizon - Solution Play - Customer Deck - PT.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 36 |
| **Purpose** | Portuguese (Brazil) version of customer deck |
| **Audience** | Brazilian/Portuguese-speaking customers |

**Key Content:** Same as English version, translated to Portuguese with localized terminology.

**Relevance to AI Maturity Tracker:** LATAM market enablement for Portuguese-speaking customers.

---

### 2.4 Three Horizon - Solution Play - Customer Deck - ES.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 36 |
| **Purpose** | Spanish version of customer deck |
| **Audience** | Spanish-speaking LATAM customers |

**Key Content:** Same as English version, translated to Spanish with localized terminology.

**Relevance to AI Maturity Tracker:** LATAM market enablement for Spanish-speaking customers.

---

### 2.5 three_horizons_ai_maturity_integration_guide.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | ~15 |
| **Purpose** | Integration guide connecting AI Maturity Framework to Three Horizons |
| **Audience** | Internal teams, implementation consultants |

**Key Content:**

**Maturity Level → Horizon Mapping:**
| Maturity Level | Recommended Horizon Focus |
|----------------|---------------------------|
| L0-L1 | H1: Foundation & GitHub migration |
| L1-L2 | H1 + H2: IDP implementation |
| L2-L3 | H2 + H3: AI-powered platform |
| L3-L4 | H3: Agentic DevOps |

**Relevance to AI Maturity Tracker:** Bridges assessment results to actionable transformation recommendations.

---

### 2.6 three_horizons_battlecard.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 17 |
| **Purpose** | Competitive battlecard for sales teams |
| **Audience** | Internal (Sales, Presales, GBBs) |

**Key Topics:**
- Competitive positioning vs. Backstage, Harness IDP, Cortex.io, Port, FURY
- Talk tracks and objection handling
- Win strategies

**Detailed Competitor Analysis:**

**vs. Backstage (CNCF/Spotify):**
| Their Strengths | Their Weaknesses |
|-----------------|------------------|
| 400+ plugins, largest ecosystem | 6-12 months implementation |
| CNCF backing | $1M-$3M TCO over 3 years |
| Unlimited customization | 10% average adoption rate |
| No licensing costs | Requires 3-6 FTEs maintenance |

**vs. Cortex.io:**
| Their Strengths | Their Weaknesses |
|-----------------|------------------|
| Most comprehensive scorecards (CQL) | $65/user/month pricing |
| 96% adoption at BigCommerce | Catalog and scorecards only |
| 224% ROI (Forrester TEI) | No TechDocs, hourly data updates |

**vs. Port (getport.io):**
| Their Strengths | Their Weaknesses |
|-----------------|------------------|
| No-code/low-code excellence | 3-6 months production readiness |
| Flexible blueprint data modeling | Portal and automation only |
| Freemium model | No native AI capabilities |

**vs. Harness IDP:**
| Their Strengths | Their Weaknesses |
|-----------------|------------------|
| Unified platform (CI/CD/Security/Cost) | Platform dependency (vendor lock-in) |
| Zero operational burden (SaaS) | Minimum 20 developer licenses |
| AIDA AI across SDLC | $65-69/user/month |

**Relevance to AI Maturity Tracker:** Competitive intelligence for positioning assessments.

---

### 2.7 three_horizons_competitive_analysis.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 15 |
| **Purpose** | Detailed market and competitive analysis |
| **Audience** | Internal (Strategy, Sales Leadership) |

**Key Content:**

**Market Overview:**
- **2024 Market Size:** $1.2-2.1 billion
- **2033 Projection:** $7.8-15.2 billion
- **CAGR:** 22-24%
- **Gartner Prediction:** 80% of large software organizations will establish platform engineering teams by 2026 (up from 45% in 2022)

**Market Drivers:**
| Driver | Impact |
|--------|--------|
| Tool Sprawl | 75% developers lose 6-15 hours weekly navigating 7.4+ tools (~$1M/year per 50 engineers) |
| Ticket Ops Bottlenecks | 78% wait 1+ days for DevOps assistance |
| Developer Productivity | 87% of DevOps leaders prioritize increasing productivity |
| AI-First Development | 94% see AI as essential to platform success |

**Three Horizons Differentiators:**
1. Complete Platform, Not Just Portal
2. Production-Ready from Day One (days/weeks vs. 6-12 months)
3. No Vendor Lock-In
4. AI-First Architecture
5. Enterprise-Grade Security by Default
6. True Multi-Cloud Support
7. Unified Cost Management
8. Transformation Approach (methodology + technology)

**Relevance to AI Maturity Tracker:** Market context and competitive positioning for strategic conversations.

---

### 2.8 three_horizons_discovery_guide.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 9 |
| **Purpose** | Discovery question guide for sales and presales |
| **Audience** | Internal (Sales, Presales, GBBs) |

**Key Topics:**
- Initial Discovery Questions
- Business Stakeholder Questions
- Technical Stakeholder Questions
- Financial Stakeholder Questions
- Developer & End-User Questions
- MEDDIC Qualification Checklist

**Discovery Questions by Stakeholder:**

**Business Stakeholders (CIO, CTO, VP Engineering):**
- Top business objectives for next 12-24 months?
- Cloud strategy? (Azure-first, multi-cloud, hybrid?)
- AI strategy importance in software development?

**Technical Stakeholders (Architects, DevOps Leaders):**
- Source control system? (Azure DevOps, GitLab, GitHub, Bitbucket?)
- CI/CD tools? (Azure Pipelines, Jenkins, GitHub Actions, GitLab CI?)
- Kubernetes orchestration? (AKS, ARO, EKS, GKE, OpenShift?)

**Financial Stakeholders (CFO, Finance):**
- Current annual spend on DevOps tooling?
- ROI or payback period requirements?
- Budget process and cycle?

**MEDDIC Qualification:**
- **M**etrics: What metrics define success?
- **E**conomic Buyer: Who has budget authority?
- **D**ecision Criteria: What criteria for selection?
- **D**ecision Process: Approval timeline?
- **I**dentify Pain: Compelling event?
- **C**hampion: Internal advocate?

**Relevance to AI Maturity Tracker:** Discovery methodology for qualifying opportunities.

---

### 2.9 three_horizons_fud_response_guide.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 20 |
| **Purpose** | Objection handling and FUD (Fear, Uncertainty, Doubt) response guide |
| **Audience** | Internal (Sales, Presales, GBBs) |

**Key Topics:**
- Financial Objections
- Technical Objections
- Organizational Objections
- Competitive FUD
- Sales Traps to Avoid
- Win-Loss Patterns

**Common Objections & Responses:**

**Financial Objections:**

| Objection | Response Framework |
|-----------|-------------------|
| "Too expensive ($30-50M+)" | Contextualize: 5,000 devs × $100K/year = $500M. 10% productivity gain = $50M value. 60-70% represents planned investments. |
| "Backstage is free" | Real TCO: 4 FTEs × $150K × 3 years = $1.8M + $300K infrastructure = $2.1M+ |
| "No budget approved" | Reallocate (consolidate tools), Phase across fiscal years, Build business case |
| "ROI unclear" | Three dimensions: Developer productivity (55% faster), Tool consolidation ($1M/year per 50 engineers), Attrition reduction (15-20% lower turnover) |

**Technical Objections:**

| Objection | Response Framework |
|-----------|-------------------|
| "Too complex" | Current state = 10-15 disconnected tools. Three Horizons = 3 integrated platforms. Complexity = lack of integration. |
| "Multi-cloud concerns" | RHDH = multi-cloud by design. GitHub = cloud-agnostic. Azure = optional. |
| "Already have Backstage/Port" | Option 1: Integrate. Option 2: Incremental upgrade to RHDH. Option 3: Coexistence. |

**Organizational Objections:**

| Objection | Response Framework |
|-----------|-------------------|
| "Lack capacity/resources" | Professional Services, Partner ecosystem, Gradual upskilling, Self-service reduces load |
| "Developer resistance" | Early communication, Smooth migration, Quick wins (Copilot day 1), Training |
| "Leadership not aligned" | Stakeholder mapping, Tailored value props by role, AI Maturity Assessment for common ground |

**Relevance to AI Maturity Tracker:** Objection handling playbook for assessment conversations.

---

### 2.10 three_horizons_market_analysis.pdf & Market_Analysis.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Purpose** | Market analysis and opportunity sizing |
| **Audience** | Internal (Strategy, Sales Leadership) |

**Key Content:**
- IDP Market sizing and growth projections
- Competitive landscape analysis
- Customer segment analysis
- Go-to-market strategy recommendations

**Relevance to AI Maturity Tracker:** Market context for strategic positioning.

---

## 3. Agentic DevOps & GitHub Documents

### 3.1 Reimagining software development with AI and Agentic DevOps - FY26 - Rv - November - Compress.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | ~50+ |
| **Purpose** | Comprehensive deck on AI-native development and Agentic DevOps |
| **Audience** | Customer-facing (Technical) |

**Key Content:**

**The AI Shift:**
- AI is reshaping from cost center to strategic differentiator
- 50% of enterprises using generative AI will launch agentic AI pilots by 2027

**AI Transformation of Developer Experience:**
1. Evolve from AI-infused to AI-native
2. Increase productivity with AI across the software lifecycle
3. Accelerate delivery of AI apps and agents

**Shift from Traditional to AI-Native:**
| From | To |
|------|-----|
| Single model | Multi-model |
| Simple POCs | Automated agentic workflows |
| Point-in-time ROI | Continuous improvement |
| Manual coding | Adaptive reasoning agents |
| Reactive monitoring | Proactive observability |
| Human-driven deployment | Dynamic AI-driven orchestration |

**New Gen Developers:**
- Build using AI (AI-assisted onboarding, development, deployment)
- Build AI into apps (increasingly intelligent applications)
- Roles shifted to shaping ethical, innovative, responsible AI deployment

**Relevance to AI Maturity Tracker:** Defines Agentic DevOps vision for L3-L4 maturity levels.

---

### 3.2 Agentic DevOps L200 deck.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 61 |
| **Purpose** | Level 200 technical training on Agentic DevOps |
| **Audience** | Technical (Developers, DevOps Engineers, Architects) |

**Key Topics:**
- Software Development Complexity Challenges
- AI-Native Development Experience
- GitHub Copilot Evolution (Waves 1-3)
- Agent Mode, GitHub Spark, Coding Agent
- AI Across the Software Lifecycle

**Agentic DevOps Definition:**
> "AI-powered agents operating as a member of your dev and ops teams, automating, optimizing, and accelerating every stage of the software lifecycle. Autonomous and semi-autonomous agents work together to solve routine and complex tasks, bringing apps to market faster, increasing code quality and security, removing repetitive development tasks, reducing technical debt and reframing the economics of operating, maintaining and modernizing apps in production."

**GitHub Copilot Waves:**
| Wave | Era | Focus |
|------|-----|-------|
| Wave 1 | Today | Pair programmers, Code completion |
| Wave 2 | Near | Peer programmers, Agentic SDLC |
| Wave 3 | Future | Teams + agents, Hybrid teams |

**Key Capabilities:**
- **Agent Mode:** Multi-step coding tasks directly from IDE
- **GitHub Spark:** Natural language to full-stack apps
- **Coding Agent:** Autonomous code generation and testing

**Platform Components:**
- AI-native development experience (GitHub Copilot, VS Code, Azure AI Toolkit)
- AI across software lifecycle (GitHub Actions, GitHub Advanced Security)
- Accelerated AI app delivery (Microsoft Foundry, AI Red Teaming Agent)

**Relevance to AI Maturity Tracker:** Technical deep-dive for L3-L4 Agentic DevOps capabilities.

---

### 3.3 Agentic Workflows - GitHub Actions - CICD - Reactor V4.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 24 |
| **Purpose** | Technical presentation on natural language CI/CD with GitHub Actions |
| **Audience** | Technical (DevOps Engineers, Platform Engineers) |

**Key Topics:**
- Evolution of CI/CD (1990s → 2024+)
- Agentic Workflows concept
- 3-Layer Framework (Markdown Prompts + Agentic Primitives + Context Engineering)
- APM (Agent Package Manager)

**Evolution of CI/CD:**
| Era | Approach |
|-----|----------|
| 1990s | Manual Deployment (scripts, FTP) |
| 2000s | Continuous Integration (Jenkins) |
| 2010s | CI/CD Pipelines (GitHub Actions, YAML) |
| 2024+ | AI-Native CI/CD (Agents, context-aware automation) |

**What Are Agentic Workflows?**
> "A form of natural language programming over GitHub. Describe desired behavior in plain language instead of writing bespoke scripts."

**How it works:**
- Natural language instructions compiled into executable GitHub Actions workflows
- Commit a markdown file to `.github/workflows` and agentic things "start happening"

**3-Layer Framework:**
1. **Markdown Prompts:** Structured natural language using Markdown syntax
2. **Agentic Primitives:** `.instructions.md`, `.chatmode.md`, `.prompt.md`, `.spec.md`
3. **Context Engineering:** Session splitting, modular instructions, memory-driven dev

**Chat Modes (Security Through Boundaries):**
| Mode | Can | Cannot |
|------|-----|--------|
| Architect | Research, plan, document | Execute code, deploy |
| Backend Engineer | API, database, tests | Modify frontend UI |
| Frontend Engineer | UI, components, assets | Access databases, APIs |

**APM (Agent Package Manager):**
```bash
# Install APM
curl install.sh | sh

# Setup runtimes
apm runtime setup copilot
apm runtime setup codex

# Compile & run
apm compile
apm run sec-review --param pr=123
```

**Relevance to AI Maturity Tracker:** Advanced L4 capability for natural language CI/CD automation.

---

### 3.4 GitHub and Microsoft Foundry Customer Presentation.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 34 |
| **Purpose** | Customer presentation on GitHub + Azure AI Foundry integration |
| **Audience** | Customer-facing (Technical Decision Makers) |

**Key Topics:**
- AI Shift and Agentic AI trend
- GitHub + Microsoft Foundry integration
- AI-native development experience
- Building AI apps and agents

**Key Statistics:**
- 180M+ Developers on GitHub
- 90% of Fortune 100 use GitHub Copilot
- 26M+ GitHub Copilot users
- 50% of enterprises will launch agentic AI pilots by 2027

**Microsoft Solution Stack:**
| Layer | Components |
|-------|------------|
| AI-Native Development | GitHub Copilot, VS Code, Azure AI Toolkit, GitHub Models |
| Build & Orchestrate Multi-Agent | GitHub Codespaces, Foundry Agent, GitHub Actions |
| Secure Production-Ready Platform | GitHub Advanced Security, AI Red Teaming Agent, Azure AI Tracing |

**Ideation to Production Flow:**
1. **GitHub Platform:** Copilot (accelerate coding), Models (rapid prototyping), Advanced Security (safety/compliance), Actions (automate build/test)
2. **Microsoft Foundry:** Model catalog, AI services, Content safety, Continuous monitoring

**Relevance to AI Maturity Tracker:** L3-L4 Application Platform capabilities for AI app development.

---

### 3.5 GitHub-Pipelines-Agent-Copilot-Foundry-integration.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 1 (Architecture Diagram) |
| **Purpose** | Architecture reference for Azure AI Foundry Agent in GitHub Actions |
| **Audience** | Technical (Architects, DevOps Engineers) |

**Key Content:**

**Integration Architecture:**
```
GitHub Actions → authenticate & execute → Azure AI Foundry Agent
                                              ↓
                                         LLM + Instructions + Tools
                                              ↓
                                         Tool calls → agent output
                                              ↓
                                         Storage/DB update
```

**Reference Implementation:** https://github.com/jacwu/azure-aifoundry-playwright-automation

**Relevance to AI Maturity Tracker:** Reference architecture for L3-L4 AI agent integration in CI/CD.

---

### 3.6 Spec-Kit.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 24 |
| **Purpose** | Specification-driven development methodology for AI-native coding |
| **Audience** | Technical (Developers, Architects) |

**Key Topics:**
- Spec-Driven Development methodology
- Stages of AI Native Development
- Core Process (Specify → Plan → Task → Implement)

**Stages of AI Native Development:**
1. AI Assistant
2. Vibe Coding
3. Prompt Engineering
4. Context Engineering
5. **Spec Driven Development** (most mature)

**The Challenge with "Vibe Coding":**
| Risk | Description |
|------|-------------|
| Scale & Maintenance | Spaghetti code risk makes systems hard to maintain |
| Prototype Gap | Promising starts stall before production-ready |
| Context Loss | AI lacks sustained technical context |
| Collaboration Friction | Decisions become untraceable |

**Spec-Driven Development Core Process:**
| Phase | Activity | Owner |
|-------|----------|-------|
| Specify | Define what & why (user stories, goals, success criteria) | Product Manager/Business Owner |
| Plan | Design the how (tech stack, architecture, data models) | Architect |
| Task | Break plan into small, executable, traceable tasks | Dev Lead/Dev Team |
| Implement | Execute tasks and validate against spec | Developer/Coding Agent |

**Benefits:**
- Enforces architectural consistency
- Every key decision is logged (accelerates onboarding)
- Dependencies identified during planning (not implementation)
- Enables AI to tackle larger, more complex modules

**GitHub Reference:** https://github.com/github/spec-kit

**Relevance to AI Maturity Tracker:** Methodology for L3-L4 AI-native development practices.

---

## 4. Security & DevSecOps Documents

### 4.1 Securing Software Development with DevSecOps Customer Presentation.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 258 |
| **Purpose** | Comprehensive DevSecOps and GitHub Advanced Security presentation |
| **Audience** | Customer-facing (Security, DevOps, Development) |

**Key Topics:**
- DevSecOps definition and benefits
- Shifting security left
- GitHub Advanced Security capabilities
- Code-to-cloud security

**Key Statistics:**
- **80%** reduction in security incidents by extending security to development
- **60x** cost difference: fixing defect in production vs. development
- **62%** of enterprises don't integrate security in development phase

**Remediation Costs by SDLC Stage:**
| Stage | Cost |
|-------|------|
| Development | $80 |
| Build | $240 |
| Test Q/A | $960 |
| Production | $7,600 |
| Breach | Millions |

**DevSecOps Definition:**
> "DevSecOps is an evolution in the way development organizations approach security by introducing a security-first mindset culture, and automating security into every phase of the software development lifecycle from design to delivery."

**Barriers to DevSecOps Adoption:**
1. Organization and team gaps
2. Skill and knowledge gaps
3. Solutions aren't built for developers

**Relevance to AI Maturity Tracker:** Security scanning and compliance capabilities across all maturity levels.

---

### 4.2 GHAS and MDC integration - MDC Office hours.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 25 |
| **Purpose** | GitHub Advanced Security + Microsoft Defender for Cloud integration |
| **Audience** | Technical (Security Teams, DevOps) |

**Key Topics:**
- GHAS and MDC native integration
- Code-to-cloud security approach
- AI duality in security (villain vs. hero)
- Mapping runtime to code repo

**The Great Divide:**
| CISO | CTO |
|------|-----|
| Risk Reduction & Prevention | Innovation & Productivity |

**AI Duality Challenge:**
- AI code generation enables 5x-10x code throughput
- Without corresponding security scaling = "Collapse of AppSec"
- Solution: AI-powered security to match AI-powered development

**Integration Pain Points:**
| Microsoft Defender for Cloud | GitHub |
|------------------------------|--------|
| Security alert fatigue | Lack of prioritization |
| Fix ownership | Lack of context |
| Dev mobilization | Remediation speed |

**Secure the Next Decade:**
- **Get Secure:** Identify and remediate existing vulnerabilities
- **Stay Secure:** Continuous security throughout development lifecycle

**Relevance to AI Maturity Tracker:** L2-L4 security scanning and compliance integration.

---

### 4.3 SREAgent-LevelUp.pptx

| Attribute | Value |
|-----------|-------|
| **Type** | PPTX |
| **Slides** | 25 |
| **Purpose** | Azure SRE Agent capabilities and implementation |
| **Audience** | Technical (SRE, DevOps, Operations) |

**Key Statistics (Internal):**
- 221 3P agents across 183 customer subscriptions
- 319 1P agents across 216 internal subscriptions
- 7,000+ incidents mitigated
- 18,500 incidents enriched
- 10,500 engineering hours saved

**AI Agents at Microsoft:**
| Type | Control Level | Examples |
|------|--------------|----------|
| Build your own Agent | High (IaaS) | BYO hosting, framework, LLM |
| Microsoft Agent Platforms | Medium (PaaS) | Azure AI Foundry Agent Service, Copilot Studio |
| Purpose Built Agents | Low (SaaS) | GitHub Copilot, Azure SRE Agent |

**Agentic DevOps Agents:**
- **Azure SRE Agent:** AI-powered operator, continuously monitoring and optimizing apps in production
- **GitHub Copilot SWE Agent:** AI-powered peer programmer across software lifecycle

**Azure SRE Agent Capabilities:**
1. Understand and diagnose Azure resources (ACA, Function apps, AKS, APIM, PostgreSQL)
2. Perform root cause analysis (Azure Monitor, dependency mapping, activity logs)
3. Mitigate incidents (with user approval)
4. Automate incident management (Azure Monitor alerts connected by default)

**Data Sources:**
- Telemetry, logs, traces from Azure Monitor
- Source code, IaC templates, deployments from GitHub/Azure DevOps

**Relevance to AI Maturity Tracker:** L3-L4 Agentic DevOps and SRE capabilities.

---

## 5. Azure & Infrastructure Documents

### 5.1 FY26-MCEM-Azure-Pipeline-Walking-Deck.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 117 |
| **Purpose** | Azure Consumption Pipeline execution guidance (MCEM methodology) |
| **Audience** | Internal (Azure Sales, CSU, STU, ATU) |

**Key Topics:**
- MCEM Stages and Qualification
- Pipeline Generation
- Execution & Ownership Transitions
- Consumption Pipeline Milestones
- MACC Consumption Pipeline

**MCEM Stages:**
| Stage | Name | Exit Criteria |
|-------|------|---------------|
| 1 | Listen & Consult | Qualified Opportunity |
| 2 | Inspire & Design | Customer aligned to solution |
| 3 | Empower & Achieve | Customer agreement in place |
| 4 | Realize Value | Outcomes met, baseline metrics |
| 5 | Manage & Optimize | Completed, next steps identified |

**Pipeline Ownership by Role:**
- **ATU (AE/ATS):** Creates Stage 1 pipeline, transitions to STU when qualified
- **DES (Digital Enterprise Sales):** Creates pipeline in Stages 1-3 (Majors Growth)
- **STU (Specialist/Solution Engineer):** Creates pipeline in Stages 2-3
- **CSU (CSA/CSAM):** Creates expansion pipeline in Stages 4-5

**Relevance to AI Maturity Tracker:** MCEM integration for pipeline and opportunity tracking.

---

## 6. Technical Installation Guides

### 6.1 Red_Hat_Developer_Hub-1.8-Installing_Red_Hat_Developer_Hub_on_Microsoft_Azure_Kubernetes_Service_AKS-en-US.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 22 |
| **Purpose** | Technical installation guide for RHDH on AKS |
| **Audience** | Technical (Platform Engineers, DevOps) |

**Key Topics:**
- Installing RHDH Operator on AKS using OLM
- Provisioning custom configuration
- Exposing RHDH instance on AKS

**AKS-Specific Differences from OpenShift:**
- OLM framework and Red Hat Container Registry not built-in
- Red Hat Container Registry pull-secret not managed globally
- Ingresses replace OpenShift Routes

**Installation Steps:**
1. Create `rhdh-operator` namespace
2. Create pull secret for `registry.redhat.io`
3. Create catalog source with Red Hat operators
4. Create operator group
5. Create subscription to install RHDH Operator
6. Configure custom `app-config.yaml`

**Relevance to AI Maturity Tracker:** Implementation guide for H2 (Platform Engineering) on AKS.

---

### 6.2 Red_Hat_Developer_Hub-1.8-Installing_Red_Hat_Developer_Hub_on_OpenShift_Container_Platform-en-US.pdf

| Attribute | Value |
|-----------|-------|
| **Type** | PDF |
| **Pages** | 17 |
| **Purpose** | Technical installation guide for RHDH on OpenShift |
| **Audience** | Technical (Platform Engineers, DevOps) |

**Key Topics:**
- Installing RHDH with Operator (OperatorHub)
- Installing RHDH with Helm chart
- Configuration and deployment

**Installation Methods:**
| Method | Description |
|--------|-------------|
| Operator | Uses OLM for automated subscription updates |
| Helm chart | Manual installation, works on both OpenShift and Kubernetes |

**Prerequisites:**
- OpenShift Container Platform 4.16 to 4.19
- Administrator access
- Appropriate roles and permissions

**Relevance to AI Maturity Tracker:** Implementation guide for H2 (Platform Engineering) on OpenShift/ARO.

---

## 7. Cross-Reference Matrix

### Document-to-Capability Mapping

| Document | L0 | L1 | L2 | L3 | L4 | Pillar 1 | Pillar 2 | Pillar 3 |
|----------|----|----|----|----|----|---------:|:--------:|:---------|
| AI Maturity Framework Overview | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Executive Deck | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Quick Reference Card | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Client Preparation Guide | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Three Horizons Playbook |   |   | ✓ | ✓ | ✓ |   | ✓ | ✓ |
| Solution Play Decks |   |   | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Battlecard (Internal) |   |   | ✓ | ✓ | ✓ |   |   | ✓ |
| Competitive Analysis |   |   | ✓ | ✓ | ✓ |   |   | ✓ |
| Discovery Guide |   | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| FUD Response Guide |   |   | ✓ | ✓ | ✓ |   |   |   |
| Agentic DevOps L200 |   |   |   | ✓ | ✓ | ✓ | ✓ |   |
| Agentic Workflows |   |   |   | ✓ | ✓ |   | ✓ |   |
| GitHub + Foundry |   |   |   | ✓ | ✓ | ✓ |   | ✓ |
| Spec-Kit |   |   |   | ✓ | ✓ | ✓ |   |   |
| DevSecOps Presentation | ✓ | ✓ | ✓ | ✓ | ✓ |   | ✓ |   |
| GHAS + MDC Integration |   |   | ✓ | ✓ | ✓ |   | ✓ |   |
| SRE Agent |   |   |   | ✓ | ✓ |   | ✓ |   |
| MCEM Pipeline Deck |   | ✓ | ✓ | ✓ | ✓ |   |   |   |
| RHDH on AKS |   |   | ✓ | ✓ | ✓ |   |   | ✓ |
| RHDH on OpenShift |   |   | ✓ | ✓ | ✓ |   |   | ✓ |

### Document Usage by Engagement Phase

| Phase | Documents |
|-------|-----------|
| **Discovery** | Executive Deck, Quick Reference Card, Discovery Guide, Client Preparation Guide |
| **Assessment** | AI Maturity Framework Overview, Client Preparation Guide |
| **Analysis** | Competitive Analysis, Battlecard, Market Analysis |
| **Recommendation** | Three Horizons Playbook, Solution Play Decks, Integration Guide |
| **Objection Handling** | FUD Response Guide, Battlecard |
| **Technical Deep Dive** | Agentic DevOps L200, Agentic Workflows, DevSecOps, GHAS+MDC, SRE Agent |
| **Implementation** | RHDH Installation Guides, Spec-Kit, GitHub-Foundry Integration |
| **Pipeline/Opportunity** | MCEM Pipeline Walking Deck |

### Key Metrics Reference

| Metric | Source Document | Value |
|--------|-----------------|-------|
| Developer productivity gain with Copilot | AI Maturity Framework | 25-55% |
| PR cycle time reduction | AI Maturity Framework | 40-60% |
| Escaped defects reduction | AI Maturity Framework | 15-25% |
| App delivery improvement (golden paths) | Three Horizons Playbook | 40% |
| Compliance issues reduction | Three Horizons Playbook | 65% |
| Environment provisioning | Three Horizons Playbook | Days → Minutes |
| Security incident reduction (shift left) | DevSecOps | 80% |
| Fix cost differential (dev vs prod) | DevSecOps | 60x |
| Tool sprawl time loss | Competitive Analysis | 6-15 hours/week |
| IDP Market size (2024) | Competitive Analysis | $1.2-2.1B |
| IDP Market projection (2033) | Competitive Analysis | $7.8-15.2B |

---

## Document Inventory Summary

| Category | PDF Count | PPTX Count | Total |
|----------|-----------|------------|-------|
| AI Maturity Framework | 4 | 2 | 6 |
| Three Horizons Platform | 6 | 4 | 10 |
| Agentic DevOps & GitHub | 2 | 4 | 6 |
| Security & DevSecOps | 0 | 3 | 3 |
| Azure & Infrastructure | 1 | 0 | 1 |
| Technical Installation | 2 | 0 | 2 |
| **TOTAL** | **15** | **13** | **28** |

---

*This appendix is maintained as part of the AI Maturity Tracker project. For updates, contact the Framework Owner.*
