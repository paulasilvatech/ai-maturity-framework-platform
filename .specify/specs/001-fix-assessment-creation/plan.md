# Plan: Feature 001 — Fix Assessment Creation Flow

## Tech Stack

- Next.js 15 App Router, React 19, Tailwind CSS 4
- GraphQL via `src/lib/api.ts` → `assessments.create({ customerId })`
- Backend mutation: `CreateAssessment(input: CreateAssessmentInput!)` accepts `{ customerId, version? }`

## Current State

- `assessments/page.tsx` line 127: has `href="/assessments/a1/pillar/${pillar.id}"` — hardcoded `a1` ID
- Modal currently shows pillar selection instead of assessment creation form
- `api.ts` line 251: `assessments.create()` already works — just needs to be called from the UI

## Implementation Approach

Replace the pillar selection modal with an assessment creation modal that:
1. Shows a customer dropdown (populated from `customers.list()`)  
2. On submit → calls `assessments.create({ customerId })` 
3. On success → navigates to `/assessments/{newId}`

Keep it minimal — the pillar selection happens on the assessment detail page which already has proper tabs and pillar cards.

## File Changes

### Modified Files

| File | Change |
|------|--------|
| `app/(app)/assessments/page.tsx` | Replace pillar modal → assessment creation modal with customer selector |

No new files needed. No type changes needed — `assessments.create()` already exists.
