# Contributing to AI Maturity Framework

Thank you for your interest in contributing to the AI Maturity Framework! This document provides guidelines for making contributions.

## How to Contribute

### Reporting Issues

- Use [GitHub Issues](https://github.com/paulanunes85/ai-maturity-framework/issues) to report bugs or suggest improvements.
- Include as much detail as possible: which document, what section, and what the expected vs. actual content is.

### Proposing Changes

1. **Fork** the repository.
2. **Create a branch** from `main` with a descriptive name (e.g., `update-scoring-criteria`, `add-french-templates`).
3. **Make your changes** following the conventions below.
4. **Submit a Pull Request** with a clear description of what changed and why.

## Repository Structure

```
ai-maturity-framework/
├── docs/                    # Markdown documentation
│   ├── framework/           # Core framework docs & scoring criteria
│   ├── reference/           # Reference appendices & links
│   └── prompts/             # AI prompt templates
├── templates/               # Office document templates (DOCX + MD)
│   ├── presentations/       # Executive decks (PDF/PPTX)
│   ├── forms/               # Assessment forms by language (en/es/pt-br)
│   ├── emails/              # Email templates by language
│   ├── onepagers/           # One-pager PDFs by language
│   ├── score-criteria/      # Scoring criteria documents
│   ├── session-guide/       # Session guides & client prep
│   ├── sow/                 # Statement of Work templates
│   └── workbooks/           # Excel assessment workbooks
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

## Conventions

### File Naming

- **Markdown files**: Use lowercase with hyphens (e.g., `7-strategies-framework.md`).
- **Office documents**: Use the existing naming convention with version suffix (e.g., `_v2.3.docx`).
- **Language folders**: Use lowercase ISO codes (`en`, `es`, `pt-br`).

### Languages

Templates are provided in three languages:
- **English** (`en`)
- **Spanish** (`es`)
- **Portuguese - Brazil** (`pt-br`)

When adding or updating a template, please ensure all language versions are updated consistently.

### Versioning

- Document versions follow the `vX.Y` format (e.g., `v2.3`).
- All `.docx` files must have a corresponding `.md` version alongside them.
- Update references in the markdown documentation accordingly.

### Markdown Style

- Use ATX-style headers (`#`, `##`, `###`).
- Use tables for structured data.
- Include a Table of Contents for documents with 4+ sections.
- Use relative links for cross-references within the repository.

## Code of Conduct

This project follows the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/). By participating, you agree to abide by its terms.

## Questions?

For questions about the framework methodology, contact the framework owner:

- **Paula Silva** — Global Black Belt, Software Engineering | LATAM
