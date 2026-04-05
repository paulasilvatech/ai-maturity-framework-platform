# AI Maturity Assessment Platform — GraphQL API Reference

> Complete API surface: 21 queries + 20 mutations + 2 REST endpoints. Covers current implementation and planned additions from SDD v2.2.0.

## Table of Contents

- [1. API Overview](#1-api-overview)
- [2. Authentication](#2-authentication)
- [3. Current Queries (11)](#3-current-queries)
- [4. Current Mutations (8)](#4-current-mutations)
- [5. Planned Queries (10)](#5-planned-queries)
- [6. Planned Mutations (12)](#6-planned-mutations)
- [7. REST Endpoints (2)](#7-rest-endpoints)
- [8. Type Definitions](#8-type-definitions)
- [9. Error Handling](#9-error-handling)

---

## 1. API Overview

| Aspect | Detail |
|--------|--------|
| **Endpoint** | `POST /graphql` (queries + mutations) |
| **Playground** | `GET /graphql` (GraphiQL in development mode) |
| **Framework** | async-graphql 7 (Rust, code-first) |
| **Auth** | Bearer token in `Authorization` header |
| **Content-Type** | `application/json` |

**Request format:**
```json
{
  "query": "query { health { status } }",
  "variables": {}
}
```

---

## 2. Authentication

All protected endpoints require `Authorization: Bearer <token>` header.

| Guard | Roles Allowed | Used By |
|-------|--------------|---------|
| `require_internal` | admin, facilitator, viewer | Read queries (customers, framework, assessments list) |
| `require_editor` | admin, facilitator | Create/update/delete mutations |
| `require_respondent` | admin, facilitator, assessment_lead, customer | Submit responses, upload evidence |
| `require_assessment_lead` | admin, facilitator, assessment_lead | Generate reports, view all progress |
| `require_score_visible` | Blocks customer + assessment_lead when session < 5 | Score/gap/PE queries |

In development mode (`APP_ENV=development`), all requests bypass auth with a hardcoded admin user.

---

## 3. Current Queries

### 3.1 health

No auth required. Returns server status.

```graphql
query {
  health {
    status        # "ok"
    timestamp     # ISO 8601
    version       # "0.1.0-rust"
    mode          # "development" | "production"
  }
}
```

### 3.2 customers

Auth: `require_internal`. Returns all customers ordered by `updated_at DESC`.

```graphql
query {
  customers {
    id name industry region contactName contactEmail
    accountTeam notes createdAt updatedAt
  }
}
```

### 3.3 customer(id)

Auth: `require_internal`. Returns single customer by UUID.

```graphql
query Customer($id: ID!) {
  customer(id: $id) {
    id name industry region contactName contactEmail
    accountTeam notes createdAt updatedAt
  }
}
```

### 3.4 assessments

Auth: `require_internal`. Returns summary list (no responses/scores payload).

```graphql
query {
  assessments {
    id customerId status currentSession
    overallScore overallLevel updatedAt
  }
}
```

### 3.5 assessment(id)

Auth: None (known gap — should require auth). Returns full assessment with sessions.

```graphql
query Assessment($id: ID!) {
  assessment(id: $id) {
    id customerId version status currentSession
    sessions { session name status scheduledDate completedDate notes }
    createdAt updatedAt completedAt
  }
}
```

### 3.6 assessmentScores(id)

Auth: None currently (will add `require_score_visible`). Returns computed or cached scores.

```graphql
query AssessmentScores($id: ID!) {
  assessmentScores(id: $id) {
    overallScore overallLevel
    pillarScores {
      pillar pillarName overallScore maturityLevel maturityName completionPct
      capabilities {
        id name weight score maturityLevel maturityName
        answeredQuestions totalQuestions
        questionScores { questionId weight selectedLevel weightedScore }
      }
    }
  }
}
```

### 3.7 assessmentResponses(id)

Auth: None currently. Returns raw responses for an assessment.

```graphql
query AssessmentResponses($id: ID!) {
  assessmentResponses(id: $id) {
    questionId pillar capability selectedLevel
    evidence notes answeredAt
  }
}
```

### 3.8 frameworkPillars

Auth: `require_internal`. Returns framework structure: pillars with capabilities.

```graphql
query {
  frameworkPillars {
    pillar name
    capabilities { id name weight hasQuestions questionCount }
  }
}
```

### 3.9 frameworkStrategies

Auth: `require_internal`. Returns 7 strategic motions (S1-S7).

```graphql
query {
  frameworkStrategies {
    id name color primaryPillars keyOutcome triggerConditions
    capabilitiesImpacted { pillar capabilities }
  }
}
```

### 3.10 maturityLevels

Auth: None. Returns L0-L4 definitions.

```graphql
query {
  maturityLevels {
    id name description aiAdoption
  }
}
```

### 3.11 frameworkQuestions(pillar, capability)

Auth: `require_internal`. Returns questions with levels, weights, KPIs.

```graphql
query FrameworkQuestions($pillar: Int!, $capability: String!) {
  frameworkQuestions(pillar: $pillar, capability: $capability) {
    id question weight unit kpi evidence pe
    levels { level threshold description }
  }
}
```

---

## 4. Current Mutations

### 4.1 createCustomer(input)

Auth: `require_editor`. Creates a new customer.

```graphql
mutation CreateCustomer($input: CreateCustomerInput!) {
  createCustomer(input: $input) {
    id name industry region contactName contactEmail
  }
}
# Variables: { "input": { "name": "Contoso", "industry": "Technology", "region": "Americas" } }
```

### 4.2 updateCustomer(id, input)

Auth: `require_editor`. Updates customer fields.

```graphql
mutation UpdateCustomer($id: ID!, $input: UpdateCustomerInput!) {
  updateCustomer(id: $id, input: $input) { id name }
}
```

### 4.3 deleteCustomer(id)

Auth: `require_editor`. Hard deletes customer (cascades to assessments).

```graphql
mutation DeleteCustomer($id: ID!) {
  deleteCustomer(id: $id)
}
```

### 4.4 createAssessment(input)

Auth: `require_editor`. Creates assessment with 6 default sessions.

```graphql
mutation CreateAssessment($input: CreateAssessmentInput!) {
  createAssessment(input: $input) {
    id customerId status currentSession createdAt
  }
}
# Variables: { "input": { "customerId": "uuid-here" } }
```

### 4.5 updateAssessment(id, input)

Auth: `require_editor`. Updates assessment status.

```graphql
mutation UpdateAssessment($id: ID!, $input: UpdateAssessmentInput!) {
  updateAssessment(id: $id, input: $input) { id status }
}
```

### 4.6 updateAssessmentSession(id, input)

Auth: `require_editor`. Updates a session's status/dates.

```graphql
mutation UpdateSession($id: ID!, $input: UpdateSessionInput!) {
  updateAssessmentSession(id: $id, input: $input) { id currentSession }
}
# Variables: { "input": { "session": 2, "status": "in-progress" } }
```

### 4.7 submitResponses(assessmentId, responses)

Auth: `require_editor`. Upserts responses by question_id. Does NOT trigger scoring.

```graphql
mutation SubmitResponses($assessmentId: ID!, $responses: [SubmitResponseInput!]!) {
  submitResponses(assessmentId: $assessmentId, responses: $responses) { id }
}
# Variables: { "assessmentId": "uuid", "responses": [
#   { "questionId": "P1-C1-Q1", "pillar": 1, "capability": "C1", "selectedLevel": 2.5, "evidence": "Dashboard shows 78% adoption" }
# ]}
```

### 4.8 calculateAssessmentScores(id)

Auth: `require_editor`. Computes and persists scores.

```graphql
mutation CalculateScores($id: ID!) {
  calculateAssessmentScores(id: $id) {
    overallScore overallLevel
    pillarScores { pillar pillarName overallScore maturityLevel }
  }
}
```

---

## 5. Planned Queries

> These queries will be added per the SDD v2.2.0 Technical Architecture (Section 9.5).

### 5.1 engagements(customerId)

Auth: `require_internal` | FR: A1

```graphql
query Engagements($customerId: ID!) {
  engagements(customerId: $customerId) {
    id customerId name status language facilitatorId
    startedAt targetCompletion notes createdAt
  }
}
```

### 5.2 engagement(id)

Auth: `require_internal` | FR: A1

```graphql
query Engagement($id: ID!) {
  engagement(id: $id) {
    id customerId name status language facilitatorId
    startedAt targetCompletion notes createdAt updatedAt
  }
}
```

### 5.3 assessmentAreas(engagementId)

Auth: `require_internal` | FR: A2

```graphql
query AssessmentAreas($engagementId: ID!) {
  assessmentAreas(engagementId: $engagementId) {
    id engagementId scope scopeName totalDevelopers
    status overallScore overallLevel
  }
}
```

### 5.4 consolidatedScores(engagementId)

Auth: `require_internal` | FR: FR-02

```graphql
query ConsolidatedScores($engagementId: ID!) {
  consolidatedScores(engagementId: $engagementId) {
    overallScore overallLevel
    pillarScores {
      pillar pillarName overallScore
      capabilities { id name score maturityLevel }
    }
  }
}
```

Returns developer-count-weighted average across all area assessments in the engagement.

### 5.5 peScores(assessmentId)

Auth: `require_score_visible` | FR: B5

```graphql
query PeScores($assessmentId: ID!) {
  peScores(assessmentId: $assessmentId) {
    overallScore maturityLevel
    perPillar { pillar score level }
    answeredQuestions totalPeQuestions
  }
}
```

### 5.6 gapPrioritization(assessmentId)

Auth: `require_score_visible` | FR: B6

```graphql
query GapPrioritization($assessmentId: ID!) {
  gapPrioritization(assessmentId: $assessmentId) {
    capability capabilityName pillar
    currentScore targetLevel gap capWeight
    priorityScore priority  # "P0" | "P1" | "P2" | "P3"
  }
}
```

Sorted by `priorityScore` descending. Capabilities where current >= target excluded.

### 5.7 capabilityTargets(assessmentId)

Auth: `require_internal` | FR: B7

```graphql
query CapabilityTargets($assessmentId: ID!) {
  capabilityTargets(assessmentId: $assessmentId) {
    id assessmentId capabilityId targetLevel source setBy
  }
}
```

### 5.8 scoreOverrides(assessmentId)

Auth: `require_internal` | FR: C9

```graphql
query ScoreOverrides($assessmentId: ID!) {
  scoreOverrides(assessmentId: $assessmentId) {
    id questionId originalLevel adjustedLevel
    adjustedBy adjustedAt reason
  }
}
```

### 5.9 evidenceItems(assessmentId, questionId)

Auth: `require_respondent` | FR: D11

```graphql
query EvidenceItems($assessmentId: ID!, $questionId: String!) {
  evidenceItems(assessmentId: $assessmentId, questionId: $questionId) {
    id evidenceType content blobPath filename
    sizeBytes mimeType uploadedBy createdAt
  }
}
```

### 5.10 auditLog(entityType, entityId)

Auth: `require_internal` | FR: FR-06

```graphql
query AuditLog($entityType: String!, $entityId: ID!) {
  auditLog(entityType: $entityType, entityId: $entityId) {
    id action actorEmail actorRole details createdAt
  }
}
```

---

## 6. Planned Mutations

### 6.1 createEngagement(input)

Auth: `require_editor` | FR: A1

```graphql
mutation CreateEngagement($input: CreateEngagementInput!) {
  createEngagement(input: $input) {
    id customerId name status language facilitatorId
  }
}
# Variables: { "input": { "customerId": "uuid", "name": "AI Assessment Q1 FY26", "language": "pt-br" } }
```

### 6.2 createAssessmentV2(input)

Auth: `require_editor` | FR: A1, A2

```graphql
mutation CreateAssessmentV2($input: CreateAssessmentV2Input!) {
  createAssessmentV2(input: $input) {
    id engagementId scope scopeName totalDevelopers status
  }
}
# Variables: { "input": { "engagementId": "uuid", "scope": "team", "scopeName": "Platform Team", "totalDevelopers": 50 } }
```

### 6.3 updateAssessmentStatus(id, status, reason)

Auth: `require_editor` | FR: FR-01

```graphql
mutation UpdateStatus($id: ID!, $status: String!, $reason: String) {
  updateAssessmentStatus(id: $id, status: $status, reason: $reason) {
    id status reopenedAt reopenedBy
  }
}
```

Enforces state machine transitions. `reason` required when status = "reopened".

### 6.4 setCapabilityTarget(assessmentId, input)

Auth: `require_editor` | FR: B7

```graphql
mutation SetTarget($assessmentId: ID!, $input: SetTargetInput!) {
  setCapabilityTarget(assessmentId: $assessmentId, input: $input) {
    id capabilityId targetLevel source
  }
}
# Variables: { "input": { "capabilityId": "C1", "targetLevel": 4.0, "source": "manual" } }
```

### 6.5 submitOverride(assessmentId, input)

Auth: `require_editor` | FR: C9

```graphql
mutation Override($assessmentId: ID!, $input: SubmitOverrideInput!) {
  submitOverride(assessmentId: $assessmentId, input: $input) {
    id questionId originalLevel adjustedLevel reason adjustedBy adjustedAt
  }
}
# Variables: { "input": { "questionId": "P1-C1-Q3", "adjustedLevel": 3.0, "reason": "Additional evidence presented in session" } }
```

Automatically: reads original level, records override in `score_overrides`, updates response, recalculates scores.

### 6.6 addEvidenceText(assessmentId, questionId, text)

Auth: `require_respondent` | FR: D12

```graphql
mutation AddEvidenceText($assessmentId: ID!, $questionId: String!, $text: String!) {
  addEvidenceText(assessmentId: $assessmentId, questionId: $questionId, text: $text) {
    id evidenceType content createdAt
  }
}
```

### 6.7 addEvidenceLink(assessmentId, questionId, url, title)

Auth: `require_respondent` | FR: D12

```graphql
mutation AddEvidenceLink($assessmentId: ID!, $questionId: String!, $url: String!, $title: String) {
  addEvidenceLink(assessmentId: $assessmentId, questionId: $questionId, url: $url, title: $title) {
    id evidenceType content createdAt
  }
}
```

### 6.8 uploadEvidenceFile(assessmentId, questionId, file)

Auth: `require_respondent` | FR: D11

```graphql
mutation UploadEvidence($assessmentId: ID!, $questionId: String!, $file: Upload!) {
  uploadEvidenceFile(assessmentId: $assessmentId, questionId: $questionId, file: $file) {
    id filename sizeBytes mimeType blobPath createdAt
  }
}
```

Validates: 25MB max, 5 files/question limit, MIME type whitelist. Uploads to Azure Blob / Azurite.

### 6.9 deleteEvidence(evidenceId)

Auth: `require_respondent` | FR: D11

```graphql
mutation DeleteEvidence($evidenceId: ID!) {
  deleteEvidence(evidenceId: $evidenceId)
}
```

Deletes both the database record and the blob storage file.

### 6.10 generateReport(assessmentId, reportType, format)

Auth: `require_assessment_lead` | FR: FR-03

```graphql
mutation GenerateReport($assessmentId: ID!, $reportType: String!, $format: String!) {
  generateReport(assessmentId: $assessmentId, reportType: $reportType, format: $format) {
    id reportType format language blobPath status generatedAt
  }
}
# reportType: "score_justification" | "gap_analysis" | "roadmap" | "executive_summary" | "board_report"
# format: "pdf" | "docx" | "pptx"
```

Internally calls Python Report Service (`POST http://report-service:3002/generate/*`). Stores result in Blob Storage and tracks in `generated_reports` table.

### 6.11 classifyBusinessCase(assessmentId, strategyId, input)

Auth: `require_editor` | FR: FR-12

```graphql
mutation ClassifyBusinessCase($assessmentId: ID!, $strategyId: String!, $input: BusinessCaseInput!) {
  classifyBusinessCase(assessmentId: $assessmentId, strategyId: $strategyId, input: $input) {
    id strategyId caseType estimatedRoi rationale
  }
}
# caseType: "defend" | "extend" | "upend"
```

### 6.12 reloadFramework

Auth: `require_editor` (admin only in practice) | FR: F16

```graphql
mutation {
  reloadFramework
}
```

Reloads `scoring-criteria.json` from disk without server restart. Returns `true` on success.

---

## 7. REST Endpoints

### 7.1 POST /admin/reload-framework

Alternative to the GraphQL mutation. Direct HTTP endpoint for admin tools.

```bash
curl -X POST http://localhost:3001/admin/reload-framework \
  -H "Authorization: Bearer <token>"
```

Response:
```json
{ "reloaded": true, "timestamp": "2026-04-03T...", "questions": 171, "capabilities": 28 }
```

### 7.2 GET /health

No auth required. Expanded health check.

```bash
curl http://localhost:3001/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-04-03T...",
  "version": "0.1.0-rust",
  "mode": "development",
  "checks": {
    "database": "ok",
    "framework": "loaded (171 questions)",
    "blob_storage": "ok",
    "report_service": "ok"
  }
}
```

---

## 8. Type Definitions

### Output Types

| Type | Key Fields | Used By |
|------|-----------|---------|
| `Health` | status, timestamp, version, mode | health query |
| `Customer` | id, name, industry, region, contactName, contactEmail, accountTeam | customers, customer |
| `Assessment` | id, customerId, engagementId, status, scope, scopeName, currentSession, overallScore | assessment, assessments |
| `AssessmentSummary` | id, customerId, status, currentSession, overallScore, overallLevel | assessments list |
| `SessionProgress` | session, name, status, scheduledDate, completedDate | assessment.sessions |
| `AssessmentResponse` | questionId, pillar, capability, selectedLevel (f64), evidence, notes | assessmentResponses |
| `AssessmentScores` | pillarScores[], overallScore, overallLevel | assessmentScores, consolidatedScores |
| `PillarScore` | pillar, pillarName, overallScore, maturityLevel, completionPct, capabilities[] | within AssessmentScores |
| `CapabilityScore` | id, name, weight, score, maturityLevel, answeredQuestions, questionScores[] | within PillarScore |
| `QuestionScore` | questionId, weight, selectedLevel, weightedScore | within CapabilityScore |
| `Engagement` | id, customerId, name, status, language, facilitatorId, startedAt | engagements, engagement |
| `PeScores` | overallScore, maturityLevel, perPillar[], answeredQuestions | peScores |
| `GapItem` | capability, capabilityName, pillar, currentScore, targetLevel, gap, priorityScore, priority | gapPrioritization |
| `CapabilityTarget` | id, assessmentId, capabilityId, targetLevel, source | capabilityTargets |
| `ScoreOverride` | id, questionId, originalLevel, adjustedLevel, adjustedBy, adjustedAt, reason | scoreOverrides |
| `EvidenceItem` | id, evidenceType, content, blobPath, filename, sizeBytes, mimeType | evidenceItems |
| `ReportOutput` | id, reportType, format, language, blobPath, status, generatedAt | generateReport |
| `Strategy` | id, name, color, primaryPillars, keyOutcome, triggerConditions, capabilitiesImpacted | frameworkStrategies |

### Input Types

| Type | Fields | Used By |
|------|--------|---------|
| `CreateCustomerInput` | name, industry?, region?, contactName?, contactEmail? | createCustomer |
| `UpdateCustomerInput` | name?, industry?, region?, contactName?, contactEmail? | updateCustomer |
| `CreateAssessmentInput` | customerId, version? | createAssessment |
| `CreateAssessmentV2Input` | engagementId, scope, scopeName, totalDevelopers, version? | createAssessmentV2 |
| `CreateEngagementInput` | customerId, name, language?, facilitatorId? | createEngagement |
| `UpdateAssessmentInput` | status?, notes? | updateAssessment |
| `UpdateSessionInput` | session, status, scheduledDate?, completedDate?, notes? | updateAssessmentSession |
| `SubmitResponseInput` | questionId, pillar, capability, selectedLevel (f64), evidence?, notes? | submitResponses |
| `SetTargetInput` | capabilityId, targetLevel, source | setCapabilityTarget |
| `SubmitOverrideInput` | questionId, adjustedLevel, reason | submitOverride |
| `BusinessCaseInput` | caseType, estimatedRoi?, rationale? | classifyBusinessCase |

---

## 9. Error Handling

GraphQL errors are returned as:

```json
{
  "data": null,
  "errors": [
    {
      "message": "Forbidden: scores are locked until Session 5",
      "locations": [{ "line": 2, "column": 3 }],
      "path": ["assessmentScores"]
    }
  ]
}
```

| Error | HTTP Status | Cause |
|-------|------------|-------|
| "Forbidden: {role} role required" | 200 (GraphQL error) | Insufficient role for operation |
| "Scores are locked until Session 5" | 200 (GraphQL error) | Customer/assessment_lead before S5 |
| "Assessment not found" | 200 (GraphQL error) | Invalid assessment ID |
| "File too large (max 25MB)" | 200 (GraphQL error) | Evidence upload exceeds limit |
| "Maximum 5 files per question" | 200 (GraphQL error) | Evidence count limit reached |
| "Invalid status transition" | 200 (GraphQL error) | FR-01 state machine violation |
| "Report service unavailable" | 200 (GraphQL error) | Python service down (graceful degradation) |
