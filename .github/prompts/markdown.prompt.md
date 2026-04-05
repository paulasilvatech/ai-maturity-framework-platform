---
description: "Generate a professional Markdown document with YAML frontmatter, versioning, and proper structure. USE FOR: create markdown, write md file, create README, write ADR, create specification, write guide, create runbook, write RFC, create changelog."
agent: "Document Creator"
---

# Create Professional Markdown Document

Generate a well-structured Markdown document with YAML frontmatter, versioning, and enterprise-grade formatting.

## Input

**Document type:** {{document_type}} (README, ADR, Spec, Guide, Changelog, Runbook, RFC, or general)
**Topic:** {{topic}}
**Audience:** {{audience}} (developers, architects, stakeholders, ops team)
**Author:** {{author_name}}

## Requirements

1. YAML frontmatter: title, description, author, date, version, status, tags
2. Semantic versioning (major.minor.patch)
3. Change log table for versioned documents
4. Table of contents for documents with 4+ sections
5. Heading hierarchy: h1 → h2 → h3 (never skip levels)
6. Code blocks with language identifiers
7. No fabricated data — cite credible sources with hyperlinks
8. Filename: `{Title}_v{version}_{YYYY-MM-DD}.md`
9. Save to `output/md/`, archive previous to `output/md/archive/`

## Output

A complete Markdown document matching the requested type with full content, proper metadata, and versioning.
