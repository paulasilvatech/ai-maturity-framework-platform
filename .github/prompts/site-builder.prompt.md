---
description: "Generate a professional interactive multi-page website from project documentation using React 18 + TypeScript + Tailwind CSS. Transforms Markdown deliverables into a complete site with landing page, navigation, i18n, and Microsoft branding. USE FOR: create interactive site, build project portal, generate documentation site, transform markdown into website, client-facing web portal."
agent: "Document Creator"
---

## Input

- `{{project_name}}` — Project name for the site title and branding
- `{{source_path}}` — Path to Markdown source files (e.g., `output/md/`)
- `{{version}}` — Site version (e.g., "1.0.0")

## Instructions

1. Read all `.md` files in `{{source_path}}`
2. Load the `interactive-sites` skill for the React template, i18n system, and design rules
3. Map each document to a page with navigation hierarchy
4. Generate landing page with hero section, KPI cards, and navigation grid
5. Include trilingual support (EN/PT-BR/ES) with language selector
6. Bundle to single portable HTML file for distribution

## Output

A complete interactive website saved to `output/html/` with:
- Landing page with project overview and navigation
- One page per source document
- Dark sidebar navigation with hash-based routing
- Microsoft + GitHub logo branding
- Language selector (EN/PT-BR/ES)
- Portable `bundle.html` for distribution
