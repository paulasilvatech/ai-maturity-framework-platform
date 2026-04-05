# Feature 001: Fix Assessment Creation Flow

> **Priority: P0** | **SDD Reference: FR-01, Section 9.5, Section 9.9**

## Problem

The "New Assessment" button in `assessments/page.tsx` opens a pillar selection modal but does NOT create an assessment via the API. The assessment detail page at `assessments/[id]/page.tsx` receives an `id` from URL params, but there's no flow to create a new assessment and navigate to it with the real ID.

## Current Behavior

1. User clicks "New Assessment" on assessments page
2. A pillar modal opens showing 3 pillars
3. Clicking a pillar navigates to `/assessments/[id]/pillar/[pillarId]` — but there's no real assessment created

## Required Behavior

1. User clicks "New Assessment"
2. Modal shows: customer selector (from `customers.list()`), scope (organization/team/department), scope name, total developers count
3. On submit → call `assessments.create()` mutation via `src/lib/api.ts`
4. On success → navigate to `/assessments/{newId}` (the real UUID returned by API)
5. Assessment starts in `draft` status

## Backend API (already exists)

```graphql
mutation CreateAssessment($input: CreateAssessmentInput!) {
  createAssessment(input: $input) {
    id customerId status createdAt
  }
}
```

## Files to Modify

| File | Change |
|------|--------|
| `app/(app)/assessments/page.tsx` | Replace pillar modal with assessment creation modal (customer, scope, devs) |
| `src/lib/api.ts` | Verify `assessments.create()` sends correct input shape |
| `src/types/index.ts` | Add `CreateAssessmentInput` type if missing |

## Acceptance Criteria

- [ ] "New Assessment" creates a real assessment via GraphQL API
- [ ] Navigates to `/assessments/{uuid}` with the real ID
- [ ] Customer dropdown populated from API
- [ ] Scope selector shows organization/team/department
- [ ] Created assessment appears in assessment list with `draft` status
- [ ] Error handling if API call fails
