use async_graphql::{InputObject, SimpleObject};
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Health {
    pub status: String,
    pub timestamp: String,
    pub version: String,
    pub mode: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Customer {
    pub id: String,
    pub name: String,
    pub industry: String,
    pub region: String,
    pub account_manager: String,
    pub tshirt_size: String,
    pub total_developers: i32,
    pub contact_name: Option<String>,
    pub contact_email: Option<String>,
    pub account_team: Vec<String>,
    pub notes: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentSummary {
    pub id: String,
    pub customer_id: String,
    pub status: String,
    pub current_session: i32,
    pub overall_score: Option<f64>,
    pub overall_level: Option<String>,
    pub updated_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct SessionProgress {
    pub session: i32,
    pub name: String,
    pub status: String,
    pub scheduled_date: Option<String>,
    pub completed_date: Option<String>,
    pub notes: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentResponse {
    pub question_id: String,
    pub pillar: i32,
    pub capability: String,
    pub selected_level: f64,
    pub evidence: Option<String>,
    pub notes: Option<String>,
    pub answered_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct QuestionScore {
    pub question_id: String,
    pub weight: f64,
    pub selected_level: f64,
    pub weighted_score: f64,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CapabilityScore {
    pub id: String,
    pub name: String,
    pub weight: i32,
    pub score: f64,
    pub maturity_level: String,
    pub maturity_name: String,
    pub answered_questions: i32,
    pub total_questions: i32,
    pub question_scores: Vec<QuestionScore>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct PillarScore {
    pub pillar: i32,
    pub pillar_name: String,
    pub overall_score: f64,
    pub maturity_level: String,
    pub maturity_name: String,
    pub completion_pct: f64,
    pub capabilities: Vec<CapabilityScore>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentScores {
    pub pillar_scores: Vec<PillarScore>,
    pub overall_score: f64,
    pub overall_level: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Assessment {
    pub id: String,
    pub customer_id: Option<String>,
    pub engagement_id: Option<String>,
    pub version: String,
    pub status: String,
    pub scope: String,
    pub scope_name: Option<String>,
    pub total_developers: i32,
    pub current_session: i32,
    pub overall_score: Option<f64>,
    pub overall_level: Option<String>,
    pub pe_readiness_score: Option<f64>,
    pub pe_readiness_level: Option<String>,
    pub framework_version: String,
    pub created_at: String,
    pub updated_at: String,
    pub completed_at: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CapabilityReference {
    pub id: String,
    pub name: String,
    pub weight: i32,
    pub has_questions: bool,
    pub question_count: i32,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct PillarReference {
    pub pillar: i32,
    pub name: String,
    pub capabilities: Vec<CapabilityReference>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct StrategyImpact {
    pub pillar: String,
    pub capabilities: Vec<String>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Strategy {
    pub id: String,
    pub name: String,
    pub color: String,
    pub primary_pillars: Vec<String>,
    pub key_outcome: String,
    pub trigger_conditions: Vec<String>,
    pub capabilities_impacted: Vec<StrategyImpact>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct MaturityLevelEntry {
    pub id: String,
    pub name: String,
    pub description: String,
    pub ai_adoption: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CreateCustomerInput {
    pub name: String,
    pub industry: Option<String>,
    pub region: Option<String>,
    pub account_manager: Option<String>,
    pub tshirt_size: Option<String>,
    pub total_developers: Option<i32>,
    pub contact_name: Option<String>,
    pub contact_email: Option<String>,
    pub account_team: Option<Vec<String>>,
    pub notes: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CreateAssessmentInput {
    pub customer_id: String,
    pub version: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct UpdateSessionInput {
    pub session: i32,
    pub status: String,
    pub scheduled_date: Option<String>,
    pub completed_date: Option<String>,
    pub notes: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct UpdateCustomerInput {
    pub name: Option<String>,
    pub industry: Option<String>,
    pub region: Option<String>,
    pub account_manager: Option<String>,
    pub tshirt_size: Option<String>,
    pub total_developers: Option<i32>,
    pub contact_name: Option<String>,
    pub contact_email: Option<String>,
    pub account_team: Option<Vec<String>>,
    pub notes: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct UpdateAssessmentInput {
    pub status: Option<String>,
    pub notes: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct SubmitResponseInput {
    pub question_id: String,
    pub pillar: i32,
    pub capability: String,
    pub selected_level: f64,
    pub evidence: Option<String>,
    pub notes: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct QuestionReference {
    pub id: String,
    pub question: String,
    pub weight: f64,
    pub unit: String,
    pub kpi: String,
    pub evidence: String,
    pub pe: bool,
    pub levels: Vec<QuestionLevelEntry>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct QuestionLevelEntry {
    pub level: String,
    pub threshold: String,
    pub description: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct PeScores {
    pub overall_score: f64,
    pub maturity_level: String,
    pub maturity_name: String,
    pub answered_questions: i32,
    pub total_pe_questions: i32,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct GapItem {
    pub capability_id: String,
    pub capability_name: String,
    pub pillar: i32,
    pub current_score: f64,
    pub target_level: f64,
    pub gap: f64,
    pub capability_weight: i32,
    pub priority_score: f64,
    pub priority: String,
}

pub fn default_sessions() -> Vec<SessionProgress> {
    vec![
        SessionProgress { session: 1, name: "Executive Discovery".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
        SessionProgress { session: 2, name: "Developer Productivity (P1)".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
        SessionProgress { session: 3, name: "DevOps Lifecycle (P2)".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
        SessionProgress { session: 4, name: "Application Platform (P3)".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
        SessionProgress { session: 5, name: "Scoring & Gap Analysis".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
        SessionProgress { session: 6, name: "Roadmap & Next Steps".to_string(), status: "not-started".to_string(), scheduled_date: None, completed_date: None, notes: None },
    ]
}

pub fn now_iso() -> String {
    DateTime::<Utc>::from(std::time::SystemTime::now()).to_rfc3339()
}

// ── Engagement ──────────────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Engagement {
    pub id: String,
    pub customer_id: String,
    pub name: String,
    pub facilitator_id: String,
    pub status: String,
    pub language: String,
    pub started_at: Option<String>,
    pub target_completion: Option<String>,
    pub notes: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CreateEngagementInput {
    pub customer_id: String,
    pub name: String,
    pub facilitator_id: Option<String>,
    pub language: Option<String>,
    pub notes: Option<String>,
}

// ── Assessment V2 (with engagement) ─────────────────────

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CreateAssessmentV2Input {
    pub engagement_id: String,
    pub scope: String,
    pub scope_name: Option<String>,
    pub total_developers: Option<i32>,
    pub version: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct UpdateAssessmentStatusInput {
    pub status: String,
    pub reason: Option<String>,
}

// ── Audit Log ───────────────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AuditEntry {
    pub id: String,
    pub entity_type: String,
    pub entity_id: String,
    pub action: String,
    pub actor_email: String,
    pub actor_role: String,
    pub details: Option<serde_json::Value>,
    pub created_at: String,
}

// ── Capability Target ───────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CapabilityTarget {
    pub id: String,
    pub assessment_id: String,
    pub capability_id: String,
    pub target_level: f64,
    pub source: String,
    pub set_by: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct SetTargetInput {
    pub capability_id: String,
    pub target_level: f64,
    pub source: Option<String>,
}

// ── Score Override ──────────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ScoreOverride {
    pub id: String,
    pub assessment_id: String,
    pub question_id: String,
    pub original_level: f64,
    pub adjusted_level: f64,
    pub adjusted_by: String,
    pub adjusted_at: String,
    pub reason: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct SubmitOverrideInput {
    pub question_id: String,
    pub adjusted_level: f64,
    pub reason: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ReportOutput {
    pub format: String,
    pub filename: String,
    pub data_b64: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct GenerateReportInput {
    pub report_type: String,
    pub format: Option<String>,
}

// ── AI Readiness (FR-13) ────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ReadinessScores {
    pub ai_readiness_score: Option<f64>,
    pub human_readiness_score: Option<f64>,
    pub readiness_quadrant: Option<String>,
}

// ── Agent Maturity (FR-14) ──────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AgentMaturityAssessment {
    pub id: String,
    pub assessment_id: String,
    pub is_enabled: bool,
    pub sweet_spot_result: Option<String>,
    pub assessed_at: Option<String>,
    pub assessed_by: Option<String>,
    pub capability_scores: Vec<AgentCapabilityScore>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AgentCapabilityScore {
    pub id: String,
    pub capability: String,
    pub level: String,
    pub level_numeric: i32,
    pub notes: Option<String>,
}

// ── AI Provenance (NFR-11) ──────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AiOutputProvenance {
    pub id: String,
    pub assessment_id: Option<String>,
    pub output_type: String,
    pub model_id: String,
    pub prompt_hash: String,
    pub confidence_score: Option<f64>,
    pub human_review_status: String,
    pub reviewed_by: Option<String>,
    pub reviewed_at: Option<String>,
    pub output_included_in_report: bool,
    pub created_at: String,
}

// ── Assessment Comparison (FR-05) ───────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentComparison {
    pub id: String,
    pub baseline_assessment_id: String,
    pub retest_assessment_id: String,
    pub capability_id: String,
    pub baseline_score: f64,
    pub retest_score: f64,
    pub delta: f64,
    pub time_elapsed_months: Option<f64>,
    pub improvement_rate: Option<f64>,
    pub regressed: bool,
}

// ── Business Case (FR-12) ───────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct StrategyBusinessCase {
    pub id: String,
    pub assessment_id: String,
    pub strategy_id: String,
    pub case_type: String,
    pub estimated_roi: Option<String>,
    pub rationale: Option<String>,
    pub classified_by: Option<String>,
    pub classified_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ClassifyBusinessCaseInput {
    pub strategy_id: String,
    pub case_type: String,
    pub estimated_roi: Option<String>,
    pub rationale: Option<String>,
}

// ── ODM Mappings (FR-11) ────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct OdmMapping {
    pub id: String,
    pub capability_id: String,
    pub metric_type: String,
    pub metric_name: String,
    pub business_outcome: Option<String>,
    pub unit: Option<String>,
    pub source: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentOdmValue {
    pub id: String,
    pub assessment_id: String,
    pub odm_mapping_id: String,
    pub metric_name: String,
    pub measured_value: Option<String>,
    pub measured_unit: Option<String>,
    pub data_source: Option<String>,
    pub recorded_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct RecordOdmValueInput {
    pub odm_mapping_id: String,
    pub measured_value: String,
    pub measured_unit: Option<String>,
    pub data_source: Option<String>,
}

// ── Value Metrics (FR-15) ───────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentValueMetric {
    pub id: String,
    pub assessment_id: String,
    pub metric_category: String,
    pub metric_name: String,
    pub metric_value: Option<f64>,
    pub metric_unit: Option<String>,
    pub time_saved_hours_weekly: Option<f64>,
    pub value_created_hours_weekly: Option<f64>,
    pub data_source: Option<String>,
    pub recorded_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct RecordValueMetricInput {
    pub metric_category: String,
    pub metric_name: String,
    pub metric_value: Option<f64>,
    pub metric_unit: Option<String>,
    pub time_saved_hours_weekly: Option<f64>,
    pub value_created_hours_weekly: Option<f64>,
    pub data_source: Option<String>,
}

// ── Industry Benchmarks (FR-17) ─────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct IndustryBenchmark {
    pub id: String,
    pub metric_name: String,
    pub industry: Option<String>,
    pub percentile_25: Option<f64>,
    pub percentile_50: Option<f64>,
    pub percentile_75: Option<f64>,
    pub source: String,
    pub source_year: i32,
}

// ── Value Velocity (FR-19) ──────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AssessmentValueVelocity {
    pub id: String,
    pub assessment_id: String,
    pub baseline_assessment_id: Option<String>,
    pub adoption_phase: Option<String>,
    pub score_improvement: Option<f64>,
    pub business_impact_factor: Option<f64>,
    pub time_elapsed_months: Option<f64>,
    pub velocity_score: Option<f64>,
    pub velocity_pattern: Option<String>,
    pub calculated_at: String,
}

// ── Export Jobs (FR-10) ─────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ExportJob {
    pub id: String,
    pub requested_by: String,
    pub export_type: String,
    pub format: String,
    pub status: String,
    pub blob_path: Option<String>,
    pub error_message: Option<String>,
    pub requested_at: String,
    pub completed_at: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct RequestExportInput {
    pub export_type: String,
    pub format: String,
    pub scope_entity_type: Option<String>,
    pub scope_entity_id: Option<String>,
}

// ── KM Maturity (FR-18) ────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct KmMaturityAssessment {
    pub id: String,
    pub assessment_id: String,
    pub is_enabled: bool,
    pub overall_score: Option<f64>,
    pub overall_level: Option<String>,
    pub misalignment_flags: Option<String>,
    pub assessed_by: Option<String>,
    pub assessed_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct KmPillarScore {
    pub id: String,
    pub km_assessment_id: String,
    pub pillar: String,
    pub level: i32,
    pub level_name: String,
    pub notes: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct KmPillarInput {
    pub pillar: String,
    pub level: i32,
    pub level_name: String,
    pub notes: Option<String>,
}

// ── Metric Quality (FR-20) ─────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct MetricQualityScore {
    pub id: String,
    pub assessment_id: String,
    pub metric_id: String,
    pub metric_name: String,
    pub measurability: Option<i32>,
    pub correlation: Option<i32>,
    pub actionability: Option<i32>,
    pub cadence: Option<i32>,
    pub overall_quality: Option<f64>,
    pub flagged: bool,
    pub recommendation: Option<String>,
    pub scored_by: Option<String>,
    pub scored_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ScoreMetricQualityInput {
    pub metric_id: String,
    pub metric_name: String,
    pub measurability: i32,
    pub correlation: i32,
    pub actionability: i32,
    pub cadence: i32,
    pub recommendation: Option<String>,
}

// ── Notification (FR-04) ────────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct Notification {
    pub id: String,
    pub assessment_id: Option<String>,
    pub recipient_email: String,
    pub notification_type: String,
    pub status: String,
    pub message: Option<String>,
    pub scheduled_for: String,
    pub sent_at: Option<String>,
    pub created_at: String,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct CreateNotificationInput {
    pub assessment_id: Option<String>,
    pub recipient_email: String,
    pub notification_type: String,
    pub message: Option<String>,
    pub scheduled_for: String,
}

// ── Agent Maturity Inputs (FR-14) ───────────────────────

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct ScoreAgentCapabilityInput {
    pub capability: String,
    pub level: String,
    pub level_numeric: i32,
    pub notes: Option<String>,
}

// ── AI Cost Tracking (NFR-13) ────────────────────────────

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AiCostRecord {
    pub id: String,
    pub assessment_id: String,
    pub model_name: String,
    pub operation: String,
    pub input_tokens: i32,
    pub output_tokens: i32,
    pub cost_usd: f64,
    pub duration_ms: Option<i32>,
    pub metadata: Option<String>,
    pub created_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AiBudgetCap {
    pub id: String,
    pub customer_id: String,
    pub monthly_cap_usd: f64,
    pub current_month_usage: f64,
    pub alert_threshold_pct: i32,
    pub is_hard_cap: bool,
    pub updated_at: String,
}

#[derive(Clone, Serialize, Deserialize, SimpleObject)]
#[graphql(rename_fields = "camelCase")]
pub struct AiCostSummary {
    pub total_cost_usd: f64,
    pub total_input_tokens: i64,
    pub total_output_tokens: i64,
    pub record_count: i64,
    pub budget_cap: Option<AiBudgetCap>,
    pub budget_usage_pct: Option<f64>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct RecordAiCostInput {
    pub assessment_id: String,
    pub model_name: String,
    pub operation: String,
    pub input_tokens: i32,
    pub output_tokens: i32,
    pub cost_usd: f64,
    pub duration_ms: Option<i32>,
    pub metadata: Option<String>,
}

#[derive(InputObject)]
#[graphql(rename_fields = "camelCase")]
pub struct SetBudgetCapInput {
    pub customer_id: String,
    pub monthly_cap_usd: f64,
    pub alert_threshold_pct: Option<i32>,
    pub is_hard_cap: Option<bool>,
}
