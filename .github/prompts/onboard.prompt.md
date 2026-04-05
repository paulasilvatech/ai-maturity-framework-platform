---
description: "Interactive onboarding wizard that sets up a new client workspace. Collects client info, fills CLIENT.md, starts MCP server, and validates everything. USE FOR: onboard client, setup workspace, initialize project, new engagement, get started, configure template."
agent: "Orchestrator"
---

# Onboard New Client

Set up a new client workspace interactively.

## Input

**Client name:** {{client_name}}
**Your name (author):** {{author_name}}

## Instructions

1. Start by asking structured questions to collect all client information
2. Fill in `context/CLIENT.md` with real values (replace all `{{}}` placeholders)
3. Append client-specific rules to `.github/copilot-instructions.md` (if any)
4. Start the MCP server (`cd mcp-servers && make up`)
5. Run validation checks and present results
6. Show available agents and suggested first actions

## Rules

- Ask questions in 3 rounds (Basics, Strategy, Preferences) using the askQuestions tool
- Never leave `{{}}` placeholders in CLIENT.md -- remove unfilled rows
- Append to copilot-instructions.md, never overwrite existing sections
- If Docker is not running, skip MCP startup and note it in validation
- End with a concrete list of suggested next actions

## Output

1. Filled `context/CLIENT.md` _with no placeholders_
2. Updated `.github/copilot-instructions.md` _(if client-specific rules provided)_
3. Validation report table
4. Available agents/prompts table with suggested first actions
