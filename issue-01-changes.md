# Issue #1 — Change Plan & Implementation Log

> **Branch:** `issue-1/s1-github-platform-competitive-positioning`  
> **Issue title:** [S1] Strengthen GitHub Platform competitive positioning: service rings, vs AWS CodeCatalyst & GCP Cloud Build  
> **Author of issue:** @Cataldir | **Date:** 2026-02-23

---

## Human-Readable Summary for Reviewers

Strategy S1 (GitHub Platform Migration & Acceleration) is the **most common entry strategy** for new accounts. However, the current documentation lacks three critical elements that field practitioners need when engaging competitive deals:

1. **Ring awareness:** Sales engineers and architects at sovereign or regulated customers frequently ask "which services are Ring 0 vs Ring 1?". S1 is exclusively Ring 0–1, making it the safest entry for constrained environments — but this was never stated.

2. **Competitive context:** When customers compare GitHub to AWS CodeCatalyst or GCP Cloud Build, there is no structured comparison in the framework. The gap creates inconsistent narratives across field teams.

3. **Foundry bridge language:** S1 is the foundation for S2 (Foundry + SRE). Without explicit bridge language connecting them, sales motions stop too early and the downstream Foundry opportunity is missed.

4. **ADO retention decision criteria:** Not every customer will or should migrate fully from ADO. A decision matrix helps practitioners provide consistent guidance on when to migrate vs. keep ADO alongside GitHub.

**What reviewers should validate:**
- Ring classifications are accurate and match the internal Azure Service Rings definition
- Competitive differentiation data (50,000+ Actions marketplace, market position) is current as of Feb 2026
- The ADO-vs-GitHub decision matrix thresholds are aligned with the MCEM pricing guide
- New P1 form questions are unambiguous and consistent with the L0–L4 scale already in use

---

## Scope of Changes

| # | File | Type | Section | Change Description |
|---|------|------|---------|-------------------|
| 1 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.1 | Add §5.1.5 Azure Service Rings for S1 services |
| 2 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.1 | Add §5.1.6 Competitive Positioning table (GitHub vs AWS vs GCP) |
| 3 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.1 | Add §5.1.7 Microsoft Foundry Ecosystem Bridge narrative |
| 4 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.1 | Add §5.1.8 Migration Decision Matrix (GitHub vs ADO retention) |
| 5 | `templates/forms/en/AI_Maturity_Forms_P1_EN_v2.3.md` | Assessment Form | §1.1 & §1.3 | Add source-control platform awareness and ring/deployment constraint questions |
| 6 | `docs/reference/docx-reference-appendix.md` | Reference | §1.8 | Add note surfacing new S1 competitive positioning sections |

---

## File-by-File Detail

---

### File 1 & 2 & 3 & 4 — `docs/framework/7-strategies-framework.md`

**Why this file:** This is the single authoritative source for all strategy definitions. Section 5.1 describes Strategy 1 in full. All four acceptance criteria from the issue map directly to new sub-sections here.

**Where in the file:** After the existing §5.1.4 ("Key Opportunities Opened"), four new sub-sections are inserted before the `---` separator that begins §5.2.

#### §5.1.5 — Azure Service Rings for S1 Services

**What:** A table classifying every S1 service against the Azure Service Rings model (Ring 0 = Core GA, Ring 1 = Mainstream, Ring 2 = Emerging, Ring 3 = Preview/Limited).

**Why:** Constrained and sovereign customers (government, financial services, healthcare) must vet every service against a ring model before adoption. S1 is uniquely composed of Ring 0–1 services, making it the **lowest-risk entry point** into the Microsoft AI Maturity path. This fact belongs in the framework so practitioners can cite it.

**How:** A markdown table with Service | Ring | Implication columns, followed by a callout block explaining the key insight for constrained deployments.

#### §5.1.6 — Competitive Positioning: GitHub vs AWS CodeCatalyst vs GCP Cloud Build

**What:** A multi-dimensional comparison table covering: Marketplace size, AI code assistant, security scanning, agent orchestration, market position, and Ring availability.

**Why:** Field teams face competitive challenges in nearly every enterprise deal. AWS CodeCatalyst and GCP Cloud Build are the two most common alternatives cited by customers. Without a structured response, practitioners improvise inconsistently. The issue explicitly requests this table.

**How:** A markdown comparison table (5 dimensions × 4 columns), followed by a brief narrative paragraph reinforcing the GitHub unique advantages.

