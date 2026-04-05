# Instructions for GitHub Copilot

## Repository Purpose & Scope

- This repository is the **AI Maturity Framework** — a methodology for assessing and advancing organizational maturity across AI-assisted software delivery.
- The framework evaluates AI adoption across **3 Pillars**, **5 Maturity Levels**, **28 Capabilities**, and **7 Strategic Motions**.
- Changes should focus on **improving assessment accuracy, expanding coverage, and strengthening software engineering characterizations**.
- **Keep documentation consistent**: Every change to framework content must be reflected across related documents (scoring JSON, forms, session guides, framework docs).

---

## Framework Domain Knowledge

### The 3 Pillars

| Pillar | ID | Capabilities | Scope |
|--------|-----|-------------|-------|
| **Developer Productivity** | P1 | 8 (C1–C8) | Code quality, AI coding adoption, testing, tech debt, inner source |
| **DevOps Lifecycle** | P2 | 10 (C1–C10) | CI/CD, GHAS, DORA metrics, monitoring, SRE, supply chain security |
| **Application Platform** | P3 | 10 (C1–C10) | Container platforms, IDP, AI services, governance, multi-agent systems |

### The 5 Maturity Levels

| Level | Name | AI Adoption | Key Characteristics |
|-------|------|-------------|---------------------|
| **L0** | Traditional | 0% | Manual processes, no AI tooling, siloed teams |
| **L1** | AI-Assisted | <20% | Piloting AI tools, basic automation |
| **L2** | AI-Enhanced | 50%+ | Significant AI adoption, comprehensive automation |
| **L3** | AI-Optimized | 75%+ | AI agents for complex tasks, predictive capabilities |
| **L4** | Agentic/Autonomous | 90%+ | Multi-agent systems, self-healing, minimal human intervention |

### The 7 Strategies

| # | Strategy | Primary Pillars | Key Outcome |
|---|----------|-----------------|-------------|
| **S1** | GitHub Platform Migration | P1, P2 | Land GitHub + GHAS |
| **S2** | Foundry + SRE Integration | P2, P3 | Enable AI Agents |
| **S3** | App Modernization (Three Horizons) | P3 | Platform Engineering |
| **S4** | AI Apps Development | P3 | Build AI Applications |
| **S5** | GHCP Acceleration | P1 | Expand Copilot seats |
| **S6** | Agentic Activation | P1, P2 | Activate PRU & Coding Agents |
| **S7** | Security & Governance | P2, P3 | Code-to-Cloud Security + AI Governance |

### Scoring Methodology

- **Formula**: `SUMPRODUCT(scores, weights) / SUM(weights)`
- **Weight 3 (High priority)**: 8 capabilities across pillars
- **Weight 2 (Medium priority)**: 20 capabilities across pillars
- Maturity levels per capability are scored L0=0 through L4=4
- Each capability has multiple questions with individual weights (1.0, 0.8, 0.5, 0.3)

### Assessment Model

- **6 sessions**, **12 hours** total discovery
- **175+ questions** covering all 28 capabilities
- Sessions: S1 Executive Discovery → S2 P1 → S3 P2 → S4 P3 → S5 Analysis → S6 Roadmap

---

## Repository Architecture

```
ai-maturity-framework/
├── .github/                           # GitHub config (copilot instructions, workflows)
├── app/                               # Assessment tracking application (Rust + Next.js)
│   ├── docs/                          # App-specific documentation (architecture.md)
│   └── src/
│       ├── backend-rust/              # Rust API (Actix Web + GraphQL + PostgreSQL)
│       └── frontend/                  # Next.js 15 UI (React 19 + Tailwind 4)
├── docs/                              # Markdown documentation (authoritative source)
│   ├── framework/                     # Core framework: strategies guide + scoring JSON
│   │   └── assets/                    # Visualization assets (HTML, SVG, PNG)
│   ├── reference/                     # Reference appendices for DOCX/PDF/PPTX sources
│   └── prompts/                       # AI prompt templates for generating deliverables
├── planning/                          # Improvement roadmaps and remediation plans
├── templates/                         # Client-facing templates (DOCX, PDF, XLSX, EML)
│   ├── emails/        {en,es,pt-br}   # Email templates for engagement phases
│   ├── forms/         {en,es,pt-br}   # Assessment forms per pillar
│   ├── onepagers/     {en,es,pt-br}   # Quick-reference one-pagers
│   ├── presentations/                 # Executive decks & engagement journeys (PDF/PPTX)
│   ├── score-criteria/                # Detailed scoring criteria per pillar + methodology
│   ├── session-guide/                 # Facilitator and client preparation guides
│   ├── sow/           {en,es,pt-br}   # Statement of Work templates
│   └── workbooks/                     # Excel assessment workbooks (XLSX)
├── CONTRIBUTING.md                    # Contribution conventions
└── README.md
```

### Key Files

| File | Purpose | Format |
|------|---------|--------|
| `docs/framework/7-strategies-framework.md` | Complete guide: 7 strategies, 3 pillars, 28 capabilities, value chains, T-shirt sizing | Markdown |
| `docs/framework/scoring-criteria.json` | Machine-readable scoring criteria for automated assessment | JSON |
| `docs/reference/docx-reference-appendix.md` | Summarized content from all DOCX source documents | Markdown |
| `docs/reference/pdf-pptx-reference-appendix.md` | Summarized content from all PDF/PPTX source documents | Markdown |
| `docs/prompts/pipeline-insights-prompt.md` | Prompt template (v5.1) for generating Pipeline Insights workbooks | Markdown |
| `templates/score-criteria/*.md` | Scoring criteria per pillar + calculation methodology | Markdown |
| `templates/session-guide/*.md` | Session guide and client preparation guide | Markdown |
| `planning/se-characterization-gaps-remediation-plan.md` | Comprehensive 7-workstream remediation plan | Markdown |

