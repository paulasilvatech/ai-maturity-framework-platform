---
description: "Run a Spec-Driven Development workflow — from idea to implementation plan. USE FOR: spec-kit workflow, spec-driven, specify a project, create a spec, constitution and plan, /speckit flow."
agent: "Prompt Engineer"
---

# Spec-Driven Development Workflow

Guide me through the Spec-Driven Development cycle from github/spec-kit. Each phase builds on the previous — do not skip phases.

## Input

**Project idea:** {{project_idea}}
**Tech stack (optional):** {{tech_stack}}
**Development mode:** {{dev_mode}} (greenfield / brownfield / exploration)

## Instructions

Execute all 5 phases sequentially. After each phase, present the output and ask for confirmation before proceeding to the next.

### Phase 1: Constitution

Define the governing principles that will constrain all decisions:

| Category | Principle |
|----------|----------|
| Code quality | Testing coverage, linting, type safety |
| Performance | Latency targets, throughput requirements |
| Security | Auth model, data handling, OWASP compliance |
| UX | Accessibility, responsiveness, error handling |
| Operations | Logging, monitoring, deployment strategy |

### Phase 2: Specification

Describe **what** to build and **why** — not how. Focus on:
- User stories in "As a [role], I want [action], so that [outcome]" format
- Key features with acceptance criteria
- Explicit boundaries: what is IN scope and what is NOT
- Success metrics: how do we know this works?

### Phase 3: Clarification

Identify underspecified areas. Ask **at most 5** clarifying questions about:
- Ambiguous requirements ("what does 'fast' mean?")
- Missing edge cases ("what happens when X fails?")
- Integration points ("which API version?")
- Data models ("what are the relationships?")
- Constraints ("budget, timeline, team size?")

Wait for answers before proceeding to Phase 4.

### Phase 4: Plan

Create a technical implementation plan:
- Architecture decisions with rationale (ADR-style)
- Component breakdown with responsibilities
- API contracts (endpoints, methods, payloads)
- Data models (entities, relationships, storage)
- Dependencies (external services, libraries, APIs)
- Risk assessment (what could go wrong?)

### Phase 5: Tasks

Generate an ordered, dependency-aware task list:

| # | Task | Depends On | Complexity | Deliverable |
|---|------|-----------|------------|-------------|
| 1 | Setup project scaffold | — | S | Repo with CI/CD |
| 2 | Implement data model | 1 | M | Schema + migrations |

## Rules

- Each phase must be completed before starting the next
- Ask for user confirmation between phases — do not auto-proceed
- Tasks must be atomic — each task produces one testable deliverable
- Use the spec-kit methodology: specifications define the **what** before the **how**
- If the user specifies brownfield mode, start with Clarification (Phase 3) to understand existing code
- Never fabricate complexity estimates — base them on scope and dependencies

## Output

Return all 5 phases as a single structured markdown document with:
- YAML frontmatter (title, date, version, status: draft)
- Clear phase headers
- Tables for structured data
- ADR-style decision records in the Plan phase
- Numbered task list with dependency graph
