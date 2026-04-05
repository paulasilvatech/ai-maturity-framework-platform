# Feature 005: Business Case Display (FR-12)

> **Priority: P1** | **SDD Reference: FR-12, Section 3.2**

## Problem

Each strategy (S1-S7) recommendation should be classified as Defend/Extend/Upend using Gartner's 3 Business Cases model. Backend has `strategy_business_cases` table and GraphQL mutations. No frontend display exists.

## Backend API (already exists)

```graphql
query StrategyBusinessCases($assessmentId: ID!) {
  strategyBusinessCases(assessmentId: $assessmentId) {
    strategyId caseType estimatedRoi rationale classifiedBy
  }
}

query Strategies($assessmentId: ID!) {
  strategies(assessmentId: $assessmentId) {
    id name activated pillars keyOutcome
  }
}
```

## Component: BusinessCaseCards

Three-column card layout per strategy:

| Card Type | Color | Description |
|-----------|-------|-------------|
| **DEFEND** | Amber/Yellow | ROE ~$500/worker. Productivity gains only. |
| **EXTEND** | Blue | ROI ~134%. Process transformation. |
| **UPEND** | Purple | Return on Future. New business models. |

**Portfolio Alert**: When >50% of strategies are classified as "Defend", show a warning banner:
> ⚠ Gartner research shows organizations with >50% Defend-only investments underperform. Ideal portfolio: 10% Defend, 80% Extend, 10% Upend.

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/components/assessment/BusinessCaseCards.tsx` | CREATE — strategy classification display |
| `app/(app)/assessments/[id]/page.tsx` | MODIFY — add to "Overview" tab after strategy list |
| `src/types/index.ts` | ADD `StrategyBusinessCase` type |

## Acceptance Criteria

- [ ] Cards display for each classified strategy (S1-S7)
- [ ] Color-coded: Defend=amber, Extend=blue, Upend=purple
- [ ] Portfolio distribution pie/donut chart
- [ ] Warning banner when Defend > 50%
- [ ] Facilitator can classify via inline dropdown (calls `classifyBusinessCase` mutation)
- [ ] Shows rationale and estimated ROI
