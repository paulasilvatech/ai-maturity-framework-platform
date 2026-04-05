# .github/ — AI Primitives

Reusable AI customization files for VS Code (GitHub Copilot), Claude Code, and Claude Desktop.

## Structure

| Directory | Files | Purpose |
|-----------|-------|---------|
| [`agents/`](agents/) | `.agent.md` | Persistent modes with persona, steps, and tools |
| [`skills/`](skills/) | `SKILL.md` | Domain knowledge loaded by agents before generating |
| [`prompts/`](prompts/) | `.prompt.md` | One-shot slash commands with `{{variable}}` inputs |
| [`instructions/`](instructions/) | `.instructions.md` | Auto-applied rules by file type via `applyTo` glob |
| [`copilot-instructions.md`](copilot-instructions.md) | 1 | Always-on workspace rules |
| [`CODEOWNERS`](CODEOWNERS) | 1 | Auto-assign PR reviewers |
| [`PULL_REQUEST_TEMPLATE.md`](PULL_REQUEST_TEMPLATE.md) | 1 | PR checklist |
| [`ISSUE_TEMPLATE/`](ISSUE_TEMPLATE/) | — | Bug report + new agent templates |

## Agent Architecture

**1 generalist + N specialists.** Skills are the source of truth — the generalist agent loads them before generating.

| Agent | Type | Purpose |
|-------|------|---------|
| **Document Creator** | Generalist | Routes to any skill (DOCX, PPTX, PDF, XLSX, MD, FigJam, HTML, Site) |
| **Orchestrator** | Specialist | Interactive workspace onboarding |
| **Meeting Analyst** | Specialist | Process transcriptions → journal + CLIENT.md updates |
| **Agent Creator** | Specialist | Create new agents/skills/prompts |
| **Agent Validator** | Specialist | Audit AI primitives for correctness |
| **Prompt Engineer** | Specialist | Generate production-ready prompts |
| **Skill Architect** | Specialist | Create production-grade skills |

## How They Work Together

```
Prompts ──(agent: field)──→ Agents ──(Step 0)──→ Skills
                                                    ↓
Instructions ──(applyTo glob)──→ Auto-apply    Quality Checklist
```

- **Document Creator** loads the matching **skill** based on user intent (format detection).
- **Specialist agents** handle meta-tasks (onboarding, transcriptions, creating new primitives).
- **Skills** are the single source of truth — agents never hardcode what skills define.
- **Prompts** route to agents via the `agent` field in frontmatter.
- **Instructions** auto-apply when editing matching file types.

## Client-Specific Files

| File | Purpose |
|------|---------|
| `skills/client-engagement/SKILL.md` | Client domain knowledge (stakeholders, tech stack, engagement details) |
| `instructions/client-markdown.instructions.md` | Auto-apply naming rules to `output/md/**/*.md` |
| `prompts/client-status-report.prompt.md` | Generate engagement status report |
| `prompts/client-agent-spec.prompt.md` | Generate agent technical specification |

## References

- [../CLAUDE.md](../CLAUDE.md) — Project brief
- [../AGENTS.md](../AGENTS.md) — Workspace instructions
- [../CONTRIBUTING.md](../CONTRIBUTING.md) — How to add new primitives
