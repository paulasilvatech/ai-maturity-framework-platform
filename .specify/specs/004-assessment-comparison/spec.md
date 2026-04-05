# Feature 004: Assessment Comparison Frontend (FR-05)

> **Priority: P1** | **SDD Reference: FR-05, Section 3.1**

## Problem

When an Engagement has assessments from different periods (baseline vs re-assessment), the user should see a comparison view with deltas per capability. Backend supports this but no frontend exists.

## Backend API (already exists)

```graphql
query AssessmentComparison($baselineId: ID!, $currentId: ID!) {
  assessmentComparison(baselineId: $baselineId, currentId: $currentId) {
    capabilities {
      id name
      baselineScore currentScore
      delta
      improved
    }
    overallDelta
    improvementRate
    timeElapsedMonths
  }
}
```

## Component: AssessmentComparison

Visual comparison showing before/after:

- **Delta indicators**: ↑ +0.8 (green), ↓ -0.3 (red), → 0 (gray)
- **Radar chart**: overlay baseline (dashed) vs current (solid) — use Recharts `RadarChart`
- **Regression alerts**: capabilities that went down shown with red warning
- **Improvement rate**: `(new - old) / months` displayed as summary metric

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/components/assessment/AssessmentComparison.tsx` | CREATE — comparison view |
| `app/(app)/assessments/[id]/page.tsx` | MODIFY — add "Compare" option when baseline exists |
| `src/types/index.ts` | ADD `ComparisonResult` type |

## Acceptance Criteria

- [ ] Delta per capability with color-coded arrows
- [ ] Radar chart overlay (baseline dashed, current solid)
- [ ] Regression flags (red warning) for negative deltas
- [ ] Overall improvement summary card
- [ ] Only shown when assessment has a `baselineAssessmentId`
