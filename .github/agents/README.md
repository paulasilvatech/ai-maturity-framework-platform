# .github/agents/ — Agent Definitions

Agent definitions. See [../README.md](../README.md) for architecture.

## Agents

Add agent definitions as `.agent.md` files in this directory. Follow the generalist + specialist pattern.

| Name | Type | Purpose |
|------|------|---------|
| Document Creator | Generalist | Creates documents, presentations, spreadsheets, PDFs, diagrams, and sites by loading the appropriate skill |
| Orchestrator | Specialist | Interactive onboarding wizard that sets up new client workspaces |
| Meeting Analyst | Specialist | Processes Teams transcriptions, emails, and messages into structured markdown with insights |
| Skill Architect | Specialist | Creates production-ready SKILL.md files following Anthropic Agent Skills specification |
| Agent Creator | Specialist | Creates .agent.md, SKILL.md, .prompt.md, .instructions.md, and other AI customization files |
| Agent Validator | Specialist | Audits AI customization files for correctness, discoverability, and best practices compliance |
| Prompt Engineer | Specialist | Generates production-ready prompts for Claude models using Spec-Driven Development methodology |

## Conventions

- Agents follow: Step 0 (load skill) > Step 1 (gather) > Step N (generate) > Validate
- Skills are the source of truth -- agents load them, never hardcode what skills define
- File format: `<name>.agent.md` with YAML frontmatter (`name`, `description`, `tools`)

[Back to parent](../README.md)
