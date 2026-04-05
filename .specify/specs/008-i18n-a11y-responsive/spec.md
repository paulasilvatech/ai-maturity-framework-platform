# Feature 008: i18n UI, Accessibility, Mobile Responsive

> **Priority: P3** | **SDD Reference: NFR-07, NFR-08**

## Problem

Three polish areas need attention:

### 8A: i18n UI Switcher (NFR-07)

- Language selector in Settings page or Header
- Three languages: English (en), Spanish (es), Portuguese Brazil (pt-br)
- UI labels translated (not framework content — that comes from backend already localized)
- Store preference in localStorage

### 8B: Accessibility (NFR-08)

- WCAG 2.1 AA compliance pass
- All form inputs have proper `aria-label` or `<label>` associations
- Focus indicators visible on all interactive elements
- Color contrast ≥ 4.5:1 for text (already met by light theme)
- Assessment form completable via keyboard only
- Screen reader landmark roles on layout sections

### 8C: Mobile Responsive

- Sidebar collapsible to icon-only (already works)
- Tables scroll horizontally on mobile
- Form inputs stack vertically below 768px
- Dashboard cards stack in single column below 640px

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/lib/i18n.ts` | CREATE — translation strings for en/es/pt-br |
| `src/components/layout/LanguageSwitcher.tsx` | CREATE — dropdown in header |
| `src/components/layout/Header.tsx` | MODIFY — add LanguageSwitcher |
| All form components | MODIFY — add aria-label attributes |
| `src/app/globals.css` | MODIFY — add focus-visible styles if missing |

## Acceptance Criteria

- [ ] Language switcher works, persists in localStorage
- [ ] UI labels change when language switches
- [ ] All inputs have accessible labels
- [ ] Tab navigation works through all interactive elements
- [ ] Dashboard responsive at 640px, 768px, 1024px breakpoints
- [ ] No horizontal scroll on mobile (tables excepted with scroll container)
