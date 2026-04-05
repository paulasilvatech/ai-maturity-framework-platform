# Plan Template

## Feature: {{FEATURE_NAME}}

## Tech Stack Decisions

- **Framework**: Next.js 15 App Router, React 19
- **Styling**: Tailwind CSS 4 (utility classes only)
- **Charts**: Recharts (already installed)
- **API**: GraphQL via `src/lib/api.ts`
- **Types**: `src/types/index.ts`

## Implementation Approach

{{Describe the approach — which existing components to reuse, patterns to follow}}

## File Changes

### New Files

| File | Lines Est. | Purpose |
|------|-----------|---------|
| {{path}} | ~{{N}} | {{purpose}} |

### Modified Files

| File | Change |
|------|--------|
| {{path}} | {{description}} |

## Data Flow

```
User Action → Component → api.ts function → GraphQL → Backend → Response → State Update → Re-render
```

## Risk Assessment

| Risk | Mitigation |
|------|-----------|
| {{risk}} | {{mitigation}} |

## Checklist Before Implementation

- [ ] Backend API verified (query/mutation exists and returns expected shape)
- [ ] Types defined in `src/types/index.ts`
- [ ] API function exists in `src/lib/api.ts`
- [ ] Existing component patterns reviewed for consistency
