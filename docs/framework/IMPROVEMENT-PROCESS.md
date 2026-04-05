# Framework Improvement Process

> Lifecycle for proposing, reviewing, and merging improvements to the AI Maturity Framework

---

## Overview

This document describes the 8-stage process for evolving the AI Maturity Framework. It governs how competitive intelligence updates, capability additions, product GA announcements, and customer engagement learnings are converted into framework improvements across the 7 strategies, 28 capabilities, and all document artifacts.

The process is designed to ensure:
- **Accuracy:** Competitive claims are verified against authoritative sources
- **Consistency:** Changes propagate to all affected artifacts (scoring JSON, templates, session guides)
- **Multi-language parity:** EN-primary changes trigger ES and PT-BR translation tasks
- **Traceability:** Every improvement is linked to a GitHub Issue and closed with a summary

---

## Table of Contents

1. [Stage 1–2: Source Identification & Intake](#stage-12-source-identification--intake)
2. [Stage 3: Triage & Prioritization](#stage-3-triage--prioritization)
3. [Stage 4: Research & Drafting](#stage-4-research--drafting)
4. [Stage 5: Review Gates](#stage-5-review-gates)
5. [Stage 6: Multi-language Sync](#stage-6-multi-language-sync)
6. [Stage 7: Merge & Documentation](#stage-7-merge--documentation)
7. [Stage 8: Retrospective Signal](#stage-8-retrospective-signal)
8. [BPMN-like Process Diagram](#bpmn-like-process-diagram)
9. [Issue Template Quick Reference](#issue-template-quick-reference)
10. [Label Reference](#label-reference)

---

## Stage 1–2: Source Identification & Intake

### Improvement Sources

Framework improvements can originate from any of the following:

| Source Type | Examples | Typical Artifacts Affected |
|-------------|----------|---------------------------|
| **Competitive Intelligence** | Quarterly competitive analyses (e.g., competitive-2026-02-20.md) | 7-strategies-framework.md strategy sections, scoring thresholds |
| **Customer Engagement Learnings** | Post-assessment practitioner feedback, client conversations | Session guide, scoring criteria, capability descriptions |
| **Product Updates** | New Azure/GitHub feature reaching GA; pricing changes | Strategy value chains, T-shirt sizing, pricing tables |
| **Internal Research** | GBB team insights, Azure Engineering blogs, GitHub field reports | Framework capabilities, maturity thresholds, level descriptors |
| **Gap Issues** | Existing GitHub Issues flagging missing coverage | scoring-criteria.json, capabilities reference, appendix |

### Intake Requirements

When opening a GitHub Issue:

1. Use a **descriptive title** with a tag prefix: `[S1]`, `[S2]`, ..., `[S7]`, or `[Framework]` for cross-cutting changes
2. Apply the appropriate **labels** (see [Label Reference](#label-reference))
3. Include in the issue body:
   - **Summary:** What needs to change and why
   - **Proposed Improvements:** Specific additions or edits (tables, sections, narratives)
   - **References:** Source documents, internal links, competitive data
   - **Acceptance Criteria:** Checklist of what "done" means

---

## Stage 3: Triage & Prioritization

Framework maintainers review new issues in a weekly sync.

### Priority Scoring

```
Priority = Impact × Urgency × Competitive Risk

Impact:       High=3, Medium=2, Low=1
Urgency:      High=3, Medium=2, Low=1
Comp. Risk:   High=3 (competitor gaining ground), Medium=2, Low=1
```

| Priority Score | Action |
|---------------|--------|
| ≥ 15 | Immediate — assign this sprint |
| 8–14 | Normal — assign next sprint |
| < 8 | Defer — add to parking lot |

### Assignment

- Assign to a **contributor** who owns the relevant Pillar or Strategy
- Link to any related issues (dependencies, duplicates)
- Estimate complexity: `S` (< 2h), `M` (2–8h), `L` (1–2 days), `XL` (> 2 days)

---

## Stage 4: Research & Drafting

The assigned contributor:

1. **Validates competitive claims** against cited authoritative sources (Microsoft Learn, internal SharePoint, Synergy Research Group, etc.)
2. **Creates a feature branch** from `main`: `improve/s{N}-{short-description}` or `improve/framework-{short-description}`
3. **Drafts markdown edits** in all affected files
4. **Updates `docs/framework/scoring-criteria.json`** if any capability thresholds change
5. **Updates score-criteria and session guide** (`templates/score-criteria/`, `templates/session-guide/`) if capability definitions change
6. **Validates Mermaid diagrams** render correctly locally (use VS Code Mermaid Preview or GitHub preview)

### Affected Files Checklist

| Change Type | Files to Update |
|-------------|----------------|
| Strategy improvement | `docs/framework/7-strategies-framework.md` |
| Capability threshold change | `docs/framework/scoring-criteria.json`, `templates/score-criteria/AI_Maturity_Scoring_Criteria_P{N}_v*.md` |
| Session question change | `templates/session-guide/AI_Maturity_Session_Guide_with_Criteria_v*.md` |
| New service/product | `docs/framework/7-strategies-framework.md` (section 11.4 Rings), version history |
| Template change | `templates/` (flag for multi-language sync) |

---

## Stage 5: Review Gates

Open a Pull Request targeting `main` with:
- Reference to the originating issue (`Closes #N`)
- Summary of changes in the PR description

### Review Requirements

| Gate | Requirement |
|------|------------|
| **Peer Review** | At least 1 approval from another GBB or maintainer |
| **Fact-check** | All competitive claims link to verifiable sources |
| **Mermaid Validation** | All diagrams render in GitHub Markdown preview |
| **Language Consistency** | English prose follows the [Content Standards](../../../CONTRIBUTING.md) |
| **JSON Validity** | `scoring-criteria.json` is valid JSON (use `jq .` or VS Code JSON validation) |

### Review Feedback Loop

If the reviewer requests changes:
- Return to Stage 4 for edits
- Re-request review after addressing comments
- Do not merge without all gates passing

---

## Stage 6: Multi-language Sync

If the PR affects any file in `templates/`:

1. Check whether the affected template has ES and PT-BR versions
2. Open **linked child issues** for translation: `[ES] {original title}` and `[PT-BR] {original title}`
3. Tag child issues as blocking or non-blocking on the original issue
4. PRs for translated versions can follow a lighter review process (content accuracy review only)

---

## Stage 7: Merge & Documentation

After all review gates pass:

1. **Merge** via squash or merge commit to `main`
2. **Update version history** in `docs/framework/7-strategies-framework.md` section 11.3:
   ```
   | vX.Y | YYYY-MM-DD | contributor@microsoft.com | Brief description of changes |
   ```
3. **Close the originating issue** with a comment summarizing:
   - What was changed
   - Files affected
   - Version bumped to
4. **Delete the feature branch** after merge

---

## Stage 8: Retrospective Signal

1. **Tag** closed improvements with a `reviewed-YYYY-QN` label for quarterly retrospective
2. **Record engagement signal:** Was this change used in a customer assessment? Did it change a scoring outcome?
3. **Feedback loop:** Customer engagement learnings feed back as new Stage 1 sources, creating a continuous improvement cycle

---

## BPMN-like Process Diagram

```mermaid
flowchart TD
    %% Sources
    subgraph SOURCES["📥 Improvement Sources"]
        CI["Competitive Intel<br/>(e.g., competitive analysis)"]
        EL["Customer Engagement<br/>Learnings"]
        PU["Product Updates<br/>(GA announcements)"]
        GI["Gap Issues<br/>(existing GitHub Issues)"]
    end

    %% Intake
    subgraph INTAKE["📋 Stage 1–2: Intake"]
        OI["Open GitHub Issue<br/>with structured template"]
        LA["Apply Labels:<br/>strategy / competitive-intel /<br/>azure-service-rings / foundry-ecosystem"]
    end

    %% Triage
    subgraph TRIAGE["🔍 Stage 3: Triage & Prioritize"]
        TR["Weekly Maintainer Triage"]
        PRI{"Priority Score<br/>Impact × Urgency<br/>× Competitive Risk"}
        AS["Assign to Contributor<br/>+ Estimate Complexity"]
        DP["Defer / Parking Lot"]
    end

    %% Drafting
    subgraph DRAFT["✍️ Stage 4: Research & Draft"]
        VL["Validate Competitive<br/>Claims (sources)"]
        BR["Create Feature Branch<br/>improve/s{N}-short-desc"]
        DR["Draft Markdown<br/>Edits"]
        SC["Update scoring-criteria.json<br/>(if threshold changes)"]
        TM["Update Templates<br/>(score-criteria / session-guide)"]
        MV["Validate Mermaid<br/>Diagrams Render"]
    end

    %% Review
    subgraph REVIEW["✅ Stage 5: Review Gates"]
        PR["Open Pull Request<br/>(Closes #N)"]
        PC["Peer Review<br/>(1+ GBB/maintainer approval)"]
        FC{"Competitive Claims<br/>Fact-checked?"}
        MD{"Mermaid<br/>Renders OK?"}
        JV{"JSON<br/>Valid?"}
        LC["Language Consistency<br/>Check (EN primary)"]
        RF["Request Changes"]
    end

    %% Multi-lang
    subgraph LANG["🌐 Stage 6: Multi-language Sync"]
        LF{"Templates<br/>Affected?"}
        TI["Open ES + PT-BR<br/>Child Issues"]
        SK["Skip (EN-only change)"]
    end

    %% Merge
    subgraph MERGE["🚀 Stage 7: Merge & Document"]
        MG["Squash Merge to main"]
        VH["Update Version History<br/>(section 11.3)"]
        CI2["Close Issue<br/>with Summary Comment"]
        DB["Delete Feature Branch"]
    end

    %% Retro
    subgraph RETRO["🔄 Stage 8: Retrospective"]
        QR["Tag: reviewed-YYYY-QN"]
        EF["Record Engagement Signal<br/>(used in customer assessment?)"]
        NL["New Learnings →<br/>Next Improvement Cycle"]
    end

    %% Flow connections
    CI & EL & PU & GI --> OI
    OI --> LA
    LA --> TR
    TR --> PRI
    PRI -->|"Score ≥ 8"| AS
    PRI -->|"Score < 8"| DP

    AS --> VL
    VL --> BR
    BR --> DR
    DR --> SC
    DR --> TM
    DR --> MV
    SC --> PR
    TM --> PR
    MV --> PR
    DR --> PR

    PR --> PC
    PC --> FC
    FC -->|"No"| RF
    RF -.->|"Fix & re-request"| DR
    FC -->|"Yes"| MD
    MD -->|"No"| RF
    MD -->|"Yes"| JV
    JV -->|"No"| RF
    JV -->|"Yes"| LC
    LC --> LF

    LF -->|"Yes"| TI
    LF -->|"No"| SK
    TI --> MG
    SK --> MG

    MG --> VH
    VH --> CI2
    CI2 --> DB
    DB --> QR
    QR --> EF
    EF -.->|"Triggers new<br/>improvement cycle"| NL
    NL -.-> OI

    %% Styles
    style SOURCES fill:#f5f5f5,stroke:#999,stroke-dasharray:5 5,color:#000
    style INTAKE fill:#cce5ff,stroke:#0078D4,color:#000
    style TRIAGE fill:#fff3cd,stroke:#FFB900,color:#000
    style DRAFT fill:#d4edda,stroke:#107C10,color:#000
    style REVIEW fill:#e8d5f5,stroke:#8661C5,color:#000
    style LANG fill:#ffe5cc,stroke:#FF8C00,color:#000
    style MERGE fill:#d4edda,stroke:#107C10,color:#000
    style RETRO fill:#f8d7da,stroke:#D13438,color:#000
    style RF fill:#f8d7da,stroke:#D13438,color:#000
    style DP fill:#e0e0e0,stroke:#999,color:#000
```

---

## Issue Template Quick Reference

When opening a framework improvement issue, use this structure:

```markdown
## Summary
[1-2 sentence description of what needs to change and why]

## Proposed Improvements

### 1. [Improvement Name]
[Description, tables, code snippets]

### 2. [Improvement Name]
[Description, tables, code snippets]

## References
- [Source document name and section]
- [URL or internal link]

## Acceptance Criteria
- [ ] [Specific, testable criterion 1]
- [ ] [Specific, testable criterion 2]
```

---

## Label Reference

| Label | Use When |
|-------|---------|
| `framework` | Cross-cutting framework changes (appendix, glossary, process) |
| `strategy` | Changes to a specific strategy section (S1–S7) |
| `competitive-intel` | Changes driven by competitive analysis data |
| `azure-service-rings` | Changes adding Ring 0–3 classification or guidance |
| `foundry-ecosystem` | Changes related to Microsoft Foundry/Agent Service plays |
| `enhancement` | New content additions |
| `documentation` | Documentation-only changes (no scoring impact) |
| `bug` | Incorrect data, broken diagrams, factual errors |

---

## Related Files

- [7-strategies-framework.md](./7-strategies-framework.md) — Main framework document
- [scoring-criteria.json](./scoring-criteria.json) — Machine-readable scoring
- [CONTRIBUTING.md](../../CONTRIBUTING.md) — Contribution conventions
- [planning/se-characterization-gaps-remediation-plan.md](../../planning/se-characterization-gaps-remediation-plan.md) — Active workstreams
