---
description: "Scaffold a new Anthropic-style skill (SKILL.md) with proper frontmatter, structure, and best practices. USE FOR: create a skill, new skill, scaffold skill, SKILL.md template, write a skill file."
agent: "Skill Architect"
---

# Create a Skill

Scaffold a new SKILL.md file following Anthropic's Agent Skills standard.

## Input

**Skill name:** {{skill_name}}
**What it does:** {{skill_purpose}}
**Trigger phrases:** {{trigger_phrases}}
**Anti-triggers (what it's NOT for):** {{anti_triggers}}

## Instructions

1. Create the directory `.github/skills/{{skill_name}}/`
2. Generate the SKILL.md inside that directory
3. The `name` field in frontmatter MUST match the folder name exactly
4. The `description` MUST follow the "USE FOR / DO NOT USE FOR" pattern
5. Include concrete examples, not abstract placeholders

## Description Writing Rules

- Include verbs the user would say: "create", "review", "debug", "generate"
- Include domain nouns: "Dockerfile", "API", "diagram", "agent"
- Keep under 300 characters — long descriptions dilute matching
- Always include both USE FOR and DO NOT USE FOR

## Output

Generate a complete SKILL.md:

```markdown
---
name: "{{skill_name}}"
description: "{{skill_purpose}}. USE FOR: {{trigger_phrases}}. DO NOT USE FOR: {{anti_triggers}}."
---

# {{skill_name}}

[Clear description of what this skill does, when it activates, and what value it provides]

## Steps

1. [First step — specific and actionable]
2. [Second step — what to do next]
3. [Validation step — how to verify the output]

## Guidelines

- [Key rule 1 — with rationale if non-obvious]
- [Key rule 2]
- [Constraint — what to avoid and why]

## Output Format

[Exact format: file type, structure, required sections, naming convention]

## Quality Checklist

- [ ] Output matches the requested format
- [ ] All template variables are resolved (no `{{}}` left)
- [ ] Content follows project conventions
- [ ] No placeholder text remains
```

The description field must include trigger phrases that match what users actually say. This is the discovery surface — if keywords aren't there, the agent won't find the skill.
