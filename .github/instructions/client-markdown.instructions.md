---
applyTo: "output/md/**/*.md"
description: "Enforces {{client_name}} Markdown conventions: English language, naming pattern, required frontmatter fields, markdown-first policy, and editorial standards for client deliverables."
---

# {{client_name}} Markdown Standards

## Language

- All content in **English**.
- Technical terms and acronyms (MCP, ADR, SoW, SDLC) do not need translation.

## Filename Convention

Pattern: `NN_Title_vX.Y.Z_YYYY-MM-DD.md` (sequential numbering)

Examples:
- `01_Execution_Plan_v1.0.0_2026-03-08.md`
- `02_Executive_Brief_v1.0.0_2026-03-09.md`

## Required Frontmatter

Every file must include:

```yaml
---
title: "{{client_name}} — [Title]"
description: "[Brief description]"
author: "{{author_name}}"
date: "YYYY-MM-DD"
version: "X.Y.Z"
status: "draft|review|ready"
tags: ["{{client_slug}}", ...]
artifact_type: "[type]"
client: "{{client_name}}"
source_refs:
  - "[path to source]"
---
```

## Markdown-First Policy

- Every active document must have a Markdown version in `output/md/`.
- New binaries (DOCX, PPTX, PDF, XLSX) require a corresponding Markdown file.
- Existing documents without Markdown versions must have one created.
- The Markdown version is the canonical editorial source; binaries are generated from it.

## Versioning and Archiving

- Use semantic versioning: major.minor.patch.
- Include a `## Change Log` table tracking all versions.
- Before overwriting, move the previous version to `output/md/archive/`.
- Filename must include the version and date.

## Diagrams

- **Use inline SVG** for all diagrams. Do NOT use Mermaid code blocks (Mermaid is only for FigJam via MCP).
- SVG style: `fill="#FFFFFF"` (white), text `fill="#323130"` (black), Microsoft colors on `stroke` (`#0078D4`, `#F25022`, `#7FBA00`, `#FFB900`).
- Every diagram MUST have a descriptive paragraph above it explaining what it shows.

## Editorial Rules

- Use `sources/` (lowercase) in all paths and references.
- `context/CLIENT.md` is the source of truth for client facts.
- **Never fabricate data** — every metric, KPI, or statistic must have a hyperlink to a credible source (Gartner, DORA, Microsoft, GitHub, Anthropic, IDC, McKinsey, IBM).
- Include a `## References` section at the end with all cited references and full URLs.
- Editorial UX: bold key terms, callout blocks (`> **Note:**`), tables for comparisons, icons/badges where appropriate.
