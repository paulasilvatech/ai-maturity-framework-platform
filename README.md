# AI Maturity Framework

> **AI-Native Software Delivery Maturity Assessment** — A comprehensive framework for evaluating and advancing organizational maturity across AI-assisted software development, DevOps, and application platforms.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Overview

The AI Maturity Framework provides a structured methodology to assess how organizations adopt AI across their software delivery lifecycle. It combines **3 Pillars**, **5 Maturity Levels**, **28 Capabilities**, and **7 Strategic Motions** into an actionable assessment that generates transformation roadmaps and pipeline opportunities.

### Framework at a Glance

| Dimension | Components | Purpose |
|-----------|------------|---------|
| **3 Pillars** | Developer Productivity (P1), DevOps Lifecycle (P2), Application Platform (P3) | Assess maturity across the software delivery lifecycle |
| **5 Levels** | L0 Traditional → L4 Agentic/Autonomous | Measure maturity progression from manual to AI-native |
| **28 Capabilities** | 8 in P1, 10 in P2, 10 in P3 | Detailed assessment criteria per pillar |
| **7 Strategies** | S1–S7 | Actionable motions to advance maturity levels |

### Maturity Levels

| Level | Name | AI Adoption | Key Characteristics |
|-------|------|-------------|---------------------|
| **L0** | Traditional | 0% | Manual processes, no AI tooling, siloed teams |
| **L1** | AI-Assisted | <20% | Piloting AI tools, basic automation |
| **L2** | AI-Enhanced | 50%+ | Significant AI adoption, comprehensive automation |
| **L3** | AI-Optimized | 75%+ | AI agents for complex tasks, predictive capabilities |
| **L4** | Agentic/Autonomous | 90%+ | Multi-agent systems, self-healing, minimal human intervention |

### The 7 Strategies

| # | Strategy | Color | Primary Pillars | Key Outcome |
|---|----------|-------|-----------------|-------------|
| **S1** | GitHub Platform Migration | 🟢 Green | P1, P2 | Land GitHub + GHAS |
| **S2** | Foundry + SRE Integration | 🟣 Purple | P2, P3 | Enable AI Agents |
| **S3** | App Modernization (Three Horizons) | 🟡 Yellow | P3 | Platform Engineering |
| **S4** | AI Apps Development | 🔵 Blue | P3 | Build AI Applications |
| **S5** | GHCP Acceleration | 🔴 Red | P1 | Expand Copilot seats |
| **S6** | Agentic Activation | 🟠 Orange | P1, P2 | Activate PRU & Coding Agents |
| **S7** | Security & Governance | ⚫ Black | P2, P3 | Code-to-Cloud Security + AI Governance |

---

## Assessment Methodology

The assessment follows a **6-session discovery model** totaling 12 hours:

| Session | Focus | Duration | Capabilities Assessed |
|---------|-------|----------|----------------------|
| S1 | Executive Discovery & Landscape | 2h | Framework alignment, sponsorship |
| S2 | Developer Productivity (P1) | 2h | Capabilities 1.1–1.8 |
| S3 | DevOps Lifecycle (P2) | 2h | Capabilities 2.1–2.10 |
| S4 | Application Platform (P3) | 2h | Capabilities 3.1–3.10 |
| S5 | Scoring & Gap Analysis | 2h | Cross-pillar calibration |
| S6 | Roadmap & Next Steps | 2h | Transformation plan |

### Deliverables

- Comprehensive Assessment Report with capability scores
- Transformation Roadmap (12–36 months)
- ROI Analysis & Business Case
- Success Metrics & KPIs

---

## Repository Structure

