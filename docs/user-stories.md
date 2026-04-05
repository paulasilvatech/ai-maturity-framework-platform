# AI Maturity Assessment Platform — User Stories

**Version:** 1.0.0
**Date:** 2026-04-03
**Status:** Draft

---

## Table of Contents

1. [Roles & Permissions Overview](#roles--permissions-overview)
2. [Epic 1: Authentication & Access Control](#epic-1-authentication--access-control)
3. [Epic 2: Customer Management](#epic-2-customer-management)
4. [Epic 3: Engagement Creation](#epic-3-engagement-creation)
5. [Epic 4: Assessment Lifecycle](#epic-4-assessment-lifecycle)
6. [Epic 5: Response Submission](#epic-5-response-submission)
7. [Epic 6: Evidence Upload](#epic-6-evidence-upload)
8. [Epic 7: Scoring Engine](#epic-7-scoring-engine)
9. [Epic 8: Score Overrides](#epic-8-score-overrides)
10. [Epic 9: Capability Targets](#epic-9-capability-targets)
11. [Epic 10: Report Generation](#epic-10-report-generation)
12. [Epic 11: Multi-Area Assessments](#epic-11-multi-area-assessments)
13. [Epic 12: Assessment Comparison](#epic-12-assessment-comparison)
14. [Epic 13: Business Case Classification](#epic-13-business-case-classification)
15. [Epic 14: AI-Powered Insights](#epic-14-ai-powered-insights)
16. [Epic 15: Dashboard](#epic-15-dashboard)
17. [Epic 16: Framework Hot-Reload](#epic-16-framework-hot-reload)
18. [Epic 17: Audit Trail](#epic-17-audit-trail)

---

## Roles & Permissions Overview

| Role | Description | Key Permissions |
|------|-------------|-----------------|
| **admin** | Microsoft internal platform administrator | Full access including framework reload and user management |
| **facilitator** | Microsoft GBB/CSA consultant running the engagement | Create/manage assessments, overrides, reports, view all customers |
| **assessment_lead** | Customer-side point of contact | View respondent progress, generate reports after Session 5, no score visibility before S5 |
| **customer** | Customer respondent submitting answers | Submit responses, upload evidence, view own progress only |
| **viewer** | Internal Microsoft read-only stakeholder | Read customers, assessments, scores; no write access |

**Score Visibility Rule:** `customer` and `assessment_lead` roles cannot see scores until Session 5 is reached. All other roles can view scores at any time.

**Session Flow:** Sessions 1–4 collect responses. Session 5 is the joint review session where scores are revealed and overrides occur. Session 6 is delivery.

---

## Epic 1: Authentication & Access Control

### US-001 — Azure Entra ID Login
**Priority:** P0

**As a** platform user (any role), **I want to** sign in using my Microsoft organizational account via Azure Entra ID, **so that** I can access the platform with my existing corporate credentials without creating a separate account.

**Acceptance Criteria:**
- The login page redirects users to the Microsoft Entra ID MSAL login flow.
- After successful authentication, the user is redirected to `/dashboard`.
- The JWT token is validated against the JWKS endpoint (cached for 1 hour).
- Invalid or expired tokens return HTTP 401 and redirect the user to the login page.
- In `APP_ENV=development`, a mock admin user is returned without token validation.

---

### US-002 — Role-Based Route Protection
**Priority:** P0

**As a** platform user, **I want to** be prevented from accessing pages or performing actions outside my role's permissions, **so that** sensitive assessment data and platform functions are protected.

**Acceptance Criteria:**
- Routes that require `require_internal` return HTTP 403 if the caller is a `customer` or `assessment_lead`.
- Routes that require `require_editor` return HTTP 403 for `viewer`, `assessment_lead`, and `customer` roles.
- Mutations that require `require_respondent` are accessible to `admin`, `facilitator`, `assessment_lead`, and `customer`.
- Attempting to view scores before Session 5 as `customer` or `assessment_lead` returns HTTP 403 with message "Scores locked until Session 5".
- All authorization failures are logged to the audit trail with the actor's email.

---

### US-003 — Development Mode (Local Demo)
**Priority:** P1

**As an** admin or facilitator, **I want to** run the platform locally without Azure Entra ID configured, **so that** I can demonstrate the platform offline or develop features without cloud dependencies.

**Acceptance Criteria:**
- Setting `APP_ENV=development` in the environment bypasses JWT validation.
- A mock admin user (`role: admin`) is injected into the GraphQL context automatically.
- The frontend displays a visible banner: "Development Mode — Authentication Disabled".
- All platform features work identically in development mode.

---

## Epic 2: Customer Management

### US-004 — Create Customer Record
**Priority:** P0

**As a** facilitator or admin, **I want to** create a new customer record with company metadata, **so that** I can track assessments and engagements associated with that organization.

**Acceptance Criteria:**
- The create customer form captures: company name, industry, region, T-shirt size (XS/S/M/L/XL/Enterprise), total developer count, contact name, contact email, account manager, and optional notes.
- All required fields (name, industry, region) are validated before submission.
- Duplicate company names within the same region display a warning (not a hard block).
- On success, the user is redirected to the customer detail page (`/customers/[id]`).
- The creation is logged in the audit trail: `{ action: "customer.created", actor_email, customer_id }`.

---

### US-005 — View Customer List
**Priority:** P0

**As a** facilitator, admin, or viewer, **I want to** see a list of all customers with key metadata and engagement status, **so that** I can quickly find a customer and understand the state of their assessment.

**Acceptance Criteria:**
- The customer list page (`/customers`) displays: name, industry, region, T-shirt size, account manager, and number of active engagements.
- The list supports text search by company name or account manager.
- The list supports filtering by industry, region, and T-shirt size.
- Results are sorted by most recently updated by default.
- Soft-deleted customers (with `deleted_at` set) do not appear in the list.

---

### US-006 — View Customer Detail
**Priority:** P0

**As a** facilitator, admin, or viewer, **I want to** view the full profile of a customer including all their engagements, **so that** I can understand the full history of our relationship with that organization.

**Acceptance Criteria:**
- The customer detail page (`/customers/[id]`) displays all customer metadata fields.
- All engagements for the customer are listed with status, facilitator, and date range.
- Each engagement shows its linked assessments with their statuses.
- Navigating to a non-existent customer ID shows a 404 message.

---

### US-007 — Update Customer Record
**Priority:** P1

**As a** facilitator or admin, **I want to** update an existing customer's metadata, **so that** I can correct information or reflect organizational changes.

**Acceptance Criteria:**
- All customer fields are editable except `id` and `created_at`.
- Changes are saved via the `updateCustomer` GraphQL mutation.
- The `updated_at` field is automatically refreshed on every update.
- The update is logged in the audit trail: `{ action: "customer.updated", changed_fields: [...] }`.

---

### US-008 — Soft-Delete Customer
**Priority:** P1

**As an** admin, **I want to** soft-delete a customer record, **so that** the customer and all associated data are hidden from normal views but preserved for audit purposes.

**Acceptance Criteria:**
- Deleting a customer sets `deleted_at` to the current timestamp rather than removing the row.
- Soft-deleted customers are excluded from all list queries unless an `include_deleted: true` flag is passed.
- Assessments and engagements linked to a deleted customer retain their data.
- Deletion is logged in the audit trail.
- Admin can restore a soft-deleted customer by clearing `deleted_at`.

---

### US-009 — Anonymize Customer Data
**Priority:** P2

**As an** admin, **I want to** anonymize a customer's personally identifiable information, **so that** the platform complies with data privacy requirements (GDPR) while preserving the statistical value of assessment scores.

**Acceptance Criteria:**
- Anonymization sets `is_anonymized = true` and clears: `contact_name`, `contact_email`, `account_manager`, `notes`.
- Company name is replaced with a generated identifier (e.g., "Customer-8f3d").
- `anonymized_at` is recorded.
- Scores, pillar scores, and capability data are preserved for benchmarking.
- Anonymization cannot be reversed.
- The action is logged in the audit trail.

---

## Epic 3: Engagement Creation

### US-010 — Create Engagement (Consulting Project)
**Priority:** P0

**As a** facilitator or admin, **I want to** create an engagement record under a customer, **so that** I can track a distinct consulting project with its own timeline, language preference, and responsible facilitator.

**Acceptance Criteria:**
- The create engagement form captures: customer (required), assigned facilitator, preferred language (en/es/pt-br), planned start date, target completion date, and notes.
- An engagement is created with status `active` by default.
- At least one assessment can be created under the engagement immediately after.
- The engagement appears in the customer detail page under "Engagements".
- Creation is logged in the audit trail.

---

### US-011 — View Engagement Detail
**Priority:** P1

**As a** facilitator, admin, or viewer, **I want to** view an engagement's full detail including all linked assessments, **so that** I can understand the scope and progress of the consulting project.

**Acceptance Criteria:**
- The engagement detail shows: customer name, facilitator, language, dates, status, and notes.
- All assessments under the engagement are listed with scope, scope name, status, current session, and overall score (if available and the viewer has permission).
- If multiple assessments exist (multi-area), the consolidated view section appears.

---

### US-012 — Update Engagement
**Priority:** P1

**As a** facilitator or admin, **I want to** update an engagement's metadata (dates, language, notes, facilitator), **so that** I can keep the project record accurate as the engagement evolves.

**Acceptance Criteria:**
- All editable fields can be updated without affecting linked assessments.
- Changing the language preference does not retroactively alter generated reports.
- Update is logged in the audit trail.

---

## Epic 4: Assessment Lifecycle

### US-013 — Create Assessment (Draft)
**Priority:** P0

**As a** facilitator or admin, **I want to** create a new assessment under an engagement, **so that** I can start a structured AI maturity evaluation for a customer or a specific team.

**Acceptance Criteria:**
- The create assessment form captures: engagement (required), scope (`organization`, `team`, or `department`), scope name (free text, required if scope is not `organization`), total developer count for this scope, and an optional reference to a baseline assessment for comparison.
- The assessment is created with status `draft`.
- Six sessions are automatically created with statuses `not-started`: S1 (Discovery), S2 (Pillar 1), S3 (Pillar 2), S4 (Pillar 3), S5 (Joint Review), S6 (Delivery).
- Default capability targets (L3 for all 28 capabilities) are auto-populated.
- Creation is logged in the audit trail.
- The facilitator is redirected to the assessment detail page (`/assessments/[id]`).

---

### US-014 — Transition Assessment to In Progress
**Priority:** P0

**As a** respondent (customer, assessment_lead, facilitator, or admin), **I want** the assessment status to automatically change to `in_progress` when the first response is submitted, **so that** the lifecycle accurately reflects that work has begun.

**Acceptance Criteria:**
- The first call to `submitResponses` on a `draft` assessment transitions it to `in_progress`.
- Subsequent response submissions do not re-trigger the transition.
- The transition timestamp is recorded as `started_at` on the assessment.
- The transition is logged in the audit trail.

---

### US-015 — Advance Assessment to Scoring
**Priority:** P0

**As a** facilitator or admin, **I want to** mark an assessment as ready for scoring once all relevant sessions are completed or skipped, **so that** the automatic scoring engine is triggered.

**Acceptance Criteria:**
- The `updateAssessmentStatus('scoring')` mutation is available only to `facilitator` and `admin`.
- Transitioning to `scoring` triggers `calculateAssessmentScores` automatically.
- The system calculates capability scores, pillar scores, overall score, PE readiness scores, and gap priorities.
- On completion of scoring, the status automatically advances to `review`.
- The transition and score calculation are logged in the audit trail.

---

### US-016 — Finalize Assessment (Completed)
**Priority:** P0

**As a** facilitator or admin, **I want to** mark an assessment as completed after the joint review session, **so that** reports can be generated and delivered to the customer.

**Acceptance Criteria:**
- The `updateAssessmentStatus('completed')` mutation is available only to `facilitator` and `admin`.
- The assessment must be in `review` status to transition to `completed`.
- `completed_at` timestamp is recorded on the assessment.
- All score overrides are finalized and scores are recalculated with adjusted values.
- The customer and assessment_lead are notified (in-app notification) that the assessment is complete.
- The transition is logged in the audit trail.

---

### US-017 — Archive Assessment
**Priority:** P1

**As a** facilitator or admin, **I want to** archive a completed assessment after delivery, **so that** it is moved out of the active pipeline view while remaining accessible for historical analysis.

**Acceptance Criteria:**
- The `updateAssessmentStatus('archived')` mutation transitions a `completed` assessment to `archived`.
- Archived assessments are excluded from the main dashboard pipeline by default.
- Archived assessments remain visible in filtered views and customer history.
- The transition is logged in the audit trail.

---

### US-018 — Reopen Completed Assessment
**Priority:** P1

**As a** facilitator or admin, **I want to** reopen a completed assessment back to review status with a justification, **so that** I can correct errors or incorporate new information discovered after completion.

**Acceptance Criteria:**
- The `updateAssessmentStatus('reopened', reason)` mutation moves a `completed` assessment back to `review`.
- A non-empty `reason` string is required; the mutation fails without it.
- The reopen reason is persisted in the audit trail and visible in the assessment history.
- A notification is sent to the assessment_lead informing them the assessment was reopened.

---

### US-019 — Delete Draft Assessment
**Priority:** P1

**As a** facilitator or admin, **I want to** delete an assessment that is still in `draft` status, **so that** I can clean up incorrectly created assessments before any data collection begins.

**Acceptance Criteria:**
- Only assessments with status `draft` can be deleted.
- Attempting to delete a non-draft assessment returns an error: "Only draft assessments can be deleted."
- Deletion is a hard delete — all related sessions and default capability targets are also removed.
- Deletion is logged in the audit trail.

---

### US-020 — View Assessment Session Progress
**Priority:** P0

**As a** facilitator, assessment_lead, or admin, **I want to** see the status and scheduled dates of all six assessment sessions, **so that** I can track the engagement timeline and coordinate with the customer.

**Acceptance Criteria:**
- The assessment detail page shows all six sessions in order with: session name, status (`not-started`, `scheduled`, `in-progress`, `completed`, `skipped`), scheduled date, completed date, and facilitator notes.
- Sessions can be updated (date, status, notes) via the `updateSession` mutation by `facilitator` or `admin`.
- The current session number is prominently displayed.
- Completed sessions display a checkmark; skipped sessions display a visual indicator.

---

## Epic 5: Response Submission

### US-021 — Browse Framework Questions
**Priority:** P1

**As a** respondent (any role with submit permission), **I want to** browse the assessment questions organized by pillar and capability, **so that** I can understand the structure of the assessment before I begin answering.

**Acceptance Criteria:**
- The framework browser (`/framework`) lists all 3 pillars, 28 capabilities, and 171 questions.
- Each question displays: the question text, KPI being measured, expected evidence, and question weight.
- PE Readiness questions are visually tagged.
- No authentication is required beyond being logged in — all roles can browse the framework.

---

### US-022 — Submit Responses to Pillar Questions
**Priority:** P0

**As a** customer, assessment_lead, facilitator, or admin, **I want to** submit maturity level responses to questions for a specific pillar, **so that** I can record the organization's current state against the framework criteria.

**Acceptance Criteria:**
- The pillar response page (`/assessments/[id]/pillar/[pillarId]`) shows all capabilities and questions for that pillar.
- Each question allows selecting a maturity level from 0 to 4 in 0.5-point increments (0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0).
- Integer values (0, 1, 2, 3, 4) are presented as primary options; 0.5-point values are available as fine-tuning.
- Responses are submitted via the `submitResponses` GraphQL mutation.
- Partial submission is allowed — a user can answer a subset of questions and save.
- The last-saved response is restored if the user navigates away and returns.
- Submitted responses are stored with `answered_by` and `answered_at` metadata.
- Submission is logged per-question in the audit trail.

---

### US-023 — Track Response Completion Progress
**Priority:** P0

**As a** respondent (customer or assessment_lead), **I want to** see how many questions I have answered vs. total per capability and pillar, **so that** I know how much of the assessment I have completed.

**Acceptance Criteria:**
- The assessment detail page shows a completion percentage per pillar (e.g., "Pillar 1: 34/57 questions answered, 60%").
- Each capability row shows how many of its questions have been answered.
- A total assessment completion indicator (0–171 questions) is displayed.
- The completion percentage updates in real time after each submission batch.
- The customer and assessment_lead roles can see progress for their own responses only. The facilitator sees all responses across all respondents.

---

### US-024 — View Response History
**Priority:** P1

**As a** facilitator or admin, **I want to** see the full list of submitted responses for an assessment, filtered by pillar or capability, **so that** I can review what was submitted before the joint review session.

**Acceptance Criteria:**
- Responses are retrievable via the `assessmentResponses` GraphQL query.
- Results can be filtered by `pillar` and `capability`.
- Each response shows: question ID, selected level, original level (if overridden), evidence text, answered by, and answered at.
- Responses with overrides are visually distinguished.

---

## Epic 6: Evidence Upload

### US-025 — Upload Evidence File per Question
**Priority:** P0

**As a** customer, assessment_lead, facilitator, or admin, **I want to** upload supporting files for a specific question response, **so that** I can provide concrete proof that substantiates the maturity level I selected.

**Acceptance Criteria:**
- Accepted file types: PDF, DOCX, XLSX, PPTX, PNG, JPG, GIF, CSV, JSON.
- Maximum file size: 25 MB per file.
- Maximum files per question: 5.
- Maximum total evidence size per assessment: 500 MB.
- Files are uploaded to Azure Blob Storage at path: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{filename}`.
- Each upload creates a record in `assessment_evidence_files` with: filename, content_type, size_bytes, blob_path, uploaded_by, uploaded_at.
- Upload progress is shown in the UI.
- If any limit is exceeded, the upload is rejected with a clear error message specifying which limit was hit.

---

### US-026 — Add External Evidence Link per Question
**Priority:** P1

**As a** customer, assessment_lead, facilitator, or admin, **I want to** add a URL link as evidence for a specific question, **so that** I can reference documents on SharePoint, GitHub repositories, dashboards, or other external systems without uploading copies.

**Acceptance Criteria:**
- The evidence panel for each question includes an "Add Link" field accepting any valid URL.
- An optional title field describes the link content.
- Each link is stored in `assessment_evidence_links` with: url, title, added_by, added_at.
- There is no limit on the number of links per question.
- Invalid URLs (failing basic format validation) are rejected before saving.
- Links can be deleted by the user who added them, or by the facilitator/admin.

---

### US-027 — Add Evidence Text Note per Question
**Priority:** P1

**As a** customer, assessment_lead, facilitator, or admin, **I want to** write a free-text evidence note for a specific question, **so that** I can provide context or explanation that does not require a file or link.

**Acceptance Criteria:**
- Each question response has an evidence text field (multi-line, no character limit).
- Evidence text is stored in `assessment_responses.evidence_text`.
- Text is saved along with the response in the `submitResponses` mutation.
- Evidence text is displayed in the report's Score Justification Document.

---

### US-028 — View Evidence for a Response
**Priority:** P1

**As a** facilitator or admin, **I want to** see all evidence (files, links, and text) associated with a specific question response, **so that** I can validate the evidence during the joint review session.

**Acceptance Criteria:**
- The question detail panel in the assessment shows all evidence: text note, uploaded files (with name, size, type, and download link), and external links.
- Files are served via a pre-signed Azure Blob URL valid for a limited time (e.g., 1 hour).
- Evidence from all respondents for the same question is aggregated in the facilitator view.

---

## Epic 7: Scoring Engine

### US-029 — Calculate Assessment Scores (SUMPRODUCT)
**Priority:** P0

**As a** facilitator or admin, **I want** the platform to automatically calculate capability scores, pillar scores, and an overall maturity score using the SUMPRODUCT formula, **so that** I receive a quantitative, weighted measure of the organization's AI maturity.

**Acceptance Criteria:**
- **Tier 1 (Question → Capability):** Each capability score = `Σ(selected_level × q_weight) / Σ(q_weight)`, where question weights are: primary = 1.0, supporting = 0.8, contextual = 0.5, supplementary = 0.3.
- **Tier 2 (Capability → Pillar):** Each pillar score = `Σ(capability_score × cap_weight) / Σ(cap_weight)`, where capability weights are: high = 3, medium = 2.
- **Tier 3 (Overall):** Overall score = `Σ(all_cap_scores × all_cap_weights) / Σ(all_cap_weights)` across all 28 capabilities.
- Unanswered questions are excluded from the denominator (not counted as 0).
- Scores are stored in `assessment_scores`, `capability_scores`, and `question_scores` tables.
- Maturity level labels are applied based on thresholds: L0 (0.0–0.4), L1 (0.5–1.4), L2 (1.5–2.4), L3 (2.5–3.4), L4 (3.5–4.0).

---

### US-030 — Calculate PE Readiness Score
**Priority:** P0

**As a** facilitator or admin, **I want to** see a separate PE (Platform Engineering) Readiness Score alongside the overall maturity score, **so that** I can assess the customer's specific readiness for Platform Engineering adoption independently.

**Acceptance Criteria:**
- PE Readiness Score applies the same SUMPRODUCT formula but filters to questions where `pe: true` in `scoring-criteria.json`.
- PE Readiness produces an independent score (0.0–4.0) with its own maturity level label.
- PE Readiness is broken down by pillar (PE score per pillar).
- PE Readiness Score is stored alongside the overall score in `assessment_scores`.
- Questions not marked `pe: true` are excluded from PE calculations.

---

### US-031 — View Gap Prioritization (P0–P3)
**Priority:** P0

**As a** facilitator or admin, **I want to** see each capability's gap to its target level classified by priority (P0 through P3), **so that** I can focus the customer's improvement roadmap on the most impactful areas.

**Acceptance Criteria:**
- Gap priority is calculated as: `priority_score = capability_weight × (target_level - current_score)`.
- Capabilities with `current_score >= target_level` are not classified as gaps.
- Priority classification thresholds: P0 ≥ 6.0, P1 ≥ 4.0, P2 ≥ 2.0, P3 < 2.0.
- Each capability in the gap analysis view displays: capability name, current score, target level, gap size, calculated priority (P0–P3), and optional manual priority override.
- Gap items are sorted by priority_score descending (P0 first).
- Gap data is stored in `capability_scores.gap_to_target` and `capability_scores.gap_priority`.

---

### US-032 — View Readiness Quadrant
**Priority:** P1

**As a** facilitator, **I want to** see which readiness quadrant a customer falls into based on their overall score and PE Readiness Score, **so that** I can communicate their adoption posture to leadership.

**Acceptance Criteria:**
- The readiness quadrant is derived from combining the overall maturity score and PE Readiness Score.
- Quadrant assignment is stored in `assessments.readiness_quadrant`.
- The quadrant is displayed visually on the assessment detail page.
- The quadrant label appears in generated reports.

---

## Epic 8: Score Overrides

### US-033 — Override a Question Score with Justification
**Priority:** P0

**As a** facilitator or admin, **I want to** adjust an individual question's selected level during the joint review session with a written justification, **so that** I can incorporate qualitative evidence presented live by the customer that the automated responses did not capture.

**Acceptance Criteria:**
- Score overrides are submitted via `submitOverride(assessmentId, questionId, adjustedScore, justification)`.
- Only `facilitator` and `admin` roles can submit overrides.
- `adjustedScore` must be in the 0–4 range in 0.5-point increments.
- `justification` is a required non-empty string.
- The original score is preserved in `assessment_responses.original_level`.
- The override is stored in `score_overrides` with: question_id, original_score, adjusted_score, justification, adjusted_by, adjusted_at.
- After any override, pillar scores and overall score are automatically recalculated.
- The override is logged in the audit trail.

---

### US-034 — View Override Summary
**Priority:** P0

**As a** facilitator, admin, or viewer, **I want to** see a list of all overrides applied to an assessment, **so that** I can review which scores were adjusted and why.

**Acceptance Criteria:**
- The override summary is available on the assessment detail page under a "Score Adjustments" tab.
- Each override shows: question ID, capability, original score, adjusted score, justification, adjuster's email, and timestamp.
- The total number of overrides is displayed (e.g., "12 score adjustments applied").
- The Score Justification Document report shows both calculated and adjusted scores for each overridden question.

---

### US-035 — Override Gap Priority Manually
**Priority:** P1

**As a** facilitator or admin, **I want to** manually override the calculated gap priority for a capability (e.g., change P2 to P0 for business reasons), **so that** the roadmap reflects strategic business context that the formula cannot capture.

**Acceptance Criteria:**
- Manual priority override is stored separately as `capability_scores.manual_priority`.
- Both `calculated_priority` and `manual_priority` are preserved and displayed.
- When a manual override exists, it is displayed with a visual indicator (e.g., an edited icon).
- A justification is required for manual priority overrides.
- Manual priority overrides are logged in the audit trail.

---

## Epic 9: Capability Targets

### US-036 — View Default Capability Targets
**Priority:** P0

**As a** facilitator, assessment_lead, or admin, **I want to** see the default target maturity level (L3) for each of the 28 capabilities, **so that** I understand the baseline expectation against which gaps are measured.

**Acceptance Criteria:**
- Default targets (L3 = 3.0) are auto-populated for all 28 capabilities when an assessment is created.
- Targets are visible in the assessment's "Capability Targets" view.
- Targets are labeled with their source: "default", "manual", or "strategy".

---

### US-037 — Override Capability Target per Assessment
**Priority:** P0

**As a** facilitator or admin, **I want to** adjust the target maturity level for individual capabilities on a per-assessment basis, **so that** I can tailor the gap analysis to the customer's strategic priorities and constraints.

**Acceptance Criteria:**
- Target is set via `setCapabilityTarget(assessmentId, capabilityId, targetLevel, source)` mutation.
- Valid target levels: 0, 1, 2, 3, 4 (integer only, as targets represent a full maturity level aspiration).
- Changing a target immediately recalculates gap priorities for that capability.
- The `source` field captures whether the target was set manually (`manual`) or derived from a selected strategy (`strategy`).
- Target changes are logged in the audit trail.
- The facilitator cannot set a target below the current score (a warning is shown, but it is not blocked).

---

### US-038 — Strategy-Suggested Capability Targets
**Priority:** P1

**As a** facilitator or admin, **I want to** see the platform automatically suggest target adjustments based on the selected strategies (S1–S7), **so that** the capability targets reflect the strategic motions most relevant to the customer.

**Acceptance Criteria:**
- Each strategy in the framework defines `capabilities_impacted` and `trigger_conditions`.
- When a strategy is marked as relevant for the customer, the system suggests elevating the targets for its `capabilities_impacted` to L3 or L4 as specified by the strategy.
- Suggestions are non-binding — the facilitator must confirm each suggestion.
- Accepted strategy suggestions are stored with `source: "strategy"` in `capability_targets`.
- Suggestions are displayed in the strategy section of the assessment detail page.

---

## Epic 10: Report Generation

### US-039 — Generate PDF Report
**Priority:** P0

**As a** facilitator or admin, **I want to** generate a PDF report for a completed assessment in the engagement's preferred language, **so that** I can deliver a professional, formatted document to the customer.

**Acceptance Criteria:**
- Report generation is triggered via `generateReport(assessmentId, reportType, format: "pdf", language)` mutation.
- Supported languages: `en`, `es`, `pt-br`.
- The mutation triggers an internal call to the Python Report Service (FastAPI + WeasyPrint).
- The generated PDF is stored in Azure Blob Storage under the `reports` container.
- A record is created in `generated_reports` with: report_type, format, language, blob_path, generated_by, generated_at.
- The mutation returns a pre-signed download URL valid for 1 hour.
- Report generation takes no more than 60 seconds; a timeout error is returned if exceeded.

---

### US-040 — Generate DOCX Report
**Priority:** P1

**As a** facilitator or admin, **I want to** generate an editable Word document (DOCX) version of the assessment report, **so that** I can further customize the report content before delivery.

**Acceptance Criteria:**
- The `generateReport` mutation accepts `format: "docx"`.
- DOCX is generated by the Python Report Service using `python-docx`.
- All report types support DOCX export.
- The download URL is returned the same way as PDF.

---

### US-041 — Generate PowerPoint (PPTX) Report
**Priority:** P1

**As a** facilitator or admin, **I want to** generate a PowerPoint presentation of the assessment results, **so that** I can use it directly in the customer delivery (Session 6) without reformatting.

**Acceptance Criteria:**
- The `generateReport` mutation accepts `format: "pptx"`.
- PPTX is generated by the Python Report Service using `python-pptx`.
- The PPTX includes: executive summary slide, overall score, pillar score overview, top 5 gap capabilities, and roadmap recommendation.

---

### US-042 — Report Types
**Priority:** P0

**As a** facilitator or admin, **I want to** choose the type of report to generate, **so that** I can produce the right deliverable for each phase of the engagement.

**Acceptance Criteria:**
- Supported report types:
  - **Score Justification Document:** Capability-by-capability breakdown with original and adjusted scores, justifications, and evidence.
  - **Gap Analysis Report:** Prioritized list of gaps (P0–P3) with recommended actions per capability.
  - **Roadmap Report:** Phased improvement plan based on gap priorities and strategies.
  - **Executive Summary:** C-suite one-pager with overall score, key findings, and strategic recommendations.
- Each report type is available in all three formats (PDF, DOCX, PPTX) and all three languages (en, es, pt-br).

---

### US-043 — Download Previously Generated Report
**Priority:** P1

**As an** assessment_lead, facilitator, admin, or viewer, **I want to** download a previously generated report without triggering regeneration, **so that** I can access the approved delivery artifact at any time.

**Acceptance Criteria:**
- The assessment detail page lists all previously generated reports with: type, format, language, generated by, generated at.
- Each report has a "Download" button that generates a new pre-signed URL from Azure Blob Storage.
- The `assessment_lead` role can download reports only after the assessment is in `completed` or `archived` status.
- Viewers can download reports at any time for completed assessments.

---

## Epic 11: Multi-Area Assessments

### US-044 — Create Multiple Assessments per Engagement (Multi-Area)
**Priority:** P1

**As a** facilitator or admin, **I want to** create multiple assessments under one engagement, each representing a different organizational area (e.g., "Platform Team", "Mobile Team"), **so that** I can compare AI maturity across teams and produce a consolidated view.

**Acceptance Criteria:**
- Multiple assessments can be created under the same engagement with different `scope_name` values.
- Each assessment receives an independent set of 171 questions and scores.
- Each area assessment tracks its own `total_developers` for weighting.
- Each area assessment follows the same lifecycle independently.
- Assessments with `scope: "team"` or `scope: "department"` are labeled accordingly in the UI.

---

### US-045 — View Consolidated Multi-Area View
**Priority:** P1

**As a** facilitator or admin, **I want to** view a consolidated score across all area assessments within an engagement, weighted by each area's developer count, **so that** I can present an organization-wide maturity score that accounts for the relative size of each team.

**Acceptance Criteria:**
- The consolidated view is a calculated view (not a separate assessment in the database).
- The consolidated overall score = `Σ(area_score × area_developer_count) / Σ(area_developer_count)`.
- The same weighted average applies to pillar scores and capability scores.
- The consolidated view is displayed on the engagement detail page when two or more assessments exist.
- Only completed assessments (status `completed` or `archived`) contribute to the consolidated view.
- The consolidated view displays a comparison table/heatmap showing how each area scores per capability.

---

### US-046 — Cross-Area Capability Comparison Heatmap
**Priority:** P1

**As a** facilitator or admin, **I want to** see a heatmap comparing capability scores across all areas in an engagement, **so that** I can immediately identify which capabilities are consistently weak across teams and which are isolated to specific areas.

**Acceptance Criteria:**
- The heatmap has capabilities as rows and organizational areas as columns.
- Cell values show each area's score for that capability (0.0–4.0).
- Color coding: L0 (red) → L1 (orange) → L2 (yellow) → L3 (light green) → L4 (green).
- Hovering over a cell shows the exact score and maturity level.
- The heatmap is exportable as a PNG image or included in the PPTX report.

---

## Epic 12: Assessment Comparison

### US-047 — Link a Re-Assessment to a Baseline
**Priority:** P1

**As a** facilitator or admin, **I want to** link a new assessment to an earlier baseline assessment, **so that** I can track the customer's improvement over time and demonstrate the value of the engagement.

**Acceptance Criteria:**
- When creating a new assessment, an optional `baseline_assessment_id` field references an earlier assessment for the same customer.
- The baseline must belong to the same customer (but not necessarily the same engagement).
- A baseline-linked assessment is labeled as "Re-Assessment" in the UI.
- Multiple re-assessments can reference the same baseline.

---

### US-048 — View Score Delta (Baseline vs Re-Assessment)
**Priority:** P1

**As a** facilitator, admin, or viewer, **I want to** see a side-by-side comparison of scores between a baseline and re-assessment, **so that** I can quantify improvement across capabilities, pillars, and the overall score.

**Acceptance Criteria:**
- The comparison view is accessible from the assessment detail page of the re-assessment.
- The comparison shows: capability name, baseline score, re-assessment score, delta (positive/negative), and delta as percentage of target.
- Capabilities with positive delta are highlighted in green; regressions are highlighted in red.
- Overall score delta, PE Readiness delta, and pillar deltas are displayed at the top.
- The comparison is computed via `assessmentComparison(assessmentId)` query.
- The comparison is exportable as part of the report bundle.

---

## Epic 13: Business Case Classification

### US-049 — Classify Business Case (Defend/Extend/Upend)
**Priority:** P1

**As a** facilitator or admin, **I want to** classify each of the 7 strategic motions (S1–S7) as Defend, Extend, or Upend for a customer, **so that** I can recommend the right investment posture and urgency based on the customer's market position.

**Acceptance Criteria:**
- Business case classification is submitted via `classifyBusinessCase(assessmentId, strategyId, classification, rationale)` mutation.
- Valid classifications: `defend`, `extend`, `upend`.
- A `rationale` text is required (minimum 20 characters).
- Classifications are stored in `strategy_business_cases`.
- All 7 strategies can be classified independently or left unclassified.
- Classification is logged in the audit trail.

---

### US-050 — View Business Case Summary
**Priority:** P1

**As a** facilitator, assessment_lead, admin, or viewer, **I want to** see a summary of all 7 strategy business case classifications for an assessment, **so that** I can communicate the overall strategic narrative to the customer.

**Acceptance Criteria:**
- The business case summary is displayed on the assessment detail page.
- Each strategy shows: strategy name (S1–S7), classification (Defend/Extend/Upend), rationale, and the strategies' impacted capabilities.
- Unclassified strategies are shown with a placeholder status.
- The summary is included in the Executive Summary and Roadmap reports.

---

## Epic 14: AI-Powered Insights

### US-051 — View Automated Rule-Based Recommendations
**Priority:** P1

**As a** facilitator or admin, **I want to** receive automated recommendations based on the assessment scores, gap priorities, and business case classifications, **so that** I have a starting point for the roadmap discussion that I can refine with the customer.

**Acceptance Criteria:**
- Recommendations are generated by the AI Agent Service (Python + LangChain + Azure OpenAI) when triggered after scoring.
- Recommendations are rule-based: each recommendation references the specific capability, current score, target, and the reasoning chain.
- A provenance record is created in `ai_output_provenance` for each recommendation: model_name, prompt_version, generated_at.
- Recommendations are displayed per capability in the Gap Analysis view.
- The facilitator can accept, reject, or edit each recommendation.
- AI generation costs are logged in `ai_cost_records` per engagement.

---

### US-052 — View Golden Path Recommendations
**Priority:** P2

**As a** facilitator or admin, **I want to** see a "Golden Path" recommendation set — the optimal improvement sequence for a customer's specific capability profile — **so that** I can guide the customer through a logical and efficient transformation journey.

**Acceptance Criteria:**
- Golden Path is generated by the AI Agent Service based on: gap priorities, business case classifications, industry benchmarks, and selected strategies.
- The Golden Path presents capabilities in recommended improvement order with rationale.
- The Golden Path is displayable as a phased roadmap (Phase 1: 0–3 months, Phase 2: 3–6 months, Phase 3: 6–12 months).
- The Golden Path is included in the Roadmap Report.

---

### US-053 — AI Cost Visibility
**Priority:** P2

**As an** admin, **I want to** see the AI cost accumulated per engagement and a budget cap setting, **so that** I can manage spending on Azure OpenAI calls across the platform.

**Acceptance Criteria:**
- Each AI call logs its cost in `ai_cost_records` with: engagement_id, model, tokens_input, tokens_output, cost_usd, recorded_at.
- `ai_budget_caps` stores a per-engagement spending cap in USD.
- If an engagement exceeds its budget cap, AI features are disabled for that engagement with a clear error message.
- Admins can view total spend per engagement and per month in the settings panel.

---

## Epic 15: Dashboard

### US-054 — Facilitator Pipeline Dashboard (Kanban)
**Priority:** P0

**As a** facilitator or admin, **I want to** see a Kanban-style pipeline view of all my active assessments organized by status, **so that** I can quickly understand what needs my attention today.

**Acceptance Criteria:**
- The dashboard (`/dashboard`) shows assessment cards in columns: Draft, In Progress, Scoring, Review, Completed.
- Each card shows: customer name, scope name (if multi-area), current session, overall score (if available), and days since last update.
- Facilitators see only their own engagements by default; admins see all.
- Clicking a card navigates to the assessment detail page.
- The dashboard also shows a calendar view of scheduled sessions across all engagements.
- A metrics row displays: total active assessments, average days in review, and assessments completed this quarter.

---

### US-055 — Customer Progress Dashboard (Client View)
**Priority:** P1

**As an** assessment_lead, **I want to** see a dashboard showing the progress of all respondents in my organization's assessment, **so that** I can follow up with team members who haven't completed their sections.

**Acceptance Criteria:**
- The client progress view shows: each respondent's name, their assigned pillar or scope, and the number of questions answered vs. total.
- Respondents with zero progress are highlighted.
- Scores are not shown in this view (score visibility is gated by Session 5).
- The assessment_lead can see this view only for assessments they are associated with.

---

### US-056 — Global Assessment Search and Filter
**Priority:** P1

**As a** facilitator, admin, or viewer, **I want to** search and filter assessments across all customers by status, industry, or facilitator, **so that** I can quickly locate a specific assessment without scrolling through the full list.

**Acceptance Criteria:**
- The assessments page (`/assessments`) supports search by customer name and free-text search.
- Filters available: status, industry, region, facilitator, date range (created_at), and language.
- Filters are combinable (AND logic).
- Filter state persists across page navigations within the session.
- Results show assessment cards with: customer name, scope, status, overall score (if authorized), and last updated date.

---

### US-057 — In-App Notifications
**Priority:** P1

**As any** platform user, **I want to** receive in-app notifications for key events in the assessments I am associated with, **so that** I am informed of actions that require my attention without needing to check the platform manually.

**Acceptance Criteria:**
- Notifications are generated in the `notifications` table for the following events: assessment status change, session scheduled, responses submitted (for facilitators), report generated, assessment reopened.
- Notifications are displayed in a notification bell in the header with an unread count badge.
- Clicking a notification navigates to the relevant assessment or entity.
- Notifications can be marked as read individually or all at once.
- Each user only receives notifications for assessments they are associated with (their customer, their engagement, or all for admin/facilitator).

---

## Epic 16: Framework Hot-Reload

### US-058 — Reload Framework Data Without Restart
**Priority:** P1

**As an** admin, **I want to** reload the `scoring-criteria.json` framework data from disk without restarting the backend service, **so that** I can update question definitions, weights, or thresholds during an active deployment without disrupting ongoing assessments.

**Acceptance Criteria:**
- Only the `admin` role can trigger a framework reload.
- The reload is triggered via the `reloadFramework` GraphQL mutation.
- The backend reads the new `scoring-criteria.json` and replaces the in-memory `FrameworkData` via the `Arc<RwLock<FrameworkData>>` pattern.
- Concurrent requests in flight during the reload complete using the previous framework version.
- After reload, new requests use the updated framework.
- The reload is logged in the audit trail with: triggered by, timestamp, and new framework version.
- If the new JSON file is invalid, the reload is aborted and the previous version is retained; an error is returned to the caller.

---

### US-059 — View Current Framework Version
**Priority:** P2

**As a** facilitator or admin, **I want to** see the version of the framework currently loaded in the backend, **so that** I can confirm which version of the scoring criteria is active for ongoing assessments.

**Acceptance Criteria:**
- The framework version is exposed via the `health` query or a dedicated `frameworkInfo` query.
- The version string matches the `version` field in `scoring-criteria.json`.
- The framework version is displayed in the app footer and in all generated reports.

---

## Epic 17: Audit Trail

### US-060 — Automatic Audit Logging for All Mutations
**Priority:** P0

**As an** admin, **I want** all create, update, delete, and override actions on the platform to be automatically logged in a tamper-evident audit trail, **so that** I can investigate any data change and demonstrate compliance.

**Acceptance Criteria:**
- Every GraphQL mutation that modifies data creates a record in `audit_log` with: entity_type, entity_id, action (e.g., `customer.created`, `score.overridden`), actor_email, timestamp, and a JSONB `details` field with relevant before/after values.
- The audit log is append-only — no records can be deleted or updated.
- All authorization failures (403 responses) are also logged.
- Audit log records are created within the same database transaction as the mutation.

---

### US-061 — View Audit Log for an Entity
**Priority:** P1

**As an** admin, **I want to** view the audit log entries for a specific entity (customer, assessment, response, or score override), **so that** I can trace the full history of changes to that entity.

**Acceptance Criteria:**
- The `auditLog(entityType, entityId)` GraphQL query returns all log entries for the specified entity.
- Entries are sorted by timestamp descending (most recent first).
- Each entry shows: action, actor_email, timestamp, and details payload.
- Only `admin` role can query the audit log.
- The audit log query supports pagination (limit/offset).

---

### US-062 — Export Audit Log
**Priority:** P2

**As an** admin, **I want to** export the audit log for a given date range as a CSV or JSON file, **so that** I can deliver it to compliance or security teams upon request.

**Acceptance Criteria:**
- The export is triggered via a dedicated `exportAuditLog(from, to, format)` mutation.
- Supported formats: `csv`, `json`.
- The export file is stored in Azure Blob Storage and a pre-signed download URL is returned.
- Export records are themselves logged in the audit trail.

---

## Priority Summary

| Priority | Count | Description |
|----------|-------|-------------|
| P0 | 23 | Must-have for MVP — core assessment lifecycle, scoring, evidence, auth |
| P1 | 30 | Important — multi-area, comparison, business case, reports, dashboard |
| P2 | 9 | Nice-to-have — AI cost tracking, anonymization, golden path, audit export |

### P0 Stories (MVP)
US-001, US-002, US-004, US-005, US-006, US-013, US-014, US-015, US-016, US-020, US-022, US-023, US-025, US-029, US-030, US-031, US-033, US-034, US-036, US-037, US-039, US-042, US-054, US-060

### P1 Stories
US-003, US-007, US-008, US-010, US-011, US-012, US-017, US-018, US-019, US-021, US-024, US-026, US-027, US-028, US-032, US-035, US-038, US-040, US-041, US-043, US-044, US-045, US-046, US-047, US-048, US-049, US-050, US-051, US-055, US-056, US-057, US-058

### P2 Stories
US-009, US-052, US-053, US-059, US-062
