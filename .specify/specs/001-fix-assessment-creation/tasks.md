# Tasks: Feature 001 — Fix Assessment Creation Flow

## Phase 1: Implementation

- [x] 1.1 Replace pillar modal with assessment creation modal in `assessments/page.tsx`
  - Customer dropdown from already-loaded `customers` state
  - Optional notes field
  - Submit button calls `assessments.create({ customerId })`
  - Error handling with alert banner
- [x] 1.2 On success, navigate to `/assessments/{newId}` with `router.push()`
- [x] 1.3 Remove hardcoded `a1` link from pillar cards

## Phase 2: Quality

- [x] 2.1 TypeScript compiles
- [x] 2.2 Loading state on submit button (prevent double-click) — Loader2 spinner + disabled
- [x] 2.3 Error state shows message from API — AlertCircle + red banner

## Checkpoint

- [x] New Assessment creates a real UUID assessment via API
- [x] Navigates to the detail page with the real ID
- [x] Assessment appears in list on page reload
