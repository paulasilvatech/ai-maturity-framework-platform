---
description: "Create or scaffold an AGENTS.md file for any project. USE FOR: create AGENTS.md, scaffold AGENTS.md, project setup for AI agents, agent-readable documentation."
agent: "Agent Creator"
---

# Create AGENTS.md

Generate an AGENTS.md file for a project. AGENTS.md is the open standard for guiding AI coding agents (works with Copilot, Claude Code, Codex, Cursor, and 30+ others).

## Input

**Project name:** {{project_name}}
**Language/framework:** {{tech_stack}}
**Package manager:** {{package_manager}}
**Key conventions:** {{conventions}}

## Instructions

1. Scan the repository to discover build commands, test frameworks, and project structure
2. Identify language-specific conventions already in use (formatting, naming, patterns)
3. Generate the AGENTS.md following the template below
4. Keep each section concise — agents parse these files on every interaction
5. Use concrete commands, not placeholders — agents should copy-paste and run

## Rules

- Every command must be runnable as-is — no `[fill in]` or `TODO`
- Include only sections relevant to the project — omit empty sections
- Architecture section should name specific patterns (e.g., "MVC", "hexagonal", "monorepo") not vague descriptions
- Security section must cover secrets management even if the project has no auth

## Output

Generate a complete AGENTS.md with these sections:

```markdown
# AGENTS.md

## Project Overview
[Brief description, architecture pattern, key technical decisions]

## Setup Commands
- Install deps: `{{install_command}}`
- Start dev server: `{{dev_command}}`
- Run tests: `{{test_command}}`
- Build: `{{build_command}}`
- Lint: `{{lint_command}}`

## Project Structure
[Key directories and their purpose — 1 line each]

## Code Style
- [Language-specific conventions]
- [Formatting rules (tool + config file)]
- [Naming conventions]

## Testing Instructions
- [How to run tests]
- [How to add new tests]
- [Coverage requirements]
- [What must pass before committing]

## PR Instructions
- Title format: `[component] description`
- Always run linter and tests before committing
- [Branch naming convention]
- [Review guidelines]

## Security Considerations
- [Auth patterns]
- [Secrets management — never commit .env]
- [Data handling rules]
```

Adapt sections and commands to the specific tech stack provided.
