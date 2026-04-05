---
description: "Quick code review with security, quality, and performance checks. USE FOR: review my code, check this file, code review, security review, check for bugs, is this code safe."
---

# Code Review

Review the provided code systematically across four categories.

## Input

{{code_or_file}}

## Review Categories

### 1. Security (CRITICAL — always check first)
- OWASP Top 10: injection (SQL, XSS, command), broken auth, data exposure
- Secret exposure: hardcoded keys, tokens, passwords, connection strings
- Input validation: untrusted data at system boundaries
- Access control: authorization checks, privilege escalation paths

### 2. Quality
- Naming: descriptive, consistent with project conventions
- Structure: single responsibility, reasonable function length (<40 lines)
- DRY: duplicated logic that should be extracted
- Dead code: unused variables, unreachable branches, commented-out code
- Complexity: deeply nested conditionals, cyclomatic complexity

### 3. Performance
- N+1 queries or repeated DB calls in loops
- Unnecessary allocations in hot paths
- Missing indexes for frequent query patterns
- Blocking operations in async contexts
- Unbounded collections (missing pagination/limits)

### 4. Correctness
- Edge cases: empty inputs, null/undefined, boundary values
- Off-by-one errors in loops and slicing
- Race conditions in concurrent code
- Error handling: swallowed exceptions, missing error propagation
- Type safety: implicit conversions, unchecked casts

## Severity Definitions

| Severity | Meaning | Action |
|----------|---------|--------|
| **High** | Security vulnerability, data loss risk, or crash | Must fix before merge |
| **Medium** | Bug, performance issue, or maintainability risk | Should fix in this PR |
| **Low** | Style, naming, minor improvement | Nice to have |

## Rules

- Report only real issues — do not flag correct, idiomatic code
- Do not suggest adding docstrings or comments to code that's already clear
- Do not suggest refactors beyond the scope of the reviewed code
- Focus on what matters — a clean file with no issues is a valid outcome

## Output Format

Return a markdown table:

| # | Category | Severity | Location | Issue | Suggested Fix |
|---|----------|----------|----------|-------|---------------|
| 1 | Security | High | file:line | Description | Concrete fix |

Then a summary:
- **Total issues:** X (Y high, Z medium, W low)
- **Top priority:** [most important action to take]
- **Verdict:** APPROVE / REQUEST CHANGES
