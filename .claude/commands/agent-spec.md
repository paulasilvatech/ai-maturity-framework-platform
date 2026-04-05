Generate a Petrobras agent technical specification.

1. Read `context/CLIENT.md` for engagement context
2. Read `.github/skills/petrobras-engagement/SKILL.md` for agent ecosystem details
3. Read existing agent specs in `output/md/` (files 08, 09, 16, 17, 18) to match the established pattern

Generate a complete technical specification with these sections:
1. Overview — agent purpose, domain, phase, runtime
2. Architecture — runtime configuration, model selection, integration points
3. MCP Tools — table of tools exposed and consumed
4. Workflows — 4-channel implementation (IDE, Chat, ChatOps, Background)
5. Guardrails — GREEN/YELLOW/RED classification
6. Handoff Contracts — interaction with other agents
7. Acceptance Criteria — measurable production readiness criteria
8. Mermaid Diagram — architecture or workflow visualization

Language: English. Filename: `NN_Title_vX.Y.Z_YYYY-MM-DD.md`. Must include YAML frontmatter, Change Log, Table of Contents, and References.
