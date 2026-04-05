# Issue #3 — S3 Service Rings + Three Horizons Alignment

## Reviewer Summary

This change embeds Azure Service Rings into the Three Horizons framework (S3), making
the horizon progression directly legible in terms of Azure's internal service reliability
tiers. It adds competitive context against AWS and GCP modernization programs, documents
the H3 Foundry ecosystem play as a Ring 0–1 unified stack, and introduces a
ModernizeApps Score × Ring Readiness mapping so practitioners can objectively assign
customers to the correct horizon entry point.

**Branch:** `issue-3/s3-service-rings-three-horizons`  
**Affects:** S3, Pillars P2 and P3, forms for P2 (DevOps Lifecycle)

---

## Scope

| Area | File | Change Type |
|------|------|-------------|
| Framework §5.3 | `docs/framework/7-strategies-framework.md` | Add §5.3.4–§5.3.7 |
| P2 Assessment Form | `templates/forms/en/AI_Maturity_Forms_P2_EN_v2.3.md` | Add §2.5 (App Modernization Readiness) |
| Reference Appendix | `docs/reference/docx-reference-appendix.md` | Add Update Note to §2.3 |

---

## File-by-File Detail

### 1. `docs/framework/7-strategies-framework.md`

**Why:** S3 currently describes the Three Horizons journey but provides no linkage to Azure
Service Rings (Ring 0 = GA with SLA, Ring 1 = preview/limited GA, Ring 2 = private
preview). Without that linkage, practitioners cannot answer client questions about SLA
guarantees at each horizon or make credible comparisons with AWS/GCP modernization tracks.

**Where:** After the existing §5.3.3 Capabilities Impacted table, before the `---` separator
that leads into §5.4.

**What:**
- **§5.3.4** — Azure Service Rings × Three Horizons alignment table: maps H1 to Ring 0–1
  services (GHEC, GHAS Actions, AKS, Defender), H2 to Ring 1–2 services (AKS+RHDH,
  Golden Paths, Managed DBs), and H3 to Ring 0–1 Foundry services (Foundry Agent,
  SRE Agent, Cosmos DB, App Insights). Includes per-horizon constrained-deployment
  guidance callout.
- **§5.3.5** — Competitive framing table: Microsoft Three Horizons vs AWS Well-Architected
  Modernization vs GCP App Modernization Framework across 5 dimensions (entry trigger,
  platform story, AI pathway, SLA tier, integration surface).
- **§5.3.6** — H3 Foundry ecosystem play narrative: explains why AKS + Foundry Agent
  Service + Cosmos DB + App Insights constitutes a fully Ring 0–1 AI platform vs the
  5+ services required on AWS and 4+ on GCP, reducing integration risk and time-to-value.
- **§5.3.7** — ModernizeApps Score × Ring Readiness mapping table: quantitative mapping
  of score ranges (<40, 40–70, 70–85, >85) to horizon entry points and Ring constraints.

**How:** `replace_string_in_file` — target the unique closing lines of §5.3.3 table
(`| P3 | 3.1 ...`) and append new content before the `---` separator.

---

### 2. `templates/forms/en/AI_Maturity_Forms_P2_EN_v2.3.md`

**Why:** The P2 form covers CI/CD, security scanning, release management, and observability
but has no questions that probe app modernization readiness (which horizon a customer is on,
ring constraints they face, or container platform maturity). S3 is a universal strategy—
every account qualifies—so the P2 assessment session must surface the data the practitioner
needs to assign the correct horizon and identify Ring constraints.

**Where:** After the final existing section §2.4 Observability & Incident Management
(question 16), before the footer line.

**What:** New §2.5 App Modernization Readiness with 4 questions:
- Q17: ModernizeApps potential score / horizon self-assessment
- Q18: Container platform maturity (AKS/ARO/OpenShift/EKS/GKE — Ring indicator)
- Q19: Existing Foundry or AI services adoption (H3 readiness gate)
- Q20: Deployment ring constraints (preview vs. GA SLA requirements)

**How:** `replace_string_in_file` — target the footer line and prepend the new section.

---

### 3. `docs/reference/docx-reference-appendix.md`

**Why:** §2.3 (`AI_Transformation_Roadmap_Part3_Application_Platform.docx`) is the source
document for P3 / S3 content. Adding a cross-reference Update Note ensures that any future
reviewer of the appendix knows that §5.3.4–§5.3.7 in the live framework file extends the
content originally described in that DOCX source.

**Where:** End of §2.3 section, before the `---` separator leading to §2.4.

**What:** Update Note paragraph cross-referencing new §5.3.4–§5.3.7 and P2 form §2.5.

**How:** `replace_string_in_file` — target the closing lines of §2.3 and append the note.

---

## Acceptance Criteria

- [x] Azure Service Rings × Three Horizons alignment table added to §5.3.4
- [x] Competitive framing table (MS vs AWS vs GCP) added to §5.3.5
- [x] H3 Foundry ecosystem play narrative added to §5.3.6
- [x] ModernizeApps Score × Ring Readiness mapping added to §5.3.7
- [x] Constrained deployment guidance documented per horizon (§5.3.4 callout)
- [x] P2 form §2.5 App Modernization Readiness section added (Q17–Q20)
- [x] Reference appendix §2.3 Update Note added

---

## Affected Pillars & Capabilities

| Pillar | Capabilities | Strategy |
|--------|-------------|----------|
| P2 | 2.1 CI/CD, 2.7 IaC | S3 |
| P3 | 3.1 Cloud Architecture, 3.2 IDP, 3.8 API Mgmt | S3 |
