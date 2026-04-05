# Constitution — AI Maturity Assessment Platform

> Governing principles for all spec-kit features in this brownfield project.

## Authoritative Source

The **single source of truth** is `.specify/memory/sdd.md` (AI Maturity Platform Complete SDD v2.2.0, 2026-04-03). All feature specs MUST reference specific SDD sections (e.g., "FR-02", "Section 9.5") and MUST NOT contradict any architecture decision.

## Project State

### What Is 100% Complete (DO NOT MODIFY unless fixing bugs)

- **Backend Rust** — 45 GraphQL resolvers, 21 tests, 5 migrations, 27+ tables (Actix Web 4 + async-graphql 7 + sqlx 0.8)
- **Scoring Engine** — SUMPRODUCT, PE Readiness, Gaps P0-P3, Consolidated scores, half-points (f64)
- **Auth** — JWKS cache, 5 roles (admin/facilitator/assessment_lead/customer/viewer), dev-mode role selector
- **Infrastructure** — Docker Compose (7 services), CI/CD, seed data, Azurite, PostgreSQL 16
- **Frontend Theme** — Light theme complete, zero dark backgrounds, bg-slate-50 base
- **Frontend Navigation** — Client Platform: Dashboard → Assessments → Framework → Settings
- **Frontend API Wiring** — All 8 API groups connected (customers, assessments, framework, reports, scoring, targets, evidence, engagements)
- **Frontend Pages** — Login, Landing, Dashboard (FR-08), Assessments list, Assessment Detail (6 tabs), Pillar Form, Framework explorer, Settings

### What Needs Implementation (the features below)

All items are **frontend-only** — the backend GraphQL queries/mutations already exist. Each feature adds or modifies React components in `app/src/frontend/src/`.

## Tech Stack (immutable)

| Layer | Technology | Key Files |
|-------|-----------|-----------|
| Backend | Rust, Actix Web 4, async-graphql 7, sqlx 0.8, PostgreSQL 16 | `app/src/backend-rust/src/` |
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4, TypeScript | `app/src/frontend/src/` |
| Auth | MSAL.js (prod) / dev-mode mock (local) | `components/providers/AuthProvider.tsx` |
| Charts | Recharts | Already imported in dashboard |
| Animation | motion/react (Framer Motion) | Already imported across pages |
| Icons | lucide-react | Already imported across pages |
| API Client | GraphQL via `src/lib/api.ts` | All queries/mutations typed |
| Types | `src/types/index.ts` | Shared frontend types |

## Coding Standards

1. **Light theme only** — `bg-white`, `bg-slate-50`, `border-slate-200`. Never use dark backgrounds.
2. **Tailwind classes** — Use utility classes directly. No CSS files except `globals.css`.
3. **Client components** — Mark with `'use client'` at top. Use `useEffect` + `useState` for data fetching.
4. **API calls** — Always use `src/lib/api.ts` functions. Never call fetch directly against `/graphql`.
5. **Error handling** — Show user-friendly error states with retry buttons. Use the existing `AlertTriangle` pattern from dashboard.
6. **Loading states** — Use skeleton `animate-pulse` divs or the existing `Loading...` pattern.
7. **Icons** — Import from `lucide-react`. Use `size={18}` for inline, `size={48}` for hero states.
8. **Type safety** — Import types from `@/types`. Extend `types/index.ts` if new types are needed.
9. **File structure** — New components go in `src/components/assessment/` or `src/components/dashboard/`.
10. **No new dependencies** — Use Recharts, motion/react, and lucide-react already installed. Do NOT add chart.js, d3, or other chart libs.

## Quality Gates

- [ ] TypeScript compiles without errors (`npm run typecheck`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Component renders correctly with backend data (not mock data)
- [ ] Loading and error states implemented
- [ ] Responsive layout (works on 1024px+ screens)
- [ ] Keyboard navigable (no mouse-only interactions)
