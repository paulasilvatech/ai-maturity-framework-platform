# Feature 007: ODM & Readiness Dual-Axis Charts

> **Priority: P2** | **SDD Reference: FR-11, FR-13, Section 3.2**

## Problem

Two research-enriched features need frontend visualization:

### 7A: Outcome-Driven Metrics (FR-11)

For each capability, show the mapping from operational metrics ("below the line") to business outcomes ("above the line"). Backend has `odm_mappings` table.

```graphql
query OdmMappings($assessmentId: ID!) {
  odmMappings(assessmentId: $assessmentId) {
    capabilityId metricType metricName businessOutcome unit
  }
}
```

### 7B: AI Readiness × Human Readiness (FR-13)

Show the customer's position on the 2×2 quadrant. Backend calculates `aiReadinessScore`, `humanReadinessScore`, `readinessQuadrant`.

```
          High AI Readiness
               |
  Tech-First   |   Ideal
  (29%)        |   (11%)
  ─────────────┼───────────── High Human Readiness
  Starting     |   People-First
  (36%)        |   (24%)
               |
```

## Components to Create

| Component | Purpose |
|-----------|---------|
| `OdmMetricsPanel.tsx` | Two-column table: operational metric → business outcome, per capability |
| `ReadinessQuadrant.tsx` | 2×2 scatter chart with customer position dot, quadrant labels |

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/components/assessment/OdmMetricsPanel.tsx` | CREATE |
| `src/components/assessment/ReadinessQuadrant.tsx` | CREATE — use Recharts ScatterChart |
| `app/(app)/assessments/[id]/page.tsx` | MODIFY — add to "Overview" or new "Insights" tab |

## Acceptance Criteria

- [ ] ODM panel shows metric mappings per capability
- [ ] Readiness quadrant renders with customer position
- [ ] Quadrant labels with Gartner percentages (11%, 29%, 24%, 36%)
- [ ] Strategy recommendation per quadrant displayed
- [ ] Loading/empty states when no data
