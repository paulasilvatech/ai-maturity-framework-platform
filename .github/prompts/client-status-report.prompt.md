---
description: "Generate an engagement status report for {{client_name}} by reading journal entries, deliverables, and CLIENT.md. USE FOR: status report, engagement status, project status, what was done, progress report. DO NOT USE FOR: creating new deliverables (use specific generators), processing transcriptions (use process-transcription)."
mode: "agent"
---

## Input

- `{{period}}` — Period to cover (e.g., "last week", "March 2026", "since 03/12")

## Instructions

1. Read `context/CLIENT.md` for engagement context
2. Read all entries in `context/journal/` within the period
3. List all files in `output/md/` modified within the period
4. Read `AGENTS.md` for workspace rules

## Output

Generate a structured status report in English:

```markdown
# {{client_name}} — Status Report

**Period:** {{period}}
**Date:** [today]
**Author:** {{author_name}}

## Executive Summary
[2-3 sentence summary of progress]

## Activities Completed
- [Activity 1 — with link to deliverable]
- [Activity 2]

## Deliverables Produced
| Document | Version | Status |
|----------|---------|--------|
| [name](link) | vX.Y.Z | draft/review/ready |

## Decisions Recorded
- [Decision from journal entries]

## Next Steps
- [Next action with deadline if known]

## Blockers / Risks
- [Open item or risk]
```