---

## Content Standards

### Markdown Style

- Use **ATX-style headers** (`#`, `##`, `###`).
- Use **tables** for structured or comparative data.
- Include a **Table of Contents** for documents with 4+ sections.
- Use **relative links** for cross-references within the repository.
- Keep prose concise and actionable — this is a practitioner framework, not academic literature.

### File Naming

- **Markdown files**: Use lowercase with hyphens (e.g., `7-strategies-framework.md`).
- **Office documents**: Use the existing naming convention with version suffix `_vX.Y` (e.g., `AI_Maturity_Forms_P1_EN_v2.3.md`).
- **Language folders**: Use lowercase ISO codes: `en`, `es`, `pt-br`.

### Versioning

- Document versions follow the `vX.Y` format (e.g., `v2.3`).
- All `.docx` files must have a corresponding `.md` version alongside them.
- Update references in the markdown documentation when versions change.

### Language Support

Templates are provided in three languages and must stay synchronized:
- **English** (`en`)
- **Spanish** (`es`)
- **Portuguese - Brazil** (`pt-br`)

When adding or updating a template, ensure **all language versions are updated consistently**.

---

## Scoring Criteria JSON Schema

When editing `docs/framework/scoring-criteria.json`, follow this structure:

```json
{
  "metadata": { "version": "...", "last_updated": "..." },
  "maturity_levels": { "L0": {...}, "L1": {...}, "..." : "..." },
  "question_weights": { "high": 1.0, "medium": 0.8, "low": 0.5, "informational": 0.3 },
  "pillar_N": {
    "name": "...",
    "capabilities": {
      "CN": {
        "name": "...",
        "weight": 2|3,
        "questions": {
          "QN": {
            "question": "...",
            "weight": 1.0|0.8|0.5|0.3,
            "unit": "percentage|count|boolean|scale",
            "kpi": "...",
            "evidence": "...",
            "levels": {
              "L0": { "threshold": "...", "description": "..." },
              "L1": { "threshold": "...", "description": "..." },
              "L2": { "threshold": "...", "description": "..." },
              "L3": { "threshold": "...", "description": "..." },
              "L4": { "threshold": "...", "description": "..." }
            }
          }
        }
      }
    }
  }
}
```

**Critical rules for scoring JSON:**
- Every capability **must** have practice-specific level descriptions — do **not** use generic maturity descriptors.
- Level thresholds must be **quantitative** and measurable wherever possible.
- Each question must include `kpi` (what is measured) and `evidence` (how the customer proves it).
- Use the established `unit` types: `percentage`, `count`, `boolean`, `scale`.

---

## Maturity Characterization Guidelines

When writing or editing maturity level descriptions for any capability:

1. **Be practice-specific**: Each capability's L0–L4 must describe behaviors unique to that practice. "Ad-hoc" or "Optimized" alone is insufficient.
2. **Include measurable thresholds**: Use concrete KPIs (e.g., "Code review turnaround < 4 hours" not "Fast code reviews").
3. **Describe tooling AND process**: Maturity is not just tool adoption — it includes practices, culture, and measurement.
4. **Avoid product lock-in in level definitions**: Describe the practice first, then reference specific products (GitHub Copilot, GHAS, etc.) as examples, not requirements.
5. **Reference DORA/SPACE metrics** where applicable:
   - DORA: Deployment Frequency, Lead Time for Changes, Change Failure Rate, Mean Time to Recovery
   - SPACE: Satisfaction, Performance, Activity, Communication, Efficiency

---

## Known Issues & Active Remediation

Be aware of these open issues when working on this repository:

| Issue | Impact | Status |
|-------|--------|--------|
| `scoring-criteria.json` covers only 3/28 capabilities (P1-C1 to P1-C3) | 89% of capabilities lack machine-readable scoring | Active remediation (WS-1) |
| Missing SE disciplines (architecture, requirements, branching) | Incomplete P1 coverage | Active remediation (WS-3) |
| Generic maturity levels across different capabilities | Reduced assessment precision | Active remediation (WS-4) |
| Product-centric characterizations | Biases assessment toward specific tools | Active remediation (WS-5) |

See `planning/se-characterization-gaps-remediation-plan.md` for the detailed remediation plan.

---

## Technology Stack Covered by the Framework

The framework assesses maturity across these product areas (but characterizations should be **practice-first**, not product-first):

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

## Contribution Conventions

- Follow the rules in `CONTRIBUTING.md` for file naming, versioning, and markdown style.
- When adding capabilities or questions, update **both** the scoring JSON and the corresponding form templates.
- Keep the `docs/reference/` appendices in sync with any new or modified source documents.
- Tag changes with the relevant Pillar (P1/P2/P3), Capability (C1–C10), and Strategy (S1–S7) in commit messages where applicable.
- Cross-reference the `planning/` folder for active workstreams before starting new work to avoid conflicts.
