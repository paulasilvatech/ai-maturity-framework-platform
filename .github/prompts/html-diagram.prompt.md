---
description: "Generate an interactive HTML diagram with React, Microsoft branding, click-to-explore nodes, educational annotations, and language selector (PT-BR/ES/EN). USE FOR: create interactive HTML diagram, interactive architecture, HTML flowchart, React visualization, deploy diagram HTML."
agent: "Document Creator"
---

# Create Interactive HTML Diagram

Generate a professional, interactive HTML diagram using React in a single self-contained HTML file.

## Input

**What to diagram:** {{diagram_description}}
**Client name:** {{client_name}}
**Project name:** {{project_name}}
**Version:** {{version}}
**Key components (comma-separated):** {{components}}

## Requirements

### Structure

1. Single self-contained HTML file — no external dependencies except CDN
2. React 18 + Babel standalone via CDN (unpkg.com)
3. All CSS inline — no external stylesheets
4. Opens in any browser with no server, no build step

### Branding & Metadata

1. Header: client name, project name, version, current date
2. Microsoft 4-color branding bar (Red #F25022, Green #7FBA00, Blue #00A4EF, Yellow #FFB900) under header
3. Footer: version, date, author, confidentiality notice
4. Segoe UI font throughout
5. Microsoft palette colors only — no random colors

### Interactivity

1. Language selector in header: EN, PT-BR, ES
2. All text translated in all 3 languages using a translations object
3. Every node clickable — opens a detail panel with description, technologies, and connections
4. Hover effects on all interactive elements
5. Visual connection lines between related components

### Content

1. Educational annotations on key concepts (tooltips or info icons)
2. Each component node shows: icon/emoji, name, brief description
3. Color-coding by category (e.g., frontend=blue, backend=green, data=yellow, security=red)

## Rules

- Do NOT use `fill` or `background` with opacity lower than 0.05 — ensures readability
- Do NOT embed base64 images — use emojis or CSS shapes for icons
- All string literals must go through the translation system — no hardcoded text in JSX
- Filename: `{{project_name}}_v{{version}}_{{date}}.html`
- Save to `output/html/`, archive previous to `output/html/archive/`

## Output

A complete `.html` file that opens in any browser with no server needed.