```
ai-maturity-framework/
│
├── docs/                              # Markdown documentation (authoritative source)
│   ├── framework/                     # Core framework documentation
│   │   ├── 7-strategies-framework.md  # Complete 7 Strategies guide
│   │   ├── scoring-criteria.json      # Scoring criteria (JSON)
│   │   └── assets/                    # Visualization assets
│   │       ├── 7_strategies_value_chain.html   # Interactive SVG visualization
│   │       ├── 7_strategies_value_chain.svg    # Static SVG
│   │       ├── 7_strategies_value_chain.png    # PNG export
│   │       └── 7_strategies_value_chain.md     # Markdown description
│   ├── reference/                     # Reference materials
│   │   ├── docx-reference-appendix.md # DOCX source documents reference
│   │   ├── pdf-pptx-reference-appendix.md # PDF/PPTX documents reference
│   │   └── reference-links.md        # External reference links
│   └── prompts/                       # AI prompt templates
│       └── pipeline-insights-prompt.md # Pipeline insights generation prompt
│
├── templates/                         # Office document templates (DOCX + MD)
│   ├── presentations/                 # Executive decks & engagement journeys (PDF/PPTX)
│   ├── forms/         {en,es,pt-br}   # Assessment forms per pillar (DOCX + MD)
│   ├── emails/        {en,es,pt-br}   # Email templates for engagement phases (EML + MD)
│   ├── onepagers/     {en,es,pt-br}   # Quick-reference one-pagers (PDF + MD)
│   ├── score-criteria/                # Scoring criteria per pillar + methodology (DOCX + MD)
│   ├── session-guide/                 # Facilitator guide & client preparation (DOCX + MD)
│   ├── sow/           {en,es,pt-br}   # Statement of Work templates (DOCX + MD)
│   └── workbooks/                     # Excel assessment workbooks (XLSX + MD)
│
├── app/                                # Assessment Support & Tracking Application
│   ├── docs/                          # Application architecture documentation
│   │   └── architecture.md            # System design, data model, API spec
│   └── src/
│       ├── backend-rust/              # Rust API (Actix Web + GraphQL + PostgreSQL)
│       │   └── src/
│       │       ├── main.rs             # Server entry point
│       │       ├── auth.rs             # Entra ID JWT validation & role guards
│       │       ├── graphql.rs          # GraphQL schema and resolvers
│       │       ├── db.rs               # PostgreSQL data access
│       │       ├── scoring.rs          # Scoring engine
│       │       └── models.rs           # Shared Rust models
│       └── frontend/                  # Next.js 15 UI (React 19 + Tailwind 4)
│           └── src/
│               ├── app/                # Pages: Dashboard, Customers, Assessments, Framework
│               ├── components/         # Layout (Sidebar, Header) & Assessment components
│               ├── lib/                # API client, MSAL auth config
│               └── types/              # Frontend type definitions
│
├── planning/                           # Improvement plans & roadmaps
│   └── se-characterization-gaps-remediation-plan.md
│
├── README.md                          # This file
├── CONTRIBUTING.md                    # Contribution guidelines
└── LICENSE                            # MIT License
```

---

## Documentation

### Core Framework

- [**7 Strategies Framework**](docs/framework/7-strategies-framework.md) — Complete guide with all 7 strategic motions, 3 pillars, 5 maturity levels, 28 capabilities, value chains, and T-shirt sizing models.
- [**Scoring Criteria**](docs/framework/scoring-criteria.json) — JSON-based scoring criteria for automated assessment processing.

### Reference

- [**DOCX Reference Appendix**](docs/reference/docx-reference-appendix.md) — Summary of all `.docx` source documents, including session guides, client preparation, discovery questions, implementation guides, and competitive analysis.
- [**PDF/PPTX Reference Appendix**](docs/reference/pdf-pptx-reference-appendix.md) — Summary of all PDF and PowerPoint source documents, including presentations, playbooks, battlecards, and technical guides.
- [**Reference Links**](docs/reference/reference-links.md) — External links to official documentation (GitHub, Azure, Microsoft Learn).

### AI Prompts

- [**Pipeline Insights Prompt**](docs/prompts/pipeline-insights-prompt.md) — Structured prompt (v5.1) for generating Pipeline Insights workbooks using AI.

### Application

- [**Architecture Guide**](app/docs/architecture.md) — System design, data model, API specification, auth matrix, and deployment guide for the tracking application.

---

## Assessment Support & Tracking Application

The `app/` directory contains a full-stack web application for managing AI Maturity assessments. The app is designed for **support and tracking** — customers still fill in pillar information manually during discovery sessions, while the system handles automated scoring and progress tracking.

### Key Features

