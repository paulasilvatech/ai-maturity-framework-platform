---
title: "Skill Authoring Best Practices"
description: "Practical guidance for writing effective Agent Skills that Claude can discover and use successfully, covering core principles, structure, workflows, evaluation, content guidelines, common patterns, and advanced techniques."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - skills
  - authoring
  - best-practices
  - agent-development
  - Claude
  - Grupo SURA
---

# Skill Authoring Best Practices

> This document provides practical authoring guidance for writing effective Skills that Claude can discover and use successfully, including core principles for conciseness and freedom levels, structural conventions, workflow design, evaluation-driven development, and advanced patterns for executable code at Grupo SURA.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial release  |

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. Core Principles](#2-core-principles)
  - [2.1 Concise Is Key](#21-concise-is-key)
  - [2.2 Set Appropriate Degrees of Freedom](#22-set-appropriate-degrees-of-freedom)
  - [2.3 Test with All Models You Plan to Use](#23-test-with-all-models-you-plan-to-use)
- [3. Skill Structure](#3-skill-structure)
  - [3.1 YAML Frontmatter Requirements](#31-yaml-frontmatter-requirements)
  - [3.2 Naming Conventions](#32-naming-conventions)
  - [3.3 Writing Effective Descriptions](#33-writing-effective-descriptions)
  - [3.4 Progressive Disclosure Patterns](#34-progressive-disclosure-patterns)
  - [3.5 Avoid Deeply Nested References](#35-avoid-deeply-nested-references)
  - [3.6 Structure Longer Reference Files with Table of Contents](#36-structure-longer-reference-files-with-table-of-contents)
- [4. Workflows and Feedback Loops](#4-workflows-and-feedback-loops)
  - [4.1 Use Workflows for Complex Tasks](#41-use-workflows-for-complex-tasks)
  - [4.2 Implement Feedback Loops](#42-implement-feedback-loops)
- [5. Content Guidelines](#5-content-guidelines)
  - [5.1 Avoid Time-Sensitive Information](#51-avoid-time-sensitive-information)
  - [5.2 Use Consistent Terminology](#52-use-consistent-terminology)
- [6. Common Patterns](#6-common-patterns)
  - [6.1 Template Pattern](#61-template-pattern)
  - [6.2 Examples Pattern](#62-examples-pattern)
  - [6.3 Conditional Workflow Pattern](#63-conditional-workflow-pattern)
- [7. Evaluation and Iteration](#7-evaluation-and-iteration)
  - [7.1 Build Evaluations First](#71-build-evaluations-first)
  - [7.2 Develop Skills Iteratively with Claude](#72-develop-skills-iteratively-with-claude)
  - [7.3 Observe How Claude Navigates Skills](#73-observe-how-claude-navigates-skills)
- [8. Anti-Patterns to Avoid](#8-anti-patterns-to-avoid)
  - [8.1 Avoid Windows-Style Paths](#81-avoid-windows-style-paths)
  - [8.2 Avoid Offering Too Many Options](#82-avoid-offering-too-many-options)
- [9. Advanced: Skills with Executable Code](#9-advanced-skills-with-executable-code)
  - [9.1 Solve, Don't Punt](#91-solve-dont-punt)
  - [9.2 Provide Utility Scripts](#92-provide-utility-scripts)
  - [9.3 Use Visual Analysis](#93-use-visual-analysis)
  - [9.4 Create Verifiable Intermediate Outputs](#94-create-verifiable-intermediate-outputs)
  - [9.5 Package Dependencies](#95-package-dependencies)
  - [9.6 Runtime Environment](#96-runtime-environment)
  - [9.7 MCP Tool References](#97-mcp-tool-references)
  - [9.8 Avoid Assuming Tools Are Installed](#98-avoid-assuming-tools-are-installed)
- [10. Checklist for Effective Skills](#10-checklist-for-effective-skills)
- [11. References](#11-references)

## 1. Introduction

Good Skills are concise, well-structured, and tested with real usage. This guide provides practical authoring decisions to help you write Skills that Claude can discover and use effectively. For conceptual background on how Skills work, see the Skills overview.

## 2. Core Principles

### 2.1 Concise Is Key

The context window is a public good. Your Skill shares the context window with everything else Claude needs to know, including the system prompt, conversation history, other Skills' metadata, and your actual request.

Not every token in your Skill has an immediate cost. At startup, only the metadata (name and description) from all Skills is pre-loaded. Claude reads SKILL.md only when the Skill becomes relevant, and reads additional files only as needed. However, being concise in SKILL.md still matters: once Claude loads it, every token competes with conversation history and other context.

**Default assumption:** Claude is already very smart. Only add context Claude doesn't already have. Challenge each piece of information:
- "Does Claude really need this explanation?"
- "Can I assume Claude knows this?"
- "Does this paragraph justify its token cost?"

**Good example: Concise** (approximately 50 tokens):
````markdown
## Extract PDF text

Use pdfplumber for text extraction:

```python
import pdfplumber

with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```
````

**Bad example: Too verbose** (approximately 150 tokens):
```markdown
## Extract PDF text

PDF (Portable Document Format) files are a common file format that contains
text, images, and other content. To extract text from a PDF, you'll need to
use a library. There are many libraries available for PDF processing, but
pdfplumber is recommended because it's easy to use and handles most cases well.
First, you'll need to install it using pip. Then you can use the code below...
```

### 2.2 Set Appropriate Degrees of Freedom

Match the level of specificity to the task's fragility and variability.

**High freedom** (text-based instructions) -- use when multiple approaches are valid, decisions depend on context, or heuristics guide the approach:
```markdown
## Code review process

1. Analyze the code structure and organization
2. Check for potential bugs or edge cases
3. Suggest improvements for readability and maintainability
4. Verify adherence to project conventions
```

**Medium freedom** (pseudocode or scripts with parameters) -- use when a preferred pattern exists but some variation is acceptable:
````markdown
## Generate report

Use this template and customize as needed:

```python
def generate_report(data, format="markdown", include_charts=True):
    # Process data
    # Generate output in specified format
    # Optionally include visualizations
```
````

**Low freedom** (specific scripts, few or no parameters) -- use when operations are fragile, consistency is critical, or a specific sequence must be followed:
````markdown
## Database migration

Run exactly this script:

```bash
python scripts/migrate.py --verify --backup
```

Do not modify the command or add additional flags.
````

**Analogy:** Think of Claude as a robot exploring a path:
- **Narrow bridge with cliffs:** Provide specific guardrails and exact instructions (low freedom).
- **Open field with no hazards:** Give general direction and trust Claude (high freedom).

### 2.3 Test with All Models You Plan to Use

Skills act as additions to models, so effectiveness depends on the underlying model. Test your Skill with all the models you plan to use it with.

- **Claude Haiku** (fast, economical): Does the Skill provide enough guidance?
- **Claude Sonnet** (balanced): Is the Skill clear and efficient?
- **Claude Opus** (powerful reasoning): Does the Skill avoid over-explaining?

What works perfectly for Opus might need more detail for Haiku.

## 3. Skill Structure

### 3.1 YAML Frontmatter Requirements

The SKILL.md frontmatter requires two fields:

- `name`: Maximum 64 characters, lowercase letters/numbers/hyphens only, no XML tags, no reserved words ("anthropic", "claude")
- `description`: Must be non-empty, maximum 1024 characters, no XML tags, should describe what the Skill does and when to use it

### 3.2 Naming Conventions

Use consistent naming patterns. Consider using **gerund form** (verb + -ing) for Skill names.

**Good naming examples (gerund form):**
- `processing-pdfs`
- `analyzing-spreadsheets`
- `managing-databases`
- `testing-code`
- `writing-documentation`

**Acceptable alternatives:**
- Noun phrases: `pdf-processing`, `spreadsheet-analysis`
- Action-oriented: `process-pdfs`, `analyze-spreadsheets`

**Avoid:** Vague names (`helper`, `utils`), overly generic (`documents`, `data`), reserved words (`anthropic-helper`), and inconsistent patterns within your skill collection.

### 3.3 Writing Effective Descriptions

The `description` field enables Skill discovery and should include both what the Skill does and when to use it.

> **Warning:** Always write in third person. The description is injected into the system prompt. "Processes Excel files and generates reports" is correct. "I can help you process Excel files" should be avoided.

**Good examples:**
```yaml
description: Extract text and tables from PDF files, fill forms, merge documents. Use when working with PDF files or when the user mentions PDFs, forms, or document extraction.
```
```yaml
description: Analyze Excel spreadsheets, create pivot tables, generate charts. Use when analyzing Excel files, spreadsheets, tabular data, or .xlsx files.
```
```yaml
description: Generate descriptive commit messages by analyzing git diffs. Use when the user asks for help writing commit messages or reviewing staged changes.
```

### 3.4 Progressive Disclosure Patterns

SKILL.md serves as an overview that points Claude to detailed materials as needed. Keep SKILL.md body under 500 lines for optimal performance. Split content into separate files when approaching this limit.

**Pattern 1: High-level guide with references**
````markdown
# PDF Processing

## Quick start

Extract text with pdfplumber:
```python
import pdfplumber
with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```

## Advanced features

**Form filling**: See [FORMS.md](FORMS.md) for complete guide
**API reference**: See [REFERENCE.md](REFERENCE.md) for all methods
**Examples**: See [EXAMPLES.md](EXAMPLES.md) for common patterns
````

**Pattern 2: Domain-specific organization**
```text
bigquery-skill/
SKILL.md (overview and navigation)
reference/
    finance.md (revenue, billing metrics)
    sales.md (opportunities, pipeline)
    product.md (API usage, features)
    marketing.md (campaigns, attribution)
```

**Pattern 3: Conditional details** -- show basic content, link to advanced content. Claude reads advanced files only when the user needs those features.

### 3.5 Avoid Deeply Nested References

Claude may partially read files when they're referenced from other referenced files. Keep references one level deep from SKILL.md. All reference files should link directly from SKILL.md.

### 3.6 Structure Longer Reference Files with Table of Contents

For reference files longer than 100 lines, include a table of contents at the top so Claude can see the full scope even when previewing with partial reads.

## 4. Workflows and Feedback Loops

### 4.1 Use Workflows for Complex Tasks

Break complex operations into clear, sequential steps. For particularly complex workflows, provide a checklist that Claude can copy into its response and check off as it progresses.

**Example: Research synthesis workflow**
````markdown
## Research synthesis workflow

Copy this checklist and track your progress:

```
Research Progress:
- [ ] Step 1: Read all source documents
- [ ] Step 2: Identify key themes
- [ ] Step 3: Cross-reference claims
- [ ] Step 4: Create structured summary
- [ ] Step 5: Verify citations
```
````

**Example: PDF form filling workflow** (for Skills with code):
````markdown
## PDF form filling workflow

Copy this checklist and check off items as you complete them:

```
Task Progress:
- [ ] Step 1: Analyze the form (run analyze_form.py)
- [ ] Step 2: Create field mapping (edit fields.json)
- [ ] Step 3: Validate mapping (run validate_fields.py)
- [ ] Step 4: Fill the form (run fill_form.py)
- [ ] Step 5: Verify output (run verify_output.py)
```
````

### 4.2 Implement Feedback Loops

**Common pattern:** Run validator, fix errors, repeat. This pattern greatly improves output quality.

**Example: Style guide compliance**
```markdown
## Content review process

1. Draft your content following the guidelines in STYLE_GUIDE.md
2. Review against the checklist:
   - Check terminology consistency
   - Verify examples follow the standard format
   - Confirm all required sections are present
3. If issues found:
   - Note each issue with specific section reference
   - Revise the content
   - Review the checklist again
4. Only proceed when all requirements are met
5. Finalize and save the document
```

## 5. Content Guidelines

### 5.1 Avoid Time-Sensitive Information

Don't include information that will become outdated. Use an "old patterns" section for historical context:

```markdown
## Current method

Use the v2 API endpoint: `api.example.com/v2/messages`

## Old patterns

<details>
<summary>Legacy v1 API (deprecated 2025-08)</summary>

The v1 API used: `api.example.com/v1/messages`

This endpoint is no longer supported.
</details>
```

### 5.2 Use Consistent Terminology

Choose one term and use it throughout the Skill:

- **Good (consistent):** Always "API endpoint", always "field", always "extract"
- **Bad (inconsistent):** Mix "API endpoint", "URL", "API route", "path"

## 6. Common Patterns

### 6.1 Template Pattern

Provide templates for output format. Match the level of strictness to your needs.

**For strict requirements** (like API responses or data formats): Use "ALWAYS use this exact template structure."

**For flexible guidance** (when adaptation is useful): Use "Here is a sensible default format, but use your best judgment."

### 6.2 Examples Pattern

For Skills where output quality depends on seeing examples, provide input/output pairs:

````markdown
## Commit message format

Generate commit messages following these examples:

**Example 1:**
Input: Added user authentication with JWT tokens
Output:
```
feat(auth): implement JWT-based authentication

Add login endpoint and token validation middleware
```

**Example 2:**
Input: Fixed bug where dates displayed incorrectly in reports
Output:
```
fix(reports): correct date formatting in timezone conversion

Use UTC timestamps consistently across report generation
```
````

### 6.3 Conditional Workflow Pattern

Guide Claude through decision points:

```markdown
## Document modification workflow

1. Determine the modification type:

   **Creating new content?** -> Follow "Creation workflow" below
   **Editing existing content?** -> Follow "Editing workflow" below

2. Creation workflow:
   - Use docx-js library
   - Build document from scratch
   - Export to .docx format

3. Editing workflow:
   - Unpack existing document
   - Modify XML directly
   - Validate after each change
   - Repack when complete
```

## 7. Evaluation and Iteration

### 7.1 Build Evaluations First

Create evaluations BEFORE writing extensive documentation. This ensures your Skill solves real problems rather than documenting imagined ones.

**Evaluation-driven development:**
1. Identify gaps: Run Claude on representative tasks without a Skill. Document specific failures.
2. Create evaluations: Build three scenarios that test these gaps.
3. Establish baseline: Measure Claude's performance without the Skill.
4. Write minimal instructions: Create just enough content to address the gaps.
5. Iterate: Execute evaluations, compare against baseline, and refine.

**Evaluation structure:**
```json
{
  "skills": ["pdf-processing"],
  "query": "Extract all text from this PDF file and save it to output.txt",
  "files": ["test-files/document.pdf"],
  "expected_behavior": [
    "Successfully reads the PDF file using an appropriate library",
    "Extracts text content from all pages without missing any",
    "Saves the extracted text to output.txt in a clear, readable format"
  ]
}
```

### 7.2 Develop Skills Iteratively with Claude

Work with one instance of Claude ("Claude A") to create a Skill that is used by other instances ("Claude B"). The process:

1. Complete a task without a Skill, noting what information you repeatedly provide.
2. Identify the reusable pattern.
3. Ask Claude A to create a Skill capturing the pattern.
4. Review for conciseness.
5. Improve information architecture.
6. Test on similar tasks with Claude B.
7. Iterate based on observation.

### 7.3 Observe How Claude Navigates Skills

Watch for:
- **Unexpected exploration paths:** Claude reads files in an order you didn't anticipate.
- **Missed connections:** Claude fails to follow references to important files.
- **Overreliance on certain sections:** Consider moving frequently-read content to SKILL.md.
- **Ignored content:** Bundled files that Claude never accesses may be unnecessary.

## 8. Anti-Patterns to Avoid

### 8.1 Avoid Windows-Style Paths

Always use forward slashes in file paths, even on Windows:
- Good: `scripts/helper.py`, `reference/guide.md`
- Avoid: `scripts\helper.py`, `reference\guide.md`

### 8.2 Avoid Offering Too Many Options

Don't present multiple approaches unless necessary. Provide a default with an escape hatch:

````markdown
Use pdfplumber for text extraction:
```python
import pdfplumber
```

For scanned PDFs requiring OCR, use pdf2image with pytesseract instead.
````

## 9. Advanced: Skills with Executable Code

### 9.1 Solve, Don't Punt

When writing scripts for Skills, handle error conditions rather than punting to Claude.

**Good example:**
```python
def process_file(path):
    """Process a file, creating it if it doesn't exist."""
    try:
        with open(path) as f:
            return f.read()
    except FileNotFoundError:
        print(f"File {path} not found, creating default")
        with open(path, "w") as f:
            f.write("")
        return ""
    except PermissionError:
        print(f"Cannot access {path}, using default")
        return ""
```

Configuration parameters should be justified and documented:
```python
# HTTP requests typically complete within 30 seconds
REQUEST_TIMEOUT = 30

# Three retries balances reliability vs speed
MAX_RETRIES = 3
```

### 9.2 Provide Utility Scripts

Pre-made scripts offer advantages over generated code: more reliable, save tokens, save time, and ensure consistency across uses.

### 9.3 Use Visual Analysis

When inputs can be rendered as images, have Claude analyze them. Claude's vision capabilities help understand layouts and structures.

### 9.4 Create Verifiable Intermediate Outputs

Use the "plan-validate-execute" pattern: analyze, create plan file, validate plan, execute, verify. This catches errors early through machine-verifiable validation.

### 9.5 Package Dependencies

- **claude.ai:** Can install packages from npm and PyPI and pull from GitHub repositories
- **Claude API:** Has no network access and no runtime package installation

List required packages in your SKILL.md and verify they're available in the code execution tool documentation.

### 9.6 Runtime Environment

Skills run in a code execution environment with filesystem access, bash commands, and code execution capabilities. Key considerations:

- File paths matter: use forward slashes
- Name files descriptively
- Organize for discovery
- Bundle comprehensive resources (no context penalty until accessed)
- Prefer scripts for deterministic operations
- Make execution intent clear: "Run" vs "See"

### 9.7 MCP Tool References

Always use fully qualified tool names: `ServerName:tool_name`

```markdown
Use the BigQuery:bigquery_schema tool to retrieve table schemas.
Use the GitHub:create_issue tool to create issues.
```

### 9.8 Avoid Assuming Tools Are Installed

Don't assume packages are available. Be explicit about dependencies:
````markdown
Install required package: `pip install pypdf`

Then use it:
```python
from pypdf import PdfReader
reader = PdfReader("file.pdf")
```
````

## 10. Checklist for Effective Skills

**Core quality:**
- [ ] Description is specific and includes key terms
- [ ] Description includes both what the Skill does and when to use it
- [ ] SKILL.md body is under 500 lines
- [ ] Additional details are in separate files (if needed)
- [ ] No time-sensitive information (or in "old patterns" section)
- [ ] Consistent terminology throughout
- [ ] Examples are concrete, not abstract
- [ ] File references are one level deep
- [ ] Progressive disclosure used appropriately
- [ ] Workflows have clear steps

**Code and scripts:**
- [ ] Scripts solve problems rather than punt to Claude
- [ ] Error handling is explicit and helpful
- [ ] No "voodoo constants" (all values justified)
- [ ] Required packages listed in instructions and verified as available
- [ ] Scripts have clear documentation
- [ ] No Windows-style paths (all forward slashes)
- [ ] Validation/verification steps for critical operations
- [ ] Feedback loops included for quality-critical tasks

**Testing:**
- [ ] At least three evaluations created
- [ ] Tested with Haiku, Sonnet, and Opus
- [ ] Tested with real usage scenarios
- [ ] Team feedback incorporated (if applicable)

## 11. References

- Anthropic Documentation: Skill Authoring Best Practices - https://docs.anthropic.com/en/docs/agents-and-tools/agent-skills/best-practices
- Anthropic Documentation: Agent Skills Overview - https://docs.anthropic.com/en/docs/agents-and-tools/agent-skills/overview
- Anthropic Documentation: Skills Quickstart - https://docs.anthropic.com/en/docs/agents-and-tools/agent-skills/quickstart
- Anthropic Documentation: Using Skills with the API - https://docs.anthropic.com/en/docs/build-with-claude/skills-guide
