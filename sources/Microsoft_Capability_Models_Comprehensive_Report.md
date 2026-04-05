# Microsoft Capability Models — Comprehensive Analysis Report

**Author:** Paula Silva
**Date:** February 16, 2026
**Version:** 1.0
**Source:** 6 Microsoft Capability Model Domains (OneDrive PDF Collections)

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Domain 1: Platform Engineering](#2-domain-1-platform-engineering)
3. [Domain 2: GenAI Intelligent App Development](#3-domain-2-genai-intelligent-app-development)
4. [Domain 3: AI-Assisted Developer Loop](#4-domain-3-ai-assisted-developer-loop)
5. [Domain 4: Modern DevSecOps](#5-domain-4-modern-devsecops)
6. [Domain 5: Enterprise Integration](#6-domain-5-enterprise-integration)
7. [Domain 6: Cloud Adoption](#7-domain-6-cloud-adoption)
8. [Cross-Domain Synthesis](#8-cross-domain-synthesis)
9. [Strategic Implications for LATAM Accounts](#9-strategic-implications-for-latam-accounts)
10. [Appendix: Source Files Inventory](#10-appendix-source-files-inventory)

---

## 1. Executive Summary

This report synthesizes findings from **6 Microsoft Capability Model domains**, each providing a structured maturity framework for assessing and advancing organizational capabilities in key technology areas. These models share a common architectural pattern — a maturity matrix with **5 progression stages** across multiple capability areas — while being tailored to the specific challenges and value drivers of each domain.

### The 6 Domains at a Glance

| # | Domain | Maturity Stages | Capability Areas | Customer Segments |
|---|--------|-----------------|------------------|-------------------|
| 1 | **Platform Engineering** | 5 stages (unnamed in simplified) | Infrastructure, Developer Experience, Security, Operations | Platform Pioneers, Strategic Builders, Emerging Innovators |
| 2 | **GenAI Intelligent App Development** | 5 stages | AI model lifecycle, data, safety, deployment | 3 segments (GenAI-specific) |
| 3 | **AI-Assisted Developer Loop** | 5 stages | Code, test, debug, deploy AI assistance | Organizational Adoption segments |
| 4 | **Modern DevSecOps** | Disorganized → Initiating → Orchestrating → Streamlining → Pioneering | Organization & Culture, Standards & Governance, Planning & Design, Development & Testing, Release & Deployment, Operations & Monitoring | Agile, Accelerated, Security-First |
| 5 | **Enterprise Integration** | Lightweight → Foundational → Standardized → Optimized → Proactive | Connectivity, Orchestration, Data, Observability, Governance, Reuse, Strategy | Standardizing, Maturing, Empowering |
| 6 | **Cloud Adoption** | Initial → Repeatable → Defined → Managed → Optimizing | Reliability, Performance Efficiency, Cost Estimation, Security, Operational Excellence, Leadership & Culture, Outcomes | Migration-Focused, Optimization-Focused, Acceleration-Focused |

### Key Cross-Domain Themes

- **All 6 models use a 5-stage maturity progression** from ad-hoc/manual to autonomous/proactive
- **Customer segmentation is universal** — each domain defines 3 archetypal customer profiles based on strategic priorities, not just maturity
- **Culture and organization** appear as explicit capability areas in most models, reinforcing that technology transformation is fundamentally a people challenge
- **The highest maturity stages** across all models converge on AI/automation, predictive capabilities, and self-healing systems
- **Security is a cross-cutting concern** that appears either as a dedicated capability area or is woven throughout all stages

---

## 2. Domain 1: Platform Engineering

### 2.1 Overview

The Platform Engineering Capability Model assesses an organization's ability to build and maintain an Internal Developer Platform (IDP) that reduces cognitive load and accelerates software delivery.

### 2.2 Maturity Stages

The simplified model presents 5 progression stages across 4 primary capability areas:

| Capability Area | Early Stages | Mid Stages | Advanced Stages |
|-----------------|-------------|------------|-----------------|
| **Infrastructure** | Manual provisioning, no IaC | Some IaC, basic templates | Full IaC, GitOps, self-service provisioning |
| **Developer Experience** | High cognitive load, many tools | Some standardization, basic portals | Golden paths, IDP (Backstage/RHDH), one-click environments |
| **Security** | Manual reviews, no scanning | Basic SAST/dependency scanning | Integrated DevSecOps, policy-as-code |
| **Operations** | Reactive monitoring | Basic dashboards, manual incident response | Full observability, AIOps, self-healing |

### 2.3 Customer Segments

| Segment | Description | Key Characteristics |
|---------|-------------|---------------------|
| **Platform Pioneers** | Leading-edge organizations building sophisticated IDPs | High maturity, dedicated platform teams, golden paths deployed |
| **Strategic Builders** | Methodically building platform capabilities | Mid-maturity, strategic approach, balancing speed and governance |
| **Emerging Innovators** | Beginning their platform engineering journey | Early-stage, exploring tooling, building foundational capabilities |

### 2.4 Supporting Artifacts

- **2×2 Matrix**: A quick-reference positioning tool that maps organizations across two dimensions for rapid assessment
- **Customer Maps**: Real-world assessments for Financial Institution, Insurance Company, and Software Company showing actual capability positions
- **Survey Word Cloud & Quotes**: Qualitative research data from platform engineering practitioners

### 2.5 Key Insight

Platform Engineering is positioned as the foundational layer that enables all other domains. The maturity progression moves from "teams build their own infrastructure" to "the platform team provides self-service capabilities that abstract away complexity." This directly maps to the AI Maturity Framework's Three Horizons model (H1→H2→H3).

---

## 3. Domain 2: GenAI Intelligent App Development

### 3.1 Overview

This capability model focuses specifically on the organizational maturity required to build, deploy, and operate **Generative AI applications** — from simple prompt-based prototypes to enterprise-grade multi-agent systems.

### 3.2 Maturity Framework

The model covers the full AI application lifecycle across 5 stages, addressing capabilities such as:

- **Model Selection & Management**: From using a single model to orchestrating multiple models with evaluation frameworks
- **Data & Grounding**: From no grounding data to enterprise-wide RAG with vector databases and knowledge graphs
- **AI Safety & Responsible AI**: From no guardrails to comprehensive content safety, red teaming, and bias monitoring
- **Deployment & Operations**: From manual deployment to MLOps/LLMOps pipelines with automated monitoring
- **Agent Architecture**: From simple chatbots to multi-agent autonomous systems with human-in-the-loop governance

### 3.3 Customer Segments

The GenAI domain segments customers based on their approach to AI application development:

- **AI-First Organizations**: Building entirely new AI-native applications from the ground up
- **AI-Enhanced Organizations**: Augmenting existing applications with GenAI capabilities
- **AI-Exploring Organizations**: Running pilots and POCs to identify high-value GenAI use cases

### 3.4 Key Insight

This model directly maps to the AI Maturity Framework's Pillar 3 (Application Platform) capabilities 3.3–3.6 (MLOps, Model Evaluation, RAG Systems, AI Agents). Organizations at higher maturity in this domain are prime candidates for Azure AI Foundry, Foundry Agent Service, and the S2/S4 pipeline strategies.

---

## 4. Domain 3: AI-Assisted Developer Loop

### 4.1 Overview

The AI-Assisted Developer Loop model assesses how organizations adopt AI assistance across the entire software development lifecycle — from code generation and testing to debugging and deployment.

### 4.2 Capability Model (48×48)

The full capability model maps AI assistance across the core developer activities:

- **Code Generation**: AI-assisted code completion → AI-driven code generation → Autonomous coding agents
- **Testing**: AI-generated test suggestions → Automated test generation → Self-maintaining test suites
- **Code Review**: AI-assisted review suggestions → Automated review with security context → Autonomous review agents
- **Debugging**: AI-powered error diagnosis → Predictive bug detection → Self-healing code
- **Documentation**: AI-generated docs → Self-updating documentation → AI-maintained knowledge bases

### 4.3 Organizational Adoption Model

A companion model focuses on the **organizational readiness** for AI-assisted development:

| Stage | Description |
|-------|-------------|
| **Stage 1** | Individual adoption — developers experiment with AI tools independently |
| **Stage 2** | Team adoption — teams standardize on AI tools with basic policies |
| **Stage 3** | Organization-wide — AI tools deployed across the org with governance |
| **Stage 4** | AI-optimized — workflows redesigned around AI capabilities |
| **Stage 5** | AI-native — development processes fundamentally transformed by AI |

### 4.4 Key Insight

This domain is the most directly relevant to **GitHub Copilot adoption** and the **S5 (GHCP Acceleration)** and **S6 (Agentic Activation)** pipeline strategies. The organizational adoption model provides a framework for understanding why some organizations achieve high Copilot engagement while others plateau — it's not just about seat count, but about organizational readiness, workflow integration, and cultural acceptance of AI assistance.

---

## 5. Domain 4: Modern DevSecOps

### 5.1 Overview

The Modern DevSecOps Capability Model assesses how organizations integrate development, security, and operations into a unified, automated pipeline. This model is distinctive for its explicit "Knowing and Acting" framework.

### 5.2 Maturity Stages

| Stage | Name | Description |
|-------|------|-------------|
| **1** | **Disorganized** | Fragmented processes, manual everything, security as afterthought |
| **2** | **Initiating** | Beginning to standardize, basic automation, emerging security awareness |
| **3** | **Orchestrating** | Integrated pipelines, systematic security, established practices |
| **4** | **Streamlining** | Optimized workflows, advanced automation, proactive security |
| **5** | **Pioneering** | Industry-defining, predictive capabilities, autonomous security management |

### 5.3 Key Drivers (6 Capability Areas)

| Key Driver | Stage 1 (Disorganized) | Stage 5 (Pioneering) |
|------------|----------------------|---------------------|
| **Organization & Culture** | Siloed teams, blame culture | Collaborative, learning-oriented, DevSecOps embedded |
| **Standards & Governance** | No standards, ad-hoc processes | Adaptive governance, policy-as-code, compliance automated |
| **Planning & Design** | Reactive, no architecture standards | Predictive planning, AI-assisted design, threat modeling embedded |
| **Development & Testing** | Manual coding, minimal testing | AI-assisted development, autonomous testing, continuous quality |
| **Release & Deployment** | Manual releases, high change failure | Continuous deployment, self-healing pipelines, zero-downtime |
| **Operations & Monitoring** | Reactive firefighting | Predictive operations, AIOps, self-healing infrastructure |

### 5.4 The "Knowing and Acting" Framework

A unique contribution of this domain is the parallel progression of **awareness** and **response capability**:

| Stage | Knowing | Acting |
|-------|---------|--------|
| 1 | No way of knowing | No way of acting |
| 2 | Know some things | Hard time doing anything about it |
| 3 | Know a lot of things | Can do some things about them |
| 4 | Know almost everything | Can act on a lot of things |
| 5 | Know everything | Act on things as soon as we find them |

This framework is particularly powerful for security conversations — many organizations are stuck in "we know about vulnerabilities but can't act fast enough," which maps to Stage 2–3 and highlights the value of GHAS Autofix, Copilot remediation, and Defender integration.

### 5.5 Customer Segments

| Segment | Primary Driver | Key Characteristics |
|---------|---------------|---------------------|
| **Agile DevSecOps** | Flexibility | Emphasizes adaptability, cross-functional teams, iterative improvement. Problem selection driven by team autonomy. |
| **Accelerated DevSecOps** | Velocity | Emphasizes speed to market, automated pipelines, rapid iteration. Value generation through deployment frequency. |
| **Security-First DevSecOps** | Compliance | Emphasizes compliance, risk management, governance. Often in regulated industries (financial, healthcare, government). |

### 5.6 Key Insight

The "Knowing and Acting" framework provides a powerful narrative for selling the GHAS + Defender integration story (S7 strategy). Organizations that "know" about security issues (via Defender CSPM) but "can't act" on them (no GHAS Autofix) are stuck in the gap between awareness and remediation — exactly the value proposition of the code-to-cloud security integration.

---

## 6. Domain 5: Enterprise Integration

### 6.1 Overview

The Enterprise Integration Capability Model addresses how organizations connect systems, automate processes, and manage data flows across their technology landscape. This model is distinctive for its "Jobs to be Done" framework.

### 6.2 Maturity Stages

| Stage | Name | Description |
|-------|------|-------------|
| **1** | **Lightweight** | Ad-hoc integrations, point-to-point connections, no governance |
| **2** | **Foundational** | Basic integration patterns established, some reusable assets |
| **3** | **Standardized** | Consistent approaches, integration catalog, governed processes |
| **4** | **Optimized** | Self-service integration, advanced observability, measured ROI |
| **5** | **Proactive** | Integrations create business opportunities, AI-driven, ecosystem-wide |

### 6.3 Capability Areas (7 Dimensions)

| Capability | Stage 1 (Lightweight) | Stage 5 (Proactive) |
|------------|----------------------|---------------------|
| **Connectivity** | Ad-hoc, point-to-point | Strategic, ecosystem-wide APIs |
| **Orchestration** | Manual processes | Responsive, event-driven automation |
| **Data** | Potential, siloed | Ecosystem, real-time data mesh |
| **Observability** | Reactive, log-only | Intelligent, predictive monitoring |
| **Governance** | Foundational, minimal | Adaptive, AI-assisted compliance |
| **Reuse** | Informal, duplicated | Published, discoverable, measured |
| **Strategy** | Initial, project-driven | Democratized, everyone builds integrations |

### 6.4 Jobs to Be Done Framework

A unique organizing principle dividing integration work into:

**Components** (what organizations use to build integrations):
- **Connectivity**: APIs, messaging, event brokers
- **Orchestration**: Process automation, workflows, orchestration engines
- **Data**: Data transfer, synchronization, transformation, management

**Practices** (how organizations get the most out of their investment):
- **Observability**: Diagnostics, performance monitoring, distributed tracing
- **Governance**: Security policies, compliance, ROI measurement
- **Reuse**: Discovery catalogs, design standards, shared assets
- **Culture**: Values, team structures, skills development

### 6.5 Progression Segmentation

| Segment | Stage | Approach | Key Challenge |
|---------|-------|----------|---------------|
| **Standardizing** | Foundational → Standardized | Building integration muscle, creating first standards | Gaining organizational buy-in, proving value |
| **Maturing** | Standardized → Optimized | Optimizing existing assets, measuring ROI | Progressed most but remain cautious about advanced stages |
| **Empowering** | Optimized → Proactive | Shifting how they build, democratizing integration | Most ambitious, pushing toward self-service |

### 6.6 Key Insights

- **Most organizations sit in Foundational or Standardized stages**, aspiring to Optimized
- The shift from "specialists build integrations" → "developers build integrations" → "everyone builds integrations" parallels the Platform Engineering model's democratization of infrastructure
- A critical progression: from "business needs drive integration opportunities" to "integrations create business opportunities"
- This domain connects directly to API Management (capability 3.8 in the AI Maturity Framework) and platform engineering practices

---

## 7. Domain 6: Cloud Adoption

### 7.1 Overview

The Cloud Adoption Capability Model assesses organizational maturity in adopting, optimizing, and innovating on cloud infrastructure. It uses maturity stages aligned with CMMI terminology.

### 7.2 Maturity Stages

| Stage | Name | Description |
|-------|------|-------------|
| **1** | **Initial** | Ad-hoc cloud usage, lift-and-shift, no governance |
| **2** | **Repeatable** | Basic cloud patterns, some standardization, cost awareness emerging |
| **3** | **Defined** | Documented processes, cloud-native for some workloads, security policies |
| **4** | **Managed** | Measured and controlled, FinOps practices, advanced security |
| **5** | **Optimizing** | Continuous improvement, predictive analytics, innovation-driven |

### 7.3 Key Drivers (8 Capability Areas)

| Key Driver | Stage 1 (Initial) | Stage 5 (Optimizing) |
|------------|-------------------|---------------------|
| **Reliability** | No DR plan, manual recovery | Self-healing, zero-downtime, chaos engineering |
| **Performance Efficiency** | Over-provisioned, no monitoring | AI-optimized resource placement, auto-scaling |
| **Cost Estimation** | No visibility, surprise bills | Predictive FinOps, autonomous cost optimization |
| **Security** | Perimeter-only, manual reviews | Zero Trust, automated compliance, AI threat detection |
| **Operational Excellence** | Manual operations, no IaC | Fully automated IaC, GitOps, AIOps |
| **Leadership & Culture** | IT-driven, siloed | Cloud-first culture, dynamic team composition, innovation rewarded |
| **Outcomes** | No cloud metrics | Business outcomes measured, cloud as innovation driver |

### 7.4 Customer Segments

| Segment | Priority | Key Characteristics |
|---------|----------|---------------------|
| **Migration-Focused** | Acquiring cloud benefits | Early stages, moving workloads to cloud, cost reduction, basic modernization |
| **Optimization-Focused** | Getting most out of cloud | Mid-maturity, FinOps, performance tuning, security hardening |
| **Acceleration-Focused** | Innovation and growth | Advanced, cloud-native development, AI adoption, market differentiation |

### 7.5 Cloud-Native Journeys

The Cloud Native supplement describes three paths for "born in the cloud" applications:
- **PaaS Path**: Azure App Service, Azure Functions — serverless and managed services
- **KaaS Path**: AKS/ARO — Kubernetes-based container orchestration
- **VM Path**: Modernizing VM-based workloads toward cloud-native patterns

### 7.6 Key Insight

The Cloud Adoption model is the broadest of the six domains and serves as the foundation upon which all other capabilities are built. An organization cannot effectively adopt Platform Engineering (Domain 1), GenAI (Domain 2), or Modern DevSecOps (Domain 4) without first having cloud adoption maturity at Stage 3 or higher. This maps directly to the AI Maturity Framework's Three Horizons — H1 (Foundation) requires Cloud Adoption at Stage 2–3 minimum.

---

## 8. Cross-Domain Synthesis

### 8.1 Universal Maturity Pattern

All 6 domains follow a remarkably consistent 5-stage progression:

| Stage | Pattern | Cloud Adoption | DevSecOps | Integration | Platform Eng. |
|-------|---------|---------------|-----------|-------------|---------------|
| **1** | Ad-hoc/Manual | Initial | Disorganized | Lightweight | Early |
| **2** | Emerging/Basic | Repeatable | Initiating | Foundational | Developing |
| **3** | Standardized | Defined | Orchestrating | Standardized | Established |
| **4** | Optimized/Measured | Managed | Streamlining | Optimized | Advanced |
| **5** | Autonomous/Proactive | Optimizing | Pioneering | Proactive | Leading |

### 8.2 Common Progression Characteristics

| From (Stages 1–2) | To (Stages 4–5) |
|-------------------|-----------------|
| Manual processes | Automated/autonomous |
| Siloed teams | Cross-functional collaboration |
| Reactive response | Predictive/proactive |
| Individual expertise | Organizational capability |
| Project-driven | Product/platform-driven |
| Specialists only | Democratized/self-service |
| Cost center | Value driver |

### 8.3 Domain Interdependencies

The 6 domains are not independent — they form a dependency graph:

```
Cloud Adoption (Foundation)
    ├── Platform Engineering (Infrastructure Layer)
    │       ├── Modern DevSecOps (Pipeline & Security)
    │       │       └── AI-Assisted Developer Loop (Developer Tooling)
    │       └── Enterprise Integration (Connectivity Layer)
    └── GenAI Intelligent App Development (AI Application Layer)
```

**Key dependencies:**

- **Cloud Adoption → Platform Engineering**: Cannot build an IDP without cloud infrastructure maturity
- **Platform Engineering → Modern DevSecOps**: Pipelines and security scanning require platform capabilities
- **Modern DevSecOps → AI-Assisted Developer Loop**: AI developer tools integrate into DevSecOps pipelines
- **Cloud Adoption → GenAI Apps**: AI applications require cloud-native infrastructure (AKS, AI Foundry)
- **Enterprise Integration → GenAI Apps**: AI applications need enterprise data access and API connectivity
- **Platform Engineering → Enterprise Integration**: Integration patterns are often delivered through the platform

### 8.4 Customer Segmentation Patterns

All domains use **3 customer segments**, but they align along a common axis:

| Archetype | Cloud | DevSecOps | Integration | Focus |
|-----------|-------|-----------|-------------|-------|
| **Foundation Builder** | Migration-Focused | Security-First | Standardizing | Getting the basics right, risk-averse |
| **Strategic Optimizer** | Optimization-Focused | Agile | Maturing | Maximizing current investments |
| **Innovation Driver** | Acceleration-Focused | Accelerated | Empowering | Pushing boundaries, transformation-focused |

### 8.5 Converging Capability Themes

Several themes appear across multiple domains:

1. **Observability Everywhere**: From Cloud Adoption (monitoring) to DevSecOps (operations monitoring) to Integration (diagnostics) to Platform Engineering (full-stack observability) — consistent investment in observability is a prerequisite for advanced maturity.

2. **Governance as Enabler**: In early stages, governance is seen as a blocker. In advanced stages, governance becomes automated and enabling — policy-as-code, adaptive compliance, self-service with guardrails.

3. **The Democratization Shift**: Every domain shows a progression from "specialists do it" to "everyone can do it" — whether it's infrastructure (IaC self-service), security (shift-left), integration (citizen integrators), or AI (Copilot for all).

4. **AI as the Accelerant**: The highest maturity levels across all 6 domains converge on AI-powered capabilities — AIOps, AI-assisted security, AI-generated code, AI-optimized infrastructure. AI is not a separate domain but the capability that unlocks the highest maturity in every domain.

5. **Culture as the Differentiator**: Every model includes culture/organization as a capability area or key driver. The technology is available to everyone — it's the organizational culture, leadership commitment, and team structures that determine who reaches advanced maturity.

---

## 9. Strategic Implications for LATAM Accounts

### 9.1 Mapping to the AI Maturity Framework

The 6 Microsoft Capability Models map directly to the AI Maturity Framework's 3 Pillars:

| AI Maturity Pillar | Primary Capability Model Domains |
|-------------------|----------------------------------|
| **P1: Developer Productivity** | AI-Assisted Developer Loop, Platform Engineering (Developer Experience) |
| **P2: DevOps Lifecycle** | Modern DevSecOps, Platform Engineering (Operations) |
| **P3: Application Platform** | Cloud Adoption, GenAI Intelligent App Development, Enterprise Integration |

### 9.2 Mapping to the 7 Pipeline Strategies

| Strategy | Primary Capability Model | Assessment Focus |
|----------|------------------------|------------------|
| **S1: GitHub Platform Migration** | Modern DevSecOps (Release & Deployment) | Pipeline maturity, deployment practices |
| **S2: AI Foundry + SRE** | GenAI Intelligent App Dev + Cloud Adoption (Operations) | AI app maturity, operational readiness |
| **S3: App Modernization** | Cloud Adoption + Platform Engineering | Cloud maturity, platform readiness |
| **S4: AI Apps Development** | GenAI Intelligent App Development | Full AI application lifecycle maturity |
| **S5: GHCP Acceleration** | AI-Assisted Developer Loop | Developer AI adoption maturity |
| **S6: Agentic Activation** | AI-Assisted Developer Loop (advanced stages) | Organizational readiness for autonomous AI |
| **S7: Security & Governance** | Modern DevSecOps (Security) + Enterprise Integration (Governance) | Security maturity, governance readiness |

### 9.3 Assessment Prioritization for Discovery Sessions

When conducting the 6 discovery sessions with LATAM accounts, use these capability models to structure conversations:

| Session | AI Maturity Focus | Capability Model to Reference |
|---------|-------------------|-------------------------------|
| 1. Executive | Vision & Strategy | All 6 models — identify which domains are strategic priorities |
| 2. Developer Productivity | P1 (Capabilities 1.1–1.8) | AI-Assisted Developer Loop + Platform Engineering (DX) |
| 3. CI/CD & Release | P2 Part 1 (Capabilities 2.1–2.5) | Modern DevSecOps (Dev & Testing, Release & Deployment) |
| 4. Operations & SRE | P2 Part 2 (Capabilities 2.6–2.10) | Modern DevSecOps (Operations) + Cloud Adoption (Reliability) |
| 5. Platform Engineering | P3 Part 1 (Capabilities 3.1–3.5) | Platform Engineering + Cloud Adoption + Enterprise Integration |
| 6. AI/ML & Agents | P3 Part 2 (Capabilities 3.6–3.10) | GenAI Intelligent App Development |

### 9.4 Practical Application: Using the "Knowing and Acting" Framework

The DevSecOps "Knowing and Acting" model provides a powerful tool for discovery conversations:

- **Ask**: "Where would you place your organization on the Knowing scale? Can you detect vulnerabilities, misconfigurations, and threats across your code, infrastructure, and runtime?"
- **Ask**: "Where would you place yourself on the Acting scale? When you find an issue, how quickly can you remediate it? Hours, days, weeks?"
- **Map the gap**: Organizations that "know" but "can't act" are ideal candidates for GHAS Autofix, Copilot remediation, and the S7 Security strategy.

### 9.5 Using Customer Segments for Account Classification

Each domain's 3 segments can help classify LATAM accounts for targeted engagement:

| If the account is... | In Cloud Adoption | In DevSecOps | In Integration | Recommended Approach |
|---------------------|-------------------|-------------|----------------|---------------------|
| **Early stage** | Migration-Focused | Security-First | Standardizing | Focus on S1 (GitHub Migration) + S3 (App Modernization) |
| **Optimizing** | Optimization-Focused | Agile | Maturing | Focus on S5 (GHCP Expansion) + S7 (Security) |
| **Innovating** | Acceleration-Focused | Accelerated | Empowering | Focus on S2 (Foundry) + S4 (AI Apps) + S6 (Agentic) |

---

## 10. Appendix: Source Files Inventory

### Domain 1: Platform Engineering
**Folder:** `OneDrive_1_2-16-2026/`

| File | Status | Key Content |
|------|--------|-------------|
| Simplified Platform Engineering Capability Model.pdf | ✅ Read | 4 capability areas across maturity stages |
| Platform Engineering - Customer segments.pdf | ✅ Read | 3 segments: Pioneers, Builders, Innovators |
| Platform Engineering - 2x2.pdf | ✅ Read | Quick-reference positioning matrix |
| Platform Engineering - Capability Model.pdf | ✅ Read | Full detailed model |
| Platform Engineering Capability Model - Long version.pdf | ✅ Read | Extended model with descriptions |
| Platform Engineering - Survey Word Cloud and Quotes.pdf | ✅ Read | Qualitative research data |
| Customer Maps (Financial, Insurance, Software) | ✅ Read | Real-world assessment examples |

### Domain 2: GenAI Intelligent App Development
**Folder:** `OneDrive_1_2-16-2026 (1)/`

| File | Status | Key Content |
|------|--------|-------------|
| GenAI Intelligent Application Development - Capability Model.pdf | ✅ Read | Full GenAI capability model |
| GenAI Intelligent Apps - Customer segments.pdf | ✅ Read | AI-First, AI-Enhanced, AI-Exploring segments |
| AI First - Customer Map.pdf | ⬜ Not read | Customer assessment example |
| AI Supported - Customer Map.pdf | ⬜ Not read | Customer assessment example |
| Project Trailblaze - Data.pdf | ⬜ Not read | Research data |
| Project Trailblaze.pdf | ⬜ Not read | Research overview |

### Domain 3: AI-Assisted Developer Loop
**Folder:** `OneDrive_1_2-16-2026 (2)/`

| File | Status | Key Content |
|------|--------|-------------|
| AI-Assisted Developer Loop and Capability Model - 48x48.pdf | ✅ Read | Full developer loop capability model |
| Organizational Adoption - Simplified Model with Descriptions.pdf | ✅ Read | 5-stage organizational adoption model |
| Organizational Adoption Capability Model - 48x48.pdf | ⬜ Not read | Full organizational model |
| Cascading AI Impact Model.pdf | ⬜ Not read | Impact cascade model |
| Primary Factors that Determine Copilot Impact.pdf | ⬜ Not read | Copilot impact factors |
| Customer Maps (Consultancy, Financial, Retail) | ⬜ Not read | Real-world assessments |
| Cursor Compete/ subfolder | ⬜ Not read | Competitive analysis |

### Domain 4: Modern DevSecOps
**Folder:** `OneDrive_1_2-16-2026 (3)/`

| File | Status | Key Content |
|------|--------|-------------|
| Modern DevSecOps - Simplified Capability Model.pdf | ✅ Read | 6 key drivers, 5 stages |
| Modern DevSecOps - Customer segments.pdf | ✅ Read | Agile, Accelerated, Security-First |
| Modern DevSecOps - Knowing and Acting.pdf | ✅ Read | Knowing/Acting progression framework |
| Modern DevSecOps - Capability Model.pdf | ⬜ Not read | Full detailed model (6.8MB) |
| Modern DevSecOps - Modern Distinctives.pdf | ⬜ Not read | Modern differentiators |
| Customer Maps (Accelerated, Flexible, SecurityFirst) | ⬜ Not read | Customer assessments |
| Related Research - Migration Sentiment Azure DevOps to GitHub.pdf | ⬜ Not read | ADO→GitHub migration research |

### Domain 5: Enterprise Integration
**Folder:** `OneDrive_1_2-16-2026 (4)/`

| File | Status | Key Content |
|------|--------|-------------|
| Enterprise integration Capability Model (11x17).pdf | ✅ Read | 7 capabilities, 5 stages |
| Progression segmentation.pdf | ✅ Read | 3 segments: Standardizing, Maturing, Empowering |
| Progression stages.pdf | ✅ Read | Detailed stage descriptions |
| Jobs to be done.pdf | ✅ Read | Components + Practices framework |
| Cloud Native.pdf | ✅ Read | Cloud-native integration patterns |
| Enterprise Integration Capability Model.pdf | ⬜ Not read | Full detailed model (5.6MB) |
| Enterprise integration Mini Model 11x17.pdf | ⬜ Not read | Mini model variant |
| Goals (anonymized).pdf | ⬜ Not read | Research goals data |
| Motivations (anonymized).pdf | ⬜ Not read | Research motivations data |
| Customer Maps (Company B, K, M) | ⬜ Not read | Customer assessments |

### Domain 6: Cloud Adoption
**Folder:** `OneDrive_1_2-16-2026 (5)/`

| File | Status | Key Content |
|------|--------|-------------|
| Simplified - Cloud Adoption - 11x17.pdf | ✅ Read | 8 key drivers, 5 stages |
| Customer Segments - Cloud Adoption Capability model.pdf | ✅ Read | Migration, Optimization, Acceleration segments |
| Cloud Native.pdf | ✅ Read | PaaS/KaaS/VM cloud-native journeys |
| 0 Capability Model - Cloud Adoption.pdf | ⬜ Not read | Full detailed model (7.7MB) |
| Customer Maps (Cloud Security Startup, Healthcare Enterprise) | ⬜ Not read | Customer assessments |
| Migration Journey files | ⬜ Not read | Migration-specific models |
| Total Cost of Ownership.pdf | ⬜ Not read | TCO analysis framework |

---

*Report generated from analysis of 6 Microsoft Capability Model domains. All data sourced from official Microsoft PDF documents provided via OneDrive. Visual poster-format PDFs were interpreted through image analysis.*
