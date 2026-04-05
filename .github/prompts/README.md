# .github/prompts/ — Slash Commands

Slash commands. Prompts route to agents via the `agent` field in frontmatter.

## Prompts by Agent

### Document Creator
`/markdown` `/docx` `/pptx` `/xlsx` `/pdf` `/html-diagram` `/figma-diagram` `/site-builder`

### Agent Creator
`/agents-md` `/generate-agent-packages` `/client-agent-spec`

### Prompt Engineer
`/spec-driven` `/generate-lean-architecture-diagrams`

### Meeting Analyst
`/process-transcription`

### Orchestrator
`/onboard`

### Skill Architect
`/create-skill`

### No agent (standalone)
`/review` `/client-status-report` `/create-mcp-server`

## Format

File: `<command-name>.prompt.md` with YAML frontmatter (`description`, `agent`, optional `{{variables}}`).

[Back to parent](../README.md)