| Feature | Description |
|---------|-------------|
| **Customer Management** | Create and manage customer profiles with industry, region, and account team details |
| **Session Tracking** | Visual 6-step progress tracker (S1 Executive → S6 Roadmap) with status management |
| **Response Collection** | Per-capability question forms with expandable scoring criteria and evidence guidance |
| **Automated Scoring** | `SUMPRODUCT(scores × weights) / SUM(weights)` calculation engine across all 28 capabilities |
| **Maturity Visualization** | Radar charts, pillar cards with completion bars, and maturity level badges (L0–L4) |
| **Role-Based Access** | 4 roles via Microsoft Entra ID — admin, facilitator, viewer, customer |
| **Data Isolation** | Internal data (notes, weights, strategies) is never exposed to customer users |

### Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Rust, Actix Web, async-graphql, JWT auth (Entra ID) |
| **Frontend** | Next.js 15, React 19, Tailwind CSS 4, Recharts |
| **Auth** | Microsoft Entra ID (MSAL), JWKS validation |
| **Storage** | PostgreSQL |

### Quick Start

```bash
# Backend
cd app/src/backend-rust
docker compose up -d
cp .env.example .env
cargo run                     # http://localhost:3001

# Frontend
cd app/src/frontend
npm install
cp .env.example .env.local   # Configure environment
npm run dev                   # http://localhost:3000
```

See the [Architecture Guide](app/docs/architecture.md) for detailed setup, API reference, and deployment instructions.

---

## Templates

### By Category

| Category | Description | Formats |
|----------|-------------|---------|
| **Presentations** | Executive deck for customer-facing assessments | PDF, PPTX |
| **Forms** | Assessment forms for each pillar (P1, P2, P3) + nomination request | DOCX, MD |
| **Emails** | Pre-formatted email templates for engagement phases | EML |
| **One-Pagers** | Quick-reference documents (client & internal versions, 5W2H) | PDF |
| **Score Criteria** | Detailed scoring criteria per pillar + calculation methodology | DOCX, MD |
| **Session Guide** | Facilitator guide + client preparation guide | DOCX, MD |
| **SOW** | Statement of Work templates for outsourced services | DOCX, MD |
| **Workbooks** | Automated assessment workbook with scoring | XLSX |

### Language Support

All client-facing templates are available in:
- 🇺🇸 **English** (`en`)
- 🇪🇸 **Spanish** (`es`)
- 🇧🇷 **Portuguese - Brazil** (`pt-br`)

---

## Key Technologies

The framework covers maturity assessment across the following technology stack:

| Category | Products |
|----------|----------|
| **AI Coding** | GitHub Copilot (Business/Enterprise), Coding Agent, Agent HQ, PRU |
| **Source Control** | GitHub Enterprise Cloud (GHEC), Azure DevOps |
| **Security** | GHAS (CodeQL, Secret Scanning, Dependabot), Microsoft Defender for Cloud |
| **CI/CD** | GitHub Actions, Azure Pipelines |
| **Platform Engineering** | Red Hat Developer Hub (RHDH), Golden Paths, IDP |
| **Container Platform** | AKS, Azure Red Hat OpenShift (ARO), Container Apps |
| **AI Services** | Azure AI Foundry, Foundry Agent Service, Azure SRE Agent |
| **AI Apps** | Semantic Kernel, AutoGen, RAG Systems, Multi-Agent Orchestration |
| **Observability** | Azure Monitor, Application Insights, Managed Prometheus, Grafana |
| **Data & Governance** | Microsoft Purview, Azure AI Content Safety |

---

## Getting Started

1. **Review the framework** — Start with the [7 Strategies Framework](docs/framework/7-strategies-framework.md) to understand the complete assessment model.
2. **Prepare for assessment** — Use the [session guide](templates/session-guide/) and [client preparation guide](templates/session-guide/) to plan discovery sessions.
3. **Conduct discovery** — Use [assessment forms](templates/forms/) to guide conversations across all 3 pillars.
4. **Score & analyze** — Use the [assessment workbook](templates/workbooks/) or the [tracking application](app/) to calculate maturity scores and identify gaps.
5. **Track progress** — Use the [tracking application](app/) to manage customer assessments, track session progress, and visualize scores.
6. **Generate roadmap** — Apply the 7 strategies to create a transformation plan aligned to customer needs.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

---

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

---

## Author

**Paula Silva** — Global Black Belt, Software Engineering | LATAM

---

*Last updated: February 2026*