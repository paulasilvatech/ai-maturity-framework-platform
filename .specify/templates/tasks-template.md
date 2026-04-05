# Tasks Template

## Feature: {{FEATURE_NAME}}

## Phase 1: Types & API (foundation)

- [ ] 1.1 Add types to `src/types/index.ts`
- [ ] 1.2 Add/verify API functions in `src/lib/api.ts`
- [ ] 1.3 Test API calls manually via GraphQL playground

## Phase 2: Component (implementation)

- [ ] 2.1 Create component file
- [ ] 2.2 Implement layout with Tailwind
- [ ] 2.3 Wire data fetching (useEffect + useState)
- [ ] 2.4 Add loading state
- [ ] 2.5 Add error state with retry
- [ ] 2.6 Add empty state

## Phase 3: Integration (wiring)

- [ ] 3.1 Mount component in parent page
- [ ] 3.2 Pass required props
- [ ] 3.3 Verify data flows correctly end-to-end

## Phase 4: Quality (polish)

- [ ] 4.1 TypeScript compiles (`npm run typecheck`)
- [ ] 4.2 ESLint passes (`npm run lint`)
- [ ] 4.3 Visual review with real backend data
- [ ] 4.4 Keyboard navigation works
- [ ] 4.5 Responsive at 1024px+

## Checkpoint

- [ ] Feature works end-to-end with Docker Compose running
- [ ] No regression in existing pages