#### §5.1.7 — Microsoft Foundry Ecosystem Bridge (S1 → S2)

**What:** Explicit narrative language explaining how S1 completion naturally leads to S2 activation, and why no equivalent unified pipeline exists in AWS or GCP.

**Why:** The S1 → S2 bridge is the most important commercial handoff in the framework. Accounts that land GitHub + GHCP Enterprise but never activate Agent HQ or Foundry leave significant consumption revenue on the table. Making this explicit in S1 ensures field teams pitch the full journey during the initial S1 engagement.

**How:** A bordered callout block with the bridge narrative and a supporting mermaid flow diagram showing the technology progression from GHEC → GHCP → Agent HQ → Foundry Agent Service.

#### §5.1.8 — Migration Decision Matrix: GitHub Migration vs ADO Retention

**What:** A decision matrix covering the key factors that determine whether an account should fully migrate to GitHub, maintain a hybrid ADO+GitHub model, or stay on ADO while adopting GitHub Copilot independently.

**Why:** Not every account will migrate from ADO. The issue specifically asks for this decision criteria. Without it, practitioners either push full migration unnecessarily (creating resistance) or miss the Copilot standalone opportunity. The matrix clarifies distinct product boundaries and ring implications for each choice.

**How:** A 3-row decision table (Full Migration | Hybrid | ADO Retention) with trigger conditions, recommended path, ring readiness, and Foundry path columns.

---

### File 5 — `templates/forms/en/AI_Maturity_Forms_P1_EN_v2.3.md`

**Why this file:** The P1 assessment form is what practitioners use during Session 2 (Developer Productivity Deep Dive) with the customer. Adding source-control platform questions under §1.1 (AI Coding Assistants) and §1.3 (Code Review) ensures assessors capture the data needed to trigger S1 motions during follow-up.

**Where in the file:** New questions are inserted after the existing Question 4 in §1.1 (GHCP), and after Question 11 in §1.3 (Code Review). A new §1.9 Platform & Migration Readiness is added at the end.

**What:**
- **Q4b** — What is the primary source control platform? (GitHub GHEC / Azure DevOps / GitLab / Bitbucket / Other)
- **Q4c** — What is the ratio of ADO repos to GitHub repos? (Free text + numeric)
- **Q4d** — Are there deployment constraints (sovereign, air-gapped, regulated)? (Yes/No + describe)
- **Q1.9.1** — Have Ring/service availability constraints been assessed for AI tooling? (Maturity-level scale)

**Why:** These questions directly populate the S1 trigger conditions (`ADO_Seats > GHEC_Seats * 2`, `GHEC_Current_Seats < 100`, ring constraints). Without them, the form does not capture the data needed to fire strategy S1 recommendations in the workbook or follow-on roadmap.

**How:** Questions follow the exact format already in the form (Select Option / Select Maturity Level / free-text mandatory fields) to ensure consistency.

---

### File 6 — `docs/reference/docx-reference-appendix.md`

**Why this file:** The reference appendix is used by practitioners to cross-reference source materials while updating the tracker. Adding a note to §1.8 (MCEM ACR Guide) pointing to the new S1 competitive positioning sections ensures the appendix stays in sync with the framework changes.

**Where:** At the end of §1.8 under an "Update Note" heading.

**What:** A short callout noting that §5.1.5 through §5.1.8 of `7-strategies-framework.md` now contain competitive positioning tables and ring classifications for S1, and linking to them.

**Why:** Without this cross-reference, the appendix and the framework drift out of sync. Field teams using the appendix as their entry point would miss the new content.

---

## Acceptance Criteria Checklist

- [x] Ring classification table added to S1 value chain section (§5.1.5)
- [x] Competitive differentiator table added to S1 (GitHub vs AWS/GCP) (§5.1.6)
- [x] Foundry ecosystem bridge language explicitly added (§5.1.7)
- [x] Decision criteria for ADO retention vs migration documented (§5.1.8)
- [x] P1 assessment form updated with platform/migration questions
- [x] Reference appendix cross-reference updated

---

## Affected Pillars, Capabilities, and Strategies

| Dimension | Values |
|-----------|--------|
| Strategy | S1, S2 (bridge) |
| Pillars | P1 (primary), P2 (security) |
| Capabilities | 1.1, 1.3, 1.6, 2.1, 2.3, 2.9 |
| Level Jumps | L0/L1 → L2/L3 for most; enables L4 via S2 bridge |
