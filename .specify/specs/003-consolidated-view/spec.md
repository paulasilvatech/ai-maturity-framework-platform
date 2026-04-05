# Feature 003: Consolidated View Frontend (FR-02)

> **Priority: P1** | **SDD Reference: FR-02, Section 9.4 Function 3, Section 9.5, Section 9.10 Flow 4**

## Problem

When an Engagement has multiple assessments (multi-area), the backend can calculate consolidated scores via `consolidatedScores(engagementId)` GraphQL query. There is no frontend component to display this.

## Backend API (already exists)

```graphql
query ConsolidatedScores($engagementId: ID!) {
  consolidatedScores(engagementId: $engagementId) {
    pillarScores { pillar name score level capabilities { id name score level } }
    overallScore
    overallLevel
  }
}

query AssessmentAreas($engagementId: ID!) {
  assessmentAreas(engagementId: $engagementId) {
    id scopeName totalDevelopers overallScore overallLevel
  }
}
```

## Component: ConsolidatedHeatmap

Cross-area heatmap showing scores per capability per area/team:

```
                    | Platform Team | Mobile Team | Data Team |
-----------------------------------------------------------------
P1-C1 Code Quality  |    L3 (3.2)   |   L2 (1.8)  |  L2 (2.1) | ⚠ gap=1.4
P1-C2 AI Coding     |    L2 (2.5)   |   L1 (0.9)  |  L3 (2.8) | ⚠ gap=1.9
...
```

- Rows = capabilities (28)
- Columns = assessment areas (teams)
- Cells = score with color (L0=gray, L1=blue, L2=indigo, L3=purple, L4=green)
- Dispersion alert: ⚠ when max-min > 1.5 levels between areas
- Weighted average row at bottom (by `total_developers`)

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/components/assessment/ConsolidatedHeatmap.tsx` | CREATE — heatmap component |
| `app/(app)/assessments/[id]/page.tsx` | MODIFY — add "Consolidated" tab when engagement has 2+ assessments |
| `src/lib/api.ts` | VERIFY — `engagements.consolidatedScores()` already exists |

## Acceptance Criteria

- [ ] Heatmap renders with real data from `consolidatedScores` query
- [ ] Color-coded cells (L0-L4 palette from `MATURITY_COLORS`)
- [ ] Dispersion gaps > 1.5 highlighted with warning icon
- [ ] Weighted average row shown at bottom
- [ ] Scrollable horizontally for many areas
- [ ] Loading and error states
