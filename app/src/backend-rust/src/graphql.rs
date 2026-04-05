use std::sync::Arc;

use async_graphql::{Context, EmptySubscription, Object, Result, Schema, SimpleObject};
use base64::Engine;
use sqlx::PgPool;

use crate::auth::{require_editor, require_internal, require_score_visible, AuthUser};
use crate::config::AppConfig;
use crate::db;
use crate::framework::FrameworkData;
use crate::models::{
    AiCostRecord, AiCostSummary, AiOutputProvenance, Assessment,
    AssessmentComparison, AssessmentOdmValue, AssessmentResponse, AssessmentScores,
    AssessmentSummary, AssessmentValueMetric, AssessmentValueVelocity, AuditEntry,
    CapabilityTarget, ClassifyBusinessCaseInput, CreateAssessmentInput, CreateAssessmentV2Input,
    CreateCustomerInput, CreateEngagementInput, CreateNotificationInput, Customer, Engagement,
    ExportJob, GapItem, GenerateReportInput, Health, IndustryBenchmark, KmMaturityAssessment,
    KmPillarInput, KmPillarScore, MaturityLevelEntry, MetricQualityScore, Notification, OdmMapping,
    PeScores, PillarReference, QuestionReference, ReadinessScores, RecordAiCostInput,
    RecordOdmValueInput, RecordValueMetricInput, ReportOutput, RequestExportInput,
    ScoreAgentCapabilityInput, ScoreMetricQualityInput, ScoreOverride, SetBudgetCapInput,
    SetTargetInput, Strategy, StrategyBusinessCase, SubmitOverrideInput, SubmitResponseInput,
    UpdateAssessmentInput, UpdateAssessmentStatusInput, UpdateCustomerInput, UpdateSessionInput,
};
use crate::scoring;

pub type AppSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;
pub type AppSchemaBuilder = async_graphql::SchemaBuilder<QueryRoot, MutationRoot, EmptySubscription>;

pub fn build_schema_builder(pool: PgPool, framework: Arc<FrameworkData>, config: AppConfig) -> AppSchemaBuilder {
    Schema::build(QueryRoot, MutationRoot, EmptySubscription)
        .data(pool)
        .data(framework)
        .data(config)
}

pub fn build_schema(pool: PgPool, framework: Arc<FrameworkData>, config: AppConfig) -> AppSchema {
    build_schema_builder(pool, framework, config).finish()
}

pub struct QueryRoot;

#[Object]
impl QueryRoot {
    async fn health(&self, ctx: &Context<'_>) -> Result<Health> {
        let config = ctx.data::<AppConfig>()?;
        Ok(Health {
            status: "ok".to_string(),
            timestamp: crate::models::now_iso(),
            version: "0.1.0-rust".to_string(),
            mode: config.app_env.clone(),
        })
    }

    async fn customers(&self, ctx: &Context<'_>, search: Option<String>) -> Result<Vec<Customer>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_customers(pool, search.as_deref()).await?)
    }

    async fn customer(&self, ctx: &Context<'_>, id: String) -> Result<Option<Customer>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_customer(pool, &id).await?)
    }

    async fn assessments(&self, ctx: &Context<'_>, status: Option<String>) -> Result<Vec<AssessmentSummary>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_assessments(pool, status.as_deref()).await?)
    }

