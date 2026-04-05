# Feature 006: Multi-Area Labels in UI

> **Priority: P2** | **SDD Reference: A2, FR-02, Section 2.1**

## Problem

The assessments list and detail pages don't visually distinguish between organization-wide and per-team assessments. The `scope` and `scopeName` fields exist in the backend but aren't displayed.

## Changes Required

### Assessments List Page (`assessments/page.tsx`)

- Show scope badge next to each assessment: `🏢 Organization` vs `👥 Platform Team` vs `🏗 Department: Engineering`
- Group assessments by engagement when viewing an engagement's assessments
- Show `totalDevelopers` count as subtitle text

### Assessment Detail Page (`assessments/[id]/page.tsx`)

- Show scope info in header: "Scope: Team — Platform Team (50 developers)"
- When part of a multi-area engagement, show banner: "This is 1 of 3 area assessments. View consolidated →"

## Files to Modify

| File | Change |
|------|--------|
| `app/(app)/assessments/page.tsx` | Add scope badge, developer count |
| `app/(app)/assessments/[id]/page.tsx` | Add scope info in header, multi-area banner |

## Acceptance Criteria

- [ ] Scope badge visible in assessment list (Org/Team/Department + name)
- [ ] Developer count shown
- [ ] Multi-area banner links to consolidated view
- [ ] No backend changes needed
