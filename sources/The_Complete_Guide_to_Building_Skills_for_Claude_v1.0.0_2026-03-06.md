---
title: "The Complete Guide to Building Skills for Claude"
description: "Comprehensive guide covering fundamentals, planning, design, testing, distribution, and best practices for creating production-ready skills for Claude AI."
author: "Anthropic"
date: "2026-01-26"
version: "1.0.0"
status: "approved"
tags: ["claude", "skills", "anthropic", "ai", "mcp", "agent-skills"]
---

# The Complete Guide to Building Skills for Claude

> A practical, end-to-end guide for building effective skills that teach Claude how to handle specific tasks and workflows — from fundamentals to distribution.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-06 | Anthropic | Initial version (adapted from official Anthropic PDF) |

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. Fundamentals](#2-fundamentals)
- [3. Planning and Design](#3-planning-and-design)
- [4. Testing and Iteration](#4-testing-and-iteration)
- [5. Distribution and Sharing](#5-distribution-and-sharing)
- [6. Patterns and Troubleshooting](#6-patterns-and-troubleshooting)
- [7. Resources and References](#7-resources-and-references)

---

## 1. Introduction

A **skill** is a set of instructions — packaged as a simple folder — that teaches Claude how to handle specific tasks or workflows. Skills are one of the most powerful ways to customize Claude for specific needs. Instead of re-explaining preferences, processes, and domain expertise in every conversation, skills let you teach Claude once and benefit every time.

Skills are powerful when you have **repeatable workflows**: generating frontend designs from specs, conducting research with consistent methodology, creating documents that follow your team's style guide, or orchestrating multi-step processes.

### Two Paths Through This Guide

| Path | Focus | Key Sections |
|------|-------|-------------|
| **Standalone skills** | Skills without MCP dependencies | Fundamentals, Planning and Design, Category 1-2 |
| **MCP-enhanced skills** | Skills that enhance MCP integrations | "Skills + MCP" section, Category 3 |

Both paths share the same technical requirements but let you focus on what's relevant to your use case.

### Who This Is For

- **Developers** who want Claude to follow specific workflows consistently
- **Power users** who want repeatable, high-quality results
- **Teams** looking to standardize how Claude works across their organization

### What You'll Get

By the end, you'll be able to build a functional skill in a single sitting. Expect about **15-30 minutes** to build and test your first working skill using the skill-creator.

---

## 2. Fundamentals

### What Is a Skill?

A skill is a folder containing:

| File/Folder | Required | Purpose |
|-------------|----------|---------|
| `SKILL.md` | Yes | Main instructions in Markdown with YAML frontmatter |
| `scripts/` | No | Executable code (Python, Bash, etc.) |
| `references/` | No | Documentation loaded as needed |
| `assets/` | No | Templates, fonts, icons used in output |

### Core Design Principles

#### Progressive Disclosure

Skills use a **three-level system** to minimize token usage while maintaining specialized expertise:

1. **First level (YAML frontmatter)** — always loaded in Claude's system prompt. Provides just enough information for Claude to know when each skill should be used.
2. **Second level (SKILL.md body)** — loaded when Claude thinks the skill is relevant to the current task. Contains the full instructions and guidance.
3. **Third level (Linked files)** — additional files that Claude navigates and discovers only as needed.

#### Composability

Claude can load multiple skills simultaneously. Your skill should work well alongside others, not assume it's the only capability available.

#### Portability

Skills work identically across **Claude.ai**, **Claude Code**, and **API**. Create a skill once and it works across all surfaces without modification, provided the environment supports any dependencies the skill requires.

### Skills + MCP Connectors

> Building standalone skills without MCP? Skip to [Planning and Design](#3-planning-and-design).

If you already have a working MCP server, you've done the hard part. Skills are the **knowledge layer** on top — capturing workflows and best practices.

#### The Kitchen Analogy

| Layer | Role | Example |
|-------|------|---------|
| **MCP (Connectivity)** | The professional kitchen — tools, ingredients, equipment | Connects Claude to Notion, Asana, Linear, etc. |
| **Skills (Knowledge)** | The recipes — step-by-step instructions | Teaches Claude *how* to use the service effectively |

#### Without Skills vs. With Skills

| Without Skills | With Skills |
|---------------|------------|
| Users don't know what to do after connecting MCP | Pre-built workflows activate automatically |
| Support tickets asking "how do I do X?" | Consistent, reliable tool usage |
| Each conversation starts from scratch | Best practices embedded in every interaction |
| Inconsistent results — users prompt differently | Lower learning curve for your integration |

---

## 3. Planning and Design

### Start with Use Cases

Before writing any code, identify **2-3 concrete use cases** your skill should enable.

#### Good Use Case Definition

```
Use Case: Project Sprint Planning
Trigger: User says "help me plan this sprint" or "create sprint tasks"
Steps:
  1. Fetch current project status from Linear (via MCP)
  2. Analyze team velocity and capacity
  3. Suggest task prioritization
  4. Create tasks in Linear with proper labels and estimates
Result: Fully planned sprint with tasks created
```

#### The Three Use Case Categories

| Category | Purpose | Example Skill | Key Techniques |
|----------|---------|--------------|---------------|
| **1. Document & Asset Creation** | Creating consistent, high-quality output | `frontend-design` | Embedded style guides, template structures, quality checklists |
| **2. Workflow Automation** | Multi-step processes with consistent methodology | `skill-creator` | Step-by-step workflows, validation gates, iterative refinement |
| **3. MCP Enhancement** | Workflow guidance on top of MCP tool access | `sentry-code-review` | Coordinated MCP calls, domain expertise, error handling |

### Define Success Criteria

These are aspirational targets — rough benchmarks rather than precise thresholds.

#### Quantitative Metrics

| Metric | Target | How to Measure |
|--------|--------|---------------|
| Skill triggers on relevant queries | 90% | Run 10-20 test queries; track auto-trigger rate |
| Workflow completion efficiency | X tool calls | Compare with/without skill; count tool calls and tokens |
| Failed API calls per workflow | 0 | Monitor MCP server logs; track retry rates |

#### Qualitative Metrics

- Users don't need to prompt Claude about next steps
- Workflows complete without user correction
- Consistent results across sessions
- New users can accomplish the task on first try

### Technical Requirements

#### File Structure

```
your-skill-name/
├── SKILL.md              # Required — main skill file
├── scripts/              # Optional — executable code
│   ├── process_data.py
│   └── validate.sh
├── references/           # Optional — documentation
│   ├── api-guide.md
│   └── examples/
└── assets/               # Optional — templates, etc.
    └── report-template.md
```

#### Critical Rules

| Rule | Correct | Incorrect |
|------|---------|-----------|
| SKILL.md naming | `SKILL.md` (case-sensitive) | `SKILL.MD`, `skill.md` |
| Folder naming | `notion-project-setup` (kebab-case) | `Notion Project Setup`, `notion_project_setup` |
| No README.md | All docs in SKILL.md or `references/` | Including README.md inside skill folder |

### YAML Frontmatter — The Most Important Part

The frontmatter is how Claude decides whether to load your skill. This is the first level of progressive disclosure.

#### Minimal Required Format

```yaml
---
name: your-skill-name
description: What it does. Use when user asks to [specific phrases].
---
```

#### Field Requirements

| Field | Required | Rules |
|-------|----------|-------|
| `name` | Yes | kebab-case, no spaces/capitals, must match folder name |
| `description` | Yes | What it does + when to use it + key capabilities. Under 1024 characters. No XML tags. |
| `license` | No | e.g., MIT, Apache-2.0 |
| `compatibility` | No | Environment requirements (1-500 chars) |
| `metadata` | No | Custom key-value pairs (author, version, mcp-server) |

#### Security Restrictions

Forbidden in frontmatter:
- XML angle brackets (`<` `>`)
- Skills with "claude" or "anthropic" in name (reserved)

> **Why:** Frontmatter appears in Claude's system prompt. Malicious content could inject instructions.

### Writing Effective Descriptions

**Structure:** `[What it does]` + `[When to use it]` + `[Key capabilities]`

#### Good Descriptions

```yaml
# Specific and actionable
description: Analyzes Figma design files and generates developer handoff
  documentation. Use when user uploads .fig files, asks for "design specs",
  "component documentation", or "design-to-code handoff".

# Includes trigger phrases
description: Manages Linear project workflows including sprint planning,
  task creation, and status tracking. Use when user mentions "sprint",
  "Linear tasks", "project planning", or asks to "create tickets".

# Clear value proposition
description: End-to-end customer onboarding workflow for PayFlow. Handles
  account creation, payment setup, and subscription management. Use when
  user says "onboard new customer", "set up subscription", or "create
  PayFlow account".
```

#### Bad Descriptions

```yaml
# Too vague
description: Helps with projects.

# Missing triggers
description: Creates sophisticated multi-page documentation systems.

# Too technical, no user triggers
description: Implements the Project entity model with hierarchical relationships.
```

### Writing the Main Instructions

Recommended structure after frontmatter:

```markdown
# Your Skill Name

## Instructions

### Step 1: [First Major Step]
Clear explanation of what happens.

### Step 2: [Next Step]
[Details with specific commands or actions]

## Examples

Example 1: [common scenario]
User says: "Set up a new marketing campaign"
Actions:
  1. Fetch existing campaigns via MCP
  2. Create new campaign with provided parameters
Result: Campaign created with confirmation link

## Troubleshooting

Error: [Common error message]
Cause: [Why it happens]
Solution: [How to fix]
```

#### Best Practices for Instructions

1. **Reference bundled resources clearly:**
   ```
   Before writing queries, consult `references/api-patterns.md` for:
   - Rate limiting guidance
   - Pagination patterns
   - Error codes and handling
   ```

2. **Use progressive disclosure** — keep SKILL.md focused on core instructions; move detailed docs to `references/`

3. **Be specific and actionable:**
   - Good: `Run python scripts/validate.py --input {filename} to check data format.`
   - Bad: `Validate the data before proceeding.`

4. **Include error handling** for common MCP issues

---

## 4. Testing and Iteration

### Testing Approaches

| Approach | Setup | Use When |
|----------|-------|----------|
| **Manual testing in Claude.ai** | None | Fast iteration, small teams |
| **Scripted testing in Claude Code** | Low | Repeatable validation across changes |
| **Programmatic testing via API** | High | Systematic evaluation at scale |

> **Pro Tip:** Iterate on a single task until Claude succeeds, then extract the winning approach into a skill. This leverages Claude's in-context learning and provides faster signal than broad testing.

### Recommended Testing Framework

#### 1. Triggering Tests

**Goal:** Ensure your skill loads at the right times.

```
Should trigger:
- "Help me set up a new ProjectHub workspace"
- "I need to create a project in ProjectHub"
- "Initialize a ProjectHub project for Q4 planning"

Should NOT trigger:
- "What's the weather in San Francisco?"
- "Help me write Python code"
- "Create a spreadsheet" (unless your skill handles sheets)
```

#### 2. Functional Tests

**Goal:** Verify the skill produces correct outputs.

```
Test: Create project with 5 tasks
Given: Project name "Q4 Planning", 5 task descriptions
When: Skill executes workflow
Then:
  - Project created in ProjectHub
  - 5 tasks created with correct properties
  - All tasks linked to project
  - No API errors
```

#### 3. Performance Comparison

**Goal:** Prove the skill improves results vs. baseline.

| Metric | Without Skill | With Skill |
|--------|--------------|------------|
| Back-and-forth messages | 15 | 2 clarifying questions |
| Failed API calls | 3 retries | 0 |
| Tokens consumed | 12,000 | 6,000 |
| Workflow completion | Manual | Automatic |

### Using the Skill-Creator Skill

The `skill-creator` skill — available in Claude.ai via plugin directory or download for Claude Code — helps you build and iterate:

- **Creating:** Generate skills from natural language descriptions; produce properly formatted SKILL.md
- **Reviewing:** Flag common issues (vague descriptions, missing triggers)
- **Iterating:** Bring edge cases and failures back to improve the skill

```
"Use the skill-creator skill to help me build a skill for [your use case]"
```

### Iteration Signals

| Signal Type | Symptoms | Solution |
|-------------|----------|----------|
| **Undertriggering** | Skill doesn't load when it should; users manually enabling it | Add more detail and trigger keywords to description |
| **Overtriggering** | Skill loads for irrelevant queries; users disabling it | Add negative triggers, be more specific |
| **Execution issues** | Inconsistent results; API failures; user corrections needed | Improve instructions, add error handling |

---

## 5. Distribution and Sharing

### Current Distribution Model (January 2026)

#### For Individual Users

1. Download the skill folder
2. Zip the folder (if needed)
3. Upload to Claude.ai via **Settings > Capabilities > Skills**
4. Or place in Claude Code skills directory

#### For Organizations

- Admins can deploy skills workspace-wide (shipped December 18, 2025)
- Automatic updates and centralized management

### Using Skills via API

For programmatic use cases — applications, agents, or automated workflows:

| Use Case | Best Surface |
|----------|-------------|
| End users interacting directly | Claude.ai / Claude Code |
| Manual testing during development | Claude.ai / Claude Code |
| Individual, ad-hoc workflows | Claude.ai / Claude Code |
| Applications using skills programmatically | API |
| Production deployments at scale | API |
| Automated pipelines and agent systems | API |

Key API capabilities:
- `/v1/skills` endpoint for listing and managing skills
- Add skills to Messages API via `container.skills` parameter
- Version control through Claude Console
- Works with the Claude Agent SDK

> **Note:** Skills in the API require the Code Execution Tool beta.

### An Open Standard

Anthropic published **Agent Skills as an open standard**. Like MCP, skills should be portable across tools and platforms. The same skill should work whether you're using Claude or other AI platforms.

### Recommended Distribution Approach

1. **Host on GitHub** — public repo, clear README, example usage with screenshots
2. **Document in your MCP repo** — link to skills, explain combined value
3. **Create an installation guide** — step-by-step for Claude.ai and Claude Code

### Positioning Your Skill

**Focus on outcomes, not features:**

- Good: *"The ProjectHub skill enables teams to set up complete project workspaces in seconds — including pages, databases, and templates — instead of spending 30 minutes on manual setup."*
- Bad: *"The ProjectHub skill is a folder containing YAML frontmatter and Markdown instructions that calls our MCP server tools."*

**Highlight the MCP + skills story:**

> *"Our MCP server gives Claude access to your Linear projects. Our skills teach Claude your team's sprint planning workflow. Together, they enable AI-powered project management."*

---

## 6. Patterns and Troubleshooting

These patterns emerged from skills created by early adopters and internal teams at Anthropic.

### Choosing Your Approach

| Approach | When to Use | Start With |
|----------|-------------|------------|
| **Problem-first** | You have a workflow to automate | Identify the problem, then choose tools |
| **Tool-first** | You have MCP access to enhance | Explore what the tools can do, build workflows around capabilities |

### Pattern 1: Sequential Workflow Orchestration

**Use when:** Users need multi-step processes in a specific order.

```markdown
## Instructions

### Step 1: Gather Requirements
Ask the user for project name and description.

### Step 2: Create Project
Use the MCP tool to create the project entity.

### Step 3: Configure Settings
Apply default settings from the template.

### Step 4: Validate
Verify all components are properly linked.
```

### Pattern 2: Conditional Branching

**Use when:** Different user inputs require different workflows.

```markdown
## Instructions

Determine the user's intent:
- If creating a new project → follow the Creation workflow
- If updating an existing project → follow the Update workflow
- If generating a report → follow the Reporting workflow
```

### Pattern 3: MCP Coordination

**Use when:** Multiple MCP servers need to work together.

```markdown
## Instructions

### Step 1: Fetch data from Service A
Use the Service A MCP to retrieve current state.

### Step 2: Transform and validate
Process the data according to business rules.

### Step 3: Update Service B
Push the transformed data to Service B via MCP.

### Step 4: Confirm and notify
Verify the update and notify stakeholders.
```

### Common Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| Skill doesn't trigger | Description too vague or missing trigger phrases | Add specific user phrases to description field |
| Triggers on wrong queries | Description too broad | Add negative triggers, narrow scope |
| MCP connection failures | Server not running or auth issues | Add connection verification as first step |
| Inconsistent output quality | Instructions not specific enough | Add examples, checklists, and validation steps |
| Token usage too high | Loading unnecessary context | Use progressive disclosure — move details to `references/` |
| Skill conflicts with others | Overlapping descriptions | Differentiate descriptions, add negative triggers |

---

## 7. Resources and References

### Official Documentation

| Resource | URL |
|----------|-----|
| Skills API Quickstart | [docs.anthropic.com](https://docs.anthropic.com) |
| Create Custom Skills | [docs.anthropic.com](https://docs.anthropic.com) |
| Skills in the Agent SDK | [docs.anthropic.com](https://docs.anthropic.com) |
| Agent Skills Specification | [github.com/anthropics/skills](https://github.com/anthropics/skills) |
| MCP Documentation | [modelcontextprotocol.io](https://modelcontextprotocol.io) |

### Key Takeaways

1. **Start small** — build one skill for one workflow, iterate until it works reliably
2. **Frontmatter is everything** — the description determines whether Claude ever loads your skill
3. **Progressive disclosure** — keep SKILL.md lean, use `references/` for detailed docs
4. **Test triggering first** — a skill that doesn't activate is useless regardless of content quality
5. **Skills + MCP = value** — skills turn raw tool access into reliable workflows
6. **Iterate on feedback** — skills are living documents that improve with use

### Source

This document was adapted from *"The Complete Guide to Building Skills for Claude"* published by Anthropic (January 2026).
