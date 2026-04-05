# Feature 002: E2E Flow Test

> **Priority: P0** | **SDD Reference: NFR-09, Section 9.10**

## Problem

No end-to-end test exists that validates the complete assessment flow in a real browser. The SDD requires Playwright E2E tests (NFR-09).

## Flow to Test

```
Login (dev mode, role=facilitator)
  → Navigate to Assessments
  → Click "New Assessment" 
  → Select customer, scope, devs
  → Submit → redirected to /assessments/{id}
  → Click "Assessment" tab
  → Select Pillar 1
  → Fill 3+ questions with maturity levels
  → Submit responses
  → Click "Scores" tab → verify scores calculated
  → Click "Reports" tab
  → Click "Generate PDF" → verify download starts
  → Navigate back to Dashboard → verify assessment appears in list
```

## Tech Stack

- **Playwright** (already in package.json or add as devDependency)
- **Test against local Docker Compose** (backend + postgres + azurite running)

## Files to Create

| File | Purpose |
|------|---------|
| `app/src/frontend/e2e/assessment-flow.spec.ts` | Main E2E test |
| `app/src/frontend/playwright.config.ts` | Playwright configuration |

## Acceptance Criteria

- [ ] Test completes the full flow: login → create → fill → score → download
- [ ] Test runs against local Docker Compose environment
- [ ] Test passes in CI (GitHub Actions)
- [ ] Test uses dev-mode auth (no real Entra ID needed)
- [ ] Report download verification (file blob received, not 404)

## Dependencies

- **Requires Feature 001** (fix assessment creation) to be complete first
