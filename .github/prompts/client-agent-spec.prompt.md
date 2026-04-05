---
description: "Generate a {{client_name}} agent technical specification following the established pattern. USE FOR: generate agent spec, create agent specification, add agent, new agent spec. DO NOT USE FOR: creating full documents or presentations (use Document Creator)."
mode: "agent"
---

## Input

- `{{agent_name}}` — Agent name
- `{{agent_domain}}` — Domain area (e.g., "Pipeline Diagnostics", "Test Automation")
- `{{agent_runtime}}` — Runtime type (e.g., "Azure AI Foundry Hosted Agent")
- `{{agent_phase}}` — Phase (e.g., "Phase 1", "Phase 2a")

## Instructions

1. Read `context/CLIENT.md` for engagement context
2. Read `.github/skills/client-engagement/SKILL.md` for engagement details
3. Read existing agent specs in `output/md/` to match the established pattern
4. Generate a complete technical specification following this structure:

### Required Sections (in order)

1. **Overview** — Agent purpose, domain, phase, and runtime
2. **Architecture** — Runtime configuration, model selection, integration points
3. **MCP Tools** — Table of tools the agent exposes and consumes
4. **Workflows** — Channel implementation (IDE, Chat, ChatOps, Background)
5. **Guardrails** — GREEN/YELLOW/RED classification per action
6. **Handoff Contracts** — How this agent interacts with other agents
7. **Acceptance Criteria** — Measurable criteria for production readiness
8. **Diagram** — Architecture or workflow visualization

### Color Rules for Diagrams

- Primary nodes: `fill:#0078D4,color:#fff` (Microsoft blue)
- Result/success: `fill:#E8F5E9,stroke:#107C10`
- System/integration: `fill:#EFF6FC,stroke:#0078D4`
- Warning/caution: `fill:#FFF3E0,stroke:#FFB900`

## Output

A complete Markdown specification ready to be saved in `output/md/`. Language: **English**. Filename follows `NN_Title_vX.Y.Z_YYYY-MM-DD.md` pattern. Must include YAML frontmatter, Change Log, Table of Contents, and References section.