    async fn assessment(&self, ctx: &Context<'_>, id: String) -> Result<Option<Assessment>> {
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_assessment(pool, &id).await?)
    }

    async fn assessment_scores(&self, ctx: &Context<'_>, id: String) -> Result<AssessmentScores> {
        let pool = ctx.data::<PgPool>()?;
        let user = ctx.data::<AuthUser>()?;
        let current_session = db::get_current_session(pool, &id).await.unwrap_or(1);
        require_score_visible(user, current_session)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        let assessment = db::get_assessment(pool, &id).await?;

        let Some(_assessment) = assessment else {
            return Ok(AssessmentScores {
                pillar_scores: Vec::new(),
                overall_score: 0.0,
                overall_level: "L0".to_string(),
            });
        };

        // Check Redis cache first (if available)
        let cache_key = format!("scores:{}", id);
        if let Ok(redis) = ctx.data::<redis::aio::ConnectionManager>() {
            let mut redis = redis.clone();
            if let Ok(cached) = redis::cmd("GET")
                .arg(&cache_key)
                .query_async::<String>(&mut redis)
                .await
            {
                if let Ok(scores) = serde_json::from_str::<AssessmentScores>(&cached) {
                    tracing::debug!("Cache hit for scores:{}", id);
                    return Ok(scores);
                }
            }
        }

        // Calculate from responses
        let responses = db::get_assessment_responses(pool, &id).await.unwrap_or_default();
        let scores = scoring::calculate_scores(&responses, framework);

        // Cache for 5 minutes (if Redis available)
        if let Ok(redis) = ctx.data::<redis::aio::ConnectionManager>() {
            let mut redis = redis.clone();
            if let Ok(json) = serde_json::to_string(&scores) {
                let _ = redis::cmd("SET")
                    .arg(&cache_key)
                    .arg(json)
                    .arg("EX")
                    .arg(300)
                    .query_async::<()>(&mut redis)
                    .await;
            }
        }

        Ok(scores)
    }

    async fn framework_pillars(&self, ctx: &Context<'_>) -> Result<Vec<PillarReference>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        Ok(framework.pillar_references())
    }

    async fn framework_strategies(&self, ctx: &Context<'_>) -> Result<Vec<Strategy>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        Ok(framework.strategies())
    }

    async fn maturity_levels(&self, ctx: &Context<'_>) -> Result<Vec<MaturityLevelEntry>> {
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        Ok(framework.maturity_levels())
    }

    async fn framework_questions(
        &self,
        ctx: &Context<'_>,
        pillar: i32,
        capability: String,
    ) -> Result<Vec<QuestionReference>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        Ok(framework.capability_questions(pillar, &capability))
    }

    async fn assessment_responses(&self, ctx: &Context<'_>, id: String) -> Result<Vec<AssessmentResponse>> {
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_assessment_responses(pool, &id).await?)
    }

    async fn engagements(&self, ctx: &Context<'_>, customer_id: String) -> Result<Vec<Engagement>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_engagements(pool, &customer_id).await?)
    }

    async fn engagement(&self, ctx: &Context<'_>, id: String) -> Result<Option<Engagement>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_engagement(pool, &id).await?)
    }

    async fn audit_log(&self, ctx: &Context<'_>, entity_type: String, entity_id: String) -> Result<Vec<AuditEntry>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_audit_log(pool, &entity_type, &entity_id).await?)
    }

    async fn capability_targets(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<CapabilityTarget>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_capability_targets(pool, &assessment_id).await?)
    }

    async fn score_overrides(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<ScoreOverride>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_score_overrides(pool, &assessment_id).await?)
    }

    async fn assessment_areas(&self, ctx: &Context<'_>, engagement_id: String) -> Result<Vec<Assessment>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_assessments_by_engagement(pool, &engagement_id).await?)
    }

    async fn consolidated_scores(&self, ctx: &Context<'_>, engagement_id: String) -> Result<AssessmentScores> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;

        let assessments = db::list_assessments_by_engagement(pool, &engagement_id).await?;
        let mut area_results = Vec::new();

        for assessment in &assessments {
            let responses = db::get_assessment_responses(pool, &assessment.id).await?;
            let scores = scoring::calculate_scores(&responses, framework);
            area_results.push((scores, assessment.total_developers));
        }

        Ok(scoring::calculate_consolidated_scores(&area_results, framework))
    }

    async fn pe_scores(&self, ctx: &Context<'_>, assessment_id: String) -> Result<PeScores> {
        let user = ctx.data::<AuthUser>()?;
        let pool = ctx.data::<PgPool>()?;
        let current_session = db::get_current_session(pool, &assessment_id).await.unwrap_or(1);
        require_score_visible(user, current_session)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        let responses = db::get_assessment_responses(pool, &assessment_id).await?;
        Ok(scoring::calculate_pe_scores(&responses, framework))
    }

    async fn gap_prioritization(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<GapItem>> {
        let user = ctx.data::<AuthUser>()?;
        let pool = ctx.data::<PgPool>()?;
        let current_session = db::get_current_session(pool, &assessment_id).await.unwrap_or(1);
        require_score_visible(user, current_session)?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;
        let responses = db::get_assessment_responses(pool, &assessment_id).await?;
        let scores = scoring::calculate_scores(&responses, framework);
        let targets_rows = db::list_capability_targets(pool, &assessment_id).await?;
        let targets: Vec<(String, f64)> = targets_rows.iter().map(|t| (t.capability_id.clone(), t.target_level)).collect();
        Ok(scoring::calculate_gap_priorities(&scores, &targets, framework))
    }

    async fn readiness_scores(&self, ctx: &Context<'_>, assessment_id: String) -> Result<ReadinessScores> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_readiness_scores(pool, &assessment_id).await?)
    }

    async fn ai_provenance(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<AiOutputProvenance>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_ai_provenance(pool, &assessment_id).await?)
    }

    async fn assessment_comparison(
        &self, ctx: &Context<'_>,
        baseline_id: String, retest_id: String,
    ) -> Result<Vec<AssessmentComparison>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::compute_comparison(pool, &baseline_id, &retest_id).await?)
    }

    async fn business_cases(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<StrategyBusinessCase>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_business_cases(pool, &assessment_id).await?)
    }

    // ── FR-11: ODM Mappings ─────────────────────────────
    async fn odm_mappings(&self, ctx: &Context<'_>, capability_id: Option<String>) -> Result<Vec<OdmMapping>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_odm_mappings(pool, capability_id.as_deref()).await?)
    }

    async fn odm_values(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<AssessmentOdmValue>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_odm_values(pool, &assessment_id).await?)
    }

    // ── FR-15: Value Metrics ────────────────────────────
    async fn value_metrics(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<AssessmentValueMetric>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_value_metrics(pool, &assessment_id).await?)
    }

    // ── FR-17: Industry Benchmarks ──────────────────────
    async fn industry_benchmarks(&self, ctx: &Context<'_>, industry: Option<String>) -> Result<Vec<IndustryBenchmark>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_benchmarks(pool, industry.as_deref()).await?)
    }

    // ── FR-19: Value Velocity ───────────────────────────
    async fn value_velocity(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Option<AssessmentValueVelocity>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_velocity(pool, &assessment_id).await?)
    }

    // ── FR-10: Export Jobs ──────────────────────────────
    async fn export_jobs(&self, ctx: &Context<'_>) -> Result<Vec<ExportJob>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_export_jobs(pool, &user.email).await?)
    }

    // ── FR-18: KM Maturity ──────────────────────────────
    async fn km_assessment(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Option<KmMaturityAssessment>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_km_assessment(pool, &assessment_id).await?)
    }

    async fn km_pillar_scores(&self, ctx: &Context<'_>, km_assessment_id: String) -> Result<Vec<KmPillarScore>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::get_km_pillar_scores(pool, &km_assessment_id).await?)
    }

    // ── FR-20: Metric Quality ───────────────────────────
    async fn metric_quality_scores(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<MetricQualityScore>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_metric_quality_scores(pool, &assessment_id).await?)
    }

    // ── FR-04: Notifications ────────────────────────────
    async fn notifications(&self, ctx: &Context<'_>) -> Result<Vec<Notification>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::list_notifications(pool, &user.email).await?)
    }

    // ── FR-14: Agent Assessment ─────────────────────────
    async fn agent_assessment(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Option<AgentAssessmentResult>> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        match db::get_agent_assessment(pool, &assessment_id).await? {
            Some((id, enabled, sweet_spot)) => {
                let scores = db::get_agent_scores(pool, &id).await?;
                let capability_scores: Vec<AgentCapabilityResult> = scores.into_iter().map(|(cap, level, num, notes)| {
                    AgentCapabilityResult { capability: cap, level, level_numeric: num, notes }
                }).collect();
                Ok(Some(AgentAssessmentResult { id, is_enabled: enabled, sweet_spot_result: sweet_spot, capability_scores }))
            }
            None => Ok(None),
        }
    }

    // ── NFR-13: AI Cost Records ─────────────────────────
    async fn ai_cost_records(&self, ctx: &Context<'_>, assessment_id: String) -> Result<Vec<AiCostRecord>> {
        let user = ctx.data::<AuthUser>()?;
        let pool = ctx.data::<PgPool>()?;
        let current_session = db::get_current_session(pool, &assessment_id).await.unwrap_or(1);
        require_score_visible(user, current_session)?;
        let records = db::get_ai_cost_records(pool, &assessment_id).await?;
        Ok(records)
    }

    async fn ai_cost_summary(&self, ctx: &Context<'_>, assessment_id: String, customer_id: String) -> Result<AiCostSummary> {
        let user = ctx.data::<AuthUser>()?;
        let pool = ctx.data::<PgPool>()?;
        let current_session = db::get_current_session(pool, &assessment_id).await.unwrap_or(1);
        require_score_visible(user, current_session)?;
        let summary = db::get_ai_cost_summary(pool, &assessment_id, &customer_id).await?;
        Ok(summary)
    }
}

// Helper types for agent assessment query
#[derive(SimpleObject)]
#[graphql(rename_fields = "camelCase")]
struct AgentAssessmentResult {
    id: String,
    is_enabled: bool,
    sweet_spot_result: Option<String>,
    capability_scores: Vec<AgentCapabilityResult>,
}

#[derive(SimpleObject)]
#[graphql(rename_fields = "camelCase")]
struct AgentCapabilityResult {
    capability: String,
    level: String,
    level_numeric: i32,
    notes: Option<String>,
}

pub struct MutationRoot;

#[Object]
impl MutationRoot {
    async fn create_customer(&self, ctx: &Context<'_>, input: CreateCustomerInput) -> Result<Customer> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::create_customer(pool, &input).await?)
    }

    async fn create_assessment(&self, ctx: &Context<'_>, input: CreateAssessmentInput) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::create_assessment(pool, &input).await?)
    }

    async fn update_assessment_session(
        &self,
        ctx: &Context<'_>,
        id: String,
        input: UpdateSessionInput,
    ) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let assessment = db::update_assessment_session(pool, &id, &input).await?;
        assessment.ok_or_else(|| "Assessment not found".into())
    }

    async fn update_customer(
        &self,
        ctx: &Context<'_>,
        id: String,
        input: UpdateCustomerInput,
    ) -> Result<Customer> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let customer = db::update_customer(pool, &id, &input).await?;
        customer.ok_or_else(|| "Customer not found".into())
    }

    async fn delete_customer(&self, ctx: &Context<'_>, id: String) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        Ok(db::delete_customer(pool, &id).await?)
    }

    async fn update_assessment(
        &self,
        ctx: &Context<'_>,
        id: String,
        input: UpdateAssessmentInput,
    ) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let assessment = db::update_assessment(pool, &id, &input).await?;
        assessment.ok_or_else(|| "Assessment not found".into())
    }

    async fn submit_responses(
        &self,
        ctx: &Context<'_>,
        assessment_id: String,
        responses: Vec<SubmitResponseInput>,
    ) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let assessment = db::submit_responses(pool, &assessment_id, &responses).await?;

        // Invalidate cached scores since responses changed
        invalidate_score_cache(ctx, &assessment_id).await;

        assessment.ok_or_else(|| "Assessment not found".into())
    }

    async fn calculate_assessment_scores(&self, ctx: &Context<'_>, id: String) -> Result<AssessmentScores> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;

        let assessment = db::get_assessment(pool, &id).await?;
        let Some(_assessment) = assessment else {
            return Err("Assessment not found".into());
        };

        let responses = db::get_assessment_responses(pool, &id).await.unwrap_or_default();
        let scores = scoring::calculate_scores(&responses, framework);
        db::save_assessment_scores(
            pool,
            &id,
            &scores.pillar_scores,
            scores.overall_score,
            &scores.overall_level,
        )
        .await?;

        // Calculate and persist readiness scores (FR-13)
        let (ai_readiness, human_readiness, quadrant) = scoring::calculate_readiness_scores(&scores);
        db::update_readiness_scores(pool, &id, ai_readiness, human_readiness, &quadrant).await?;

        // Invalidate Redis cache
        invalidate_score_cache(ctx, &id).await;

        Ok(scores)
    }

    async fn create_engagement(&self, ctx: &Context<'_>, input: CreateEngagementInput) -> Result<Engagement> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let engagement = db::create_engagement(pool, &input).await?;
        db::insert_audit_log(pool, "engagement", &engagement.id, "created", &user.email, user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"), None).await?;
        Ok(engagement)
    }

    async fn create_assessment_v2(&self, ctx: &Context<'_>, input: CreateAssessmentV2Input) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let assessment = db::create_assessment_v2(pool, &input).await?;
        db::insert_audit_log(pool, "assessment", &assessment.id, "created", &user.email, user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"), None).await?;
        Ok(assessment)
    }

    async fn update_assessment_status(
        &self,
        ctx: &Context<'_>,
        id: String,
        input: UpdateAssessmentStatusInput,
    ) -> Result<Assessment> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let assessment = db::update_assessment_status(pool, &id, &input.status, input.reason.as_deref(), Some(&user.email)).await?;
        db::insert_audit_log(
            pool, "assessment", &id, "status_change", &user.email,
            user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"),
            Some(serde_json::json!({ "new_status": &input.status, "reason": &input.reason })),
        ).await?;
        Ok(assessment)
    }

    async fn set_capability_target(&self, ctx: &Context<'_>, assessment_id: String, input: SetTargetInput) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        db::set_capability_target(pool, &assessment_id, &input.capability_id, input.target_level, input.source.as_deref().unwrap_or("manual"), Some(&user.email)).await?;
        Ok(true)
    }

    async fn submit_override(&self, ctx: &Context<'_>, assessment_id: String, input: SubmitOverrideInput) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        db::submit_score_override(pool, &assessment_id, &input.question_id, input.adjusted_level, &input.reason, &user.email).await?;
        db::insert_audit_log(pool, "assessment", &assessment_id, "score_override", &user.email, user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"),
            Some(serde_json::json!({ "question_id": input.question_id, "adjusted_level": input.adjusted_level, "reason": input.reason }))).await?;

        // Invalidate cached scores since override changed
        invalidate_score_cache(ctx, &assessment_id).await;

        Ok(true)
    }

    async fn generate_report(
        &self,
        ctx: &Context<'_>,
        assessment_id: String,
        input: GenerateReportInput,
    ) -> Result<ReportOutput> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let config = ctx.data::<AppConfig>()?;
        let framework = ctx.data::<Arc<FrameworkData>>()?;

        // Load assessment + customer data
        let assessment = db::get_assessment(pool, &assessment_id).await?
            .ok_or_else(|| async_graphql::Error::new("Assessment not found"))?;

        let customer_name = if let Some(ref cid) = assessment.customer_id {
            db::get_customer(pool, cid).await?.map(|c| c.name).unwrap_or_default()
        } else { String::new() };

        let engagement_name = if let Some(ref eid) = assessment.engagement_id {
            db::get_engagement(pool, eid).await?.map(|e| e.name).unwrap_or_default()
        } else { String::new() };

        // Calculate scores + gaps
        let responses = db::get_assessment_responses(pool, &assessment_id).await?;
        let scores = scoring::calculate_scores(&responses, framework);
        let targets = db::list_capability_targets(pool, &assessment_id).await?;
        let target_pairs: Vec<(String, f64)> = targets.iter().map(|t| (t.capability_id.clone(), t.target_level)).collect();
        let gaps = scoring::calculate_gap_priorities(&scores, &target_pairs, framework);
        let overrides = db::list_score_overrides(pool, &assessment_id).await?;

        // Call Python report service
        let client = reqwest::Client::new();
        let report_url = format!("{}/generate/report", config.report_service_url);

        let payload = serde_json::json!({
            "assessment_id": assessment_id,
            "customer_name": customer_name,
            "engagement_name": engagement_name,
            "language": "en",
            "report_type": input.report_type,
            "overall_score": scores.overall_score,
            "overall_level": scores.overall_level,
            "pillar_scores": scores.pillar_scores.iter().map(|ps| serde_json::json!({
                "pillar": ps.pillar,
                "pillar_name": ps.pillar_name,
                "overall_score": ps.overall_score,
                "maturity_level": ps.maturity_level,
                "capabilities": ps.capabilities.iter().map(|c| serde_json::json!({
                    "id": c.id, "name": c.name, "score": c.score, "level": c.maturity_level, "weight": c.weight
                })).collect::<Vec<_>>()
            })).collect::<Vec<_>>(),
            "gaps": gaps.iter().map(|g| serde_json::json!({
                "capability_id": g.capability_id, "capability_name": g.capability_name,
                "pillar": g.pillar, "current_score": g.current_score,
                "target_level": g.target_level, "gap": g.gap, "priority": g.priority
            })).collect::<Vec<_>>(),
            "overrides": overrides.iter().map(|o| serde_json::json!({
                "question_id": o.question_id, "original_level": o.original_level,
                "adjusted_level": o.adjusted_level, "reason": o.reason
            })).collect::<Vec<_>>(),
        });

        let resp = client.post(&report_url)
            .header("X-Internal-Secret", &config.internal_service_secret)
            .json(&payload)
            .timeout(std::time::Duration::from_secs(30))
            .send()
            .await
            .map_err(|e| async_graphql::Error::new(format!("Report service unavailable: {}", e)))?;

        if !resp.status().is_success() {
            return Err(async_graphql::Error::new(format!("Report service error: {}", resp.status())));
        }

        let report: serde_json::Value = resp.json().await
            .map_err(|e| async_graphql::Error::new(format!("Invalid report response: {}", e)))?;

        // Log to audit
        db::insert_audit_log(pool, "assessment", &assessment_id, "report_generated", &user.email,
            user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"),
            Some(serde_json::json!({ "report_type": input.report_type }))).await?;

        Ok(ReportOutput {
            format: report["format"].as_str().unwrap_or("pdf").to_string(),
            filename: report["filename"].as_str().unwrap_or("report.pdf").to_string(),
            data_b64: report["data_b64"].as_str().unwrap_or("").to_string(),
        })
    }

    async fn classify_business_case(
        &self, ctx: &Context<'_>,
        assessment_id: String, input: ClassifyBusinessCaseInput,
    ) -> Result<StrategyBusinessCase> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let result = db::classify_business_case(pool, &assessment_id, &input, &user.email).await?;
        db::insert_audit_log(pool, "assessment", &assessment_id, "business_case_classified", &user.email,
            user.roles.first().map(|s| s.as_str()).unwrap_or("unknown"),
            Some(serde_json::json!({"strategy": input.strategy_id, "case_type": input.case_type}))).await?;
        Ok(result)
    }

    /// Upload an evidence file (base64-encoded) for a specific assessment question.
    /// Max file size: 25 MB.
    async fn upload_evidence_file(
        &self,
        ctx: &Context<'_>,
        assessment_id: String,
        question_id: String,
        filename: String,
        content_type: String,
        data_b64: String,
    ) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let config = ctx.data::<AppConfig>()?;

        let data = base64::engine::general_purpose::STANDARD
            .decode(&data_b64)
            .map_err(|e| async_graphql::Error::new(format!("Invalid base64: {}", e)))?;

        if data.len() > 25 * 1024 * 1024 {
            return Err("File too large (max 25MB)".into());
        }

        let blob_name = format!("{}/{}/{}", assessment_id, question_id, filename);
        let url = crate::storage::upload_file(config, "evidence", &blob_name, data.clone(), &content_type)
            .await
            .map_err(|e| async_graphql::Error::new(format!("Upload failed: {}", e)))?;

        // Get response_id for this question
        let response_id: Option<String> = sqlx::query_scalar(
            "SELECT id FROM assessment_responses WHERE assessment_id = $1 AND question_id = $2",
        )
        .bind(&assessment_id)
        .bind(&question_id)
        .fetch_optional(pool)
        .await?;

        if let Some(response_id) = response_id {
            sqlx::query(
                "INSERT INTO assessment_evidence_files (id, response_id, filename, content_type, size_bytes, blob_path, uploaded_by)
                 VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, $6)",
            )
            .bind(&response_id)
            .bind(&filename)
            .bind(&content_type)
            .bind(data.len() as i64)
            .bind(&url)
            .bind(&user.email)
            .execute(pool)
            .await?;
        }

        Ok(true)
    }

    /// Add free-text evidence to a question response.
    async fn add_evidence_text(
        &self,
        ctx: &Context<'_>,
        assessment_id: String,
        question_id: String,
        text: String,
    ) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;

        sqlx::query(
            "UPDATE assessment_responses SET evidence_text = $3 WHERE assessment_id = $1 AND question_id = $2",
        )
        .bind(&assessment_id)
        .bind(&question_id)
        .bind(&text)
        .execute(pool)
        .await?;

        Ok(true)
    }

    /// Add an evidence link (URL) to a question response.
    async fn add_evidence_link(
        &self,
        ctx: &Context<'_>,
        assessment_id: String,
        question_id: String,
        url: String,
        title: Option<String>,
    ) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;

        let response_id: Option<String> = sqlx::query_scalar(
            "SELECT id FROM assessment_responses WHERE assessment_id = $1 AND question_id = $2",
        )
        .bind(&assessment_id)
        .bind(&question_id)
        .fetch_optional(pool)
        .await?;

        if let Some(response_id) = response_id {
            sqlx::query(
                "INSERT INTO assessment_evidence_links (id, response_id, url, title, added_by)
                 VALUES (gen_random_uuid()::text, $1, $2, $3, $4)",
            )
            .bind(&response_id)
            .bind(&url)
            .bind(&title)
            .bind(&user.email)
            .execute(pool)
            .await?;
        }

        Ok(true)
    }

    // ── FR-11: Record ODM Value ─────────────────────────
    async fn record_odm_value(&self, ctx: &Context<'_>, assessment_id: String, input: RecordOdmValueInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::record_odm_value(pool, &assessment_id, &input).await?;
        db::insert_audit_log(pool, "assessment", &assessment_id, "odm_value_recorded", &user.email, &user.roles.join(","), None).await?;
        Ok(id)
    }

    // ── FR-15: Record Value Metric ──────────────────────
    async fn record_value_metric(&self, ctx: &Context<'_>, assessment_id: String, input: RecordValueMetricInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::record_value_metric(pool, &assessment_id, &input).await?;
        Ok(id)
    }

    // ── FR-19: Calculate Velocity ───────────────────────
    async fn calculate_velocity(&self, ctx: &Context<'_>, assessment_id: String, baseline_id: String, business_impact_factor: f64) -> Result<AssessmentValueVelocity> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let current = db::get_assessment(pool, &assessment_id).await?.ok_or_else(|| async_graphql::Error::new("Assessment not found"))?;
        let baseline = db::get_assessment(pool, &baseline_id).await?.ok_or_else(|| async_graphql::Error::new("Baseline assessment not found"))?;
        let current_score = current.overall_score.unwrap_or(0.0);
        let baseline_score = baseline.overall_score.unwrap_or(0.0);
        let months = {
            let c = chrono::DateTime::parse_from_rfc3339(&current.created_at).unwrap_or_default();
            let b = chrono::DateTime::parse_from_rfc3339(&baseline.created_at).unwrap_or_default();
            (c - b).num_days() as f64 / 30.0
        };
        let (velocity, pattern, phase) = crate::scoring::calculate_value_velocity(baseline_score, current_score, months, business_impact_factor);
        let improvement = current_score - baseline_score;
        db::save_velocity(pool, &assessment_id, Some(&baseline_id), &phase, improvement, business_impact_factor, months, velocity, &pattern).await?;
        Ok(db::get_velocity(pool, &assessment_id).await?.unwrap())
    }

    // ── FR-10: Request Export ────────────────────────────
    async fn request_export(&self, ctx: &Context<'_>, input: RequestExportInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::request_export(pool, &user.email, &input).await?;
        Ok(id)
    }

    // ── NFR-06: GDPR Request Deletion ───────────────────
    async fn request_customer_deletion(&self, ctx: &Context<'_>, customer_id: String) -> Result<bool> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        sqlx::query("UPDATE customers SET deleted_at = NOW() WHERE id = $1").bind(&customer_id).execute(pool).await?;
        db::insert_audit_log(pool, "customer", &customer_id, "deletion_requested", &user.email, &user.roles.join(","), None).await?;
        Ok(true)
    }

    // ── FR-18: KM Maturity ──────────────────────────────
    async fn enable_km_assessment(&self, ctx: &Context<'_>, assessment_id: String) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::create_km_assessment(pool, &assessment_id, &user.email).await?;
        Ok(id)
    }

    async fn score_km_pillar(&self, ctx: &Context<'_>, km_assessment_id: String, input: KmPillarInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::upsert_km_pillar_score(pool, &km_assessment_id, &input).await?;

        // Recalculate KM overall score
        let pillars = db::get_km_pillar_scores(pool, &km_assessment_id).await?;
        if !pillars.is_empty() {
            let avg = pillars.iter().map(|p| p.level as f64).sum::<f64>() / pillars.len() as f64;
            let level = if avg >= 4.5 { "Advanced" } else if avg >= 3.5 { "Managed" } else if avg >= 2.5 { "Defined" } else if avg >= 1.5 { "Developing" } else { "Initial" };
            db::update_km_overall(pool, &km_assessment_id, avg, level, None).await?;
        }
        Ok(id)
    }

    // ── FR-20: Metric Quality ───────────────────────────
    async fn score_metric_quality(&self, ctx: &Context<'_>, assessment_id: String, input: ScoreMetricQualityInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::score_metric_quality(pool, &assessment_id, &input, &user.email).await?;
        Ok(id)
    }

    // ── FR-04: Create Notification ──────────────────────
    async fn create_notification(&self, ctx: &Context<'_>, input: CreateNotificationInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::create_notification(pool, &input).await?;
        Ok(id)
    }

    // ── FR-14: Agent Assessment ─────────────────────────
    async fn enable_agent_assessment(&self, ctx: &Context<'_>, assessment_id: String) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::create_agent_assessment(pool, &assessment_id, &user.email).await?;
        db::insert_audit_log(pool, "assessment", &assessment_id, "agent_assessment_enabled", &user.email, &user.roles.join(","), None).await?;
        Ok(id)
    }

    async fn score_agent_capability(&self, ctx: &Context<'_>, agent_assessment_id: String, input: ScoreAgentCapabilityInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::score_agent_capability(pool, &agent_assessment_id, &input).await?;

        // Calculate sweet spot: if avg level >= 3 → viable, < 2 → not_ready, else → emerging
        let scores = db::get_agent_scores(pool, &agent_assessment_id).await?;
        if scores.len() >= 6 {
            let avg = scores.iter().map(|(_, _, num, _)| *num as f64).sum::<f64>() / scores.len() as f64;
            let sweet_spot = if avg >= 3.5 { "viable" } else if avg >= 2.0 { "viable" } else { "not_ready" };
            db::update_agent_sweet_spot(pool, &agent_assessment_id, sweet_spot).await?;
        }
        Ok(id)
    }

    // ── NFR-13: AI Cost ─────────────────────────────────
    async fn record_ai_cost(&self, ctx: &Context<'_>, input: RecordAiCostInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_internal(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::record_ai_cost(pool, &input).await?;
        Ok(id)
    }

    async fn set_budget_cap(&self, ctx: &Context<'_>, input: SetBudgetCapInput) -> Result<String> {
        let user = ctx.data::<AuthUser>()?;
        require_editor(user)?;
        let pool = ctx.data::<PgPool>()?;
        let id = db::set_budget_cap(pool, &input).await?;
        Ok(id)
    }
}

/// Helper to invalidate Redis score cache for an assessment.
async fn invalidate_score_cache(ctx: &Context<'_>, assessment_id: &str) {
    if let Ok(redis) = ctx.data::<redis::aio::ConnectionManager>() {
        let mut redis = redis.clone();
        let cache_key = format!("scores:{}", assessment_id);
        let _ = redis::cmd("DEL")
            .arg(&cache_key)
            .query_async::<()>(&mut redis)
            .await;
        tracing::debug!("Invalidated cache for {}", cache_key);
    }
}
