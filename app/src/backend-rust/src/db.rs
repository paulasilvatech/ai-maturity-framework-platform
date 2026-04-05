use std::collections::HashMap;

use anyhow::{anyhow, Result};
use serde_json::Value;
use sqlx::postgres::PgPoolOptions;
use sqlx::{PgPool, Row};
use uuid::Uuid;

use crate::models::{
    AiBudgetCap, AiCostRecord, AiCostSummary, AiOutputProvenance, Assessment,
    AssessmentComparison, AssessmentOdmValue, AssessmentResponse, AssessmentSummary,
    AssessmentValueMetric, AssessmentValueVelocity, AuditEntry, CapabilityTarget,
    ClassifyBusinessCaseInput, CreateAssessmentInput, CreateAssessmentV2Input, CreateCustomerInput,
    CreateEngagementInput, CreateNotificationInput, Customer, Engagement, ExportJob,
    IndustryBenchmark, KmMaturityAssessment, KmPillarInput, KmPillarScore, MetricQualityScore,
    Notification, OdmMapping, PillarScore, ReadinessScores, RecordAiCostInput, RecordOdmValueInput,
    RecordValueMetricInput, RequestExportInput, ScoreAgentCapabilityInput,
    ScoreMetricQualityInput, ScoreOverride, SessionProgress, SetBudgetCapInput,
    StrategyBusinessCase, SubmitResponseInput, UpdateAssessmentInput, UpdateCustomerInput,
    UpdateSessionInput,
};

pub async fn create_pool(database_url: &str) -> Result<PgPool> {
    let pool = PgPoolOptions::new().max_connections(20).connect(database_url).await?;
    Ok(pool)
}

pub async fn run_migrations(pool: &PgPool) -> Result<()> {
    sqlx::migrate!("./migrations").run(pool).await?;
    Ok(())
}

// ── Customers ──────────────────────────────────────────

pub async fn list_customers(pool: &PgPool, search: Option<&str>) -> Result<Vec<Customer>> {
    let rows = if let Some(search_term) = search {
        let pattern = format!("%{}%", search_term);
        sqlx::query(
            "SELECT id, name, industry, region, account_manager, tshirt_size, total_developers, contact_name, contact_email, account_team, notes, created_at, updated_at FROM customers WHERE (name ILIKE $1 OR industry ILIKE $1 OR region ILIKE $1 OR account_manager ILIKE $1) ORDER BY updated_at DESC"
        )
        .bind(pattern)
        .fetch_all(pool)
        .await?
    } else {
        sqlx::query(
            "SELECT id, name, industry, region, account_manager, tshirt_size, total_developers, contact_name, contact_email, account_team, notes, created_at, updated_at FROM customers ORDER BY updated_at DESC"
        )
        .fetch_all(pool)
        .await?
    };

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        let account_team: Value = row.try_get("account_team")?;
        out.push(Customer {
            id: row.try_get("id")?,
            name: row.try_get("name")?,
            industry: row.try_get("industry")?,
            region: row.try_get("region")?,
            account_manager: row.try_get("account_manager")?,
            tshirt_size: row.try_get("tshirt_size")?,
            total_developers: row.try_get("total_developers")?,
            contact_name: row.try_get("contact_name")?,
            contact_email: row.try_get("contact_email")?,
            account_team: serde_json::from_value(account_team).unwrap_or_default(),
            notes: row.try_get("notes")?,
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
            updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
        });
    }

    Ok(out)
}

pub async fn get_customer(pool: &PgPool, id: &str) -> Result<Option<Customer>> {
    let row = sqlx::query(
        "SELECT id, name, industry, region, account_manager, tshirt_size, total_developers, contact_name, contact_email, account_team, notes, created_at, updated_at FROM customers WHERE id = $1"
    )
    .bind(id)
    .fetch_optional(pool)
    .await?;

    let Some(row) = row else {
        return Ok(None);
    };

    let account_team: Value = row.try_get("account_team")?;

    Ok(Some(Customer {
        id: row.try_get("id")?,
        name: row.try_get("name")?,
        industry: row.try_get("industry")?,
        region: row.try_get("region")?,
        account_manager: row.try_get("account_manager")?,
        tshirt_size: row.try_get("tshirt_size")?,
        total_developers: row.try_get("total_developers")?,
        contact_name: row.try_get("contact_name")?,
        contact_email: row.try_get("contact_email")?,
        account_team: serde_json::from_value(account_team).unwrap_or_default(),
        notes: row.try_get("notes")?,
        created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
    }))
}

pub async fn create_customer(pool: &PgPool, input: &CreateCustomerInput) -> Result<Customer> {
    let id = Uuid::new_v4().to_string();
    let account_team = serde_json::to_value(input.account_team.clone().unwrap_or_default())?;

    sqlx::query(
        "INSERT INTO customers (id, name, industry, region, account_manager, tshirt_size, total_developers, contact_name, contact_email, account_team, notes) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)"
    )
    .bind(&id)
    .bind(&input.name)
    .bind(input.industry.clone().unwrap_or_default())
    .bind(input.region.clone().unwrap_or_default())
    .bind(input.account_manager.clone().unwrap_or_default())
    .bind(input.tshirt_size.clone().unwrap_or_else(|| "M".to_string()))
    .bind(input.total_developers.unwrap_or(0))
    .bind(input.contact_name.clone())
    .bind(input.contact_email.clone())
    .bind(account_team)
    .bind(input.notes.clone())
    .execute(pool)
    .await?;

    Ok(get_customer(pool, &id).await?.expect("customer just inserted"))
}

pub async fn update_customer(pool: &PgPool, id: &str, input: &UpdateCustomerInput) -> Result<Option<Customer>> {
    let Some(existing) = get_customer(pool, id).await? else {
        return Ok(None);
    };

    let name = input.name.as_deref().unwrap_or(&existing.name);
    let industry = input.industry.as_deref().unwrap_or(&existing.industry);
    let region = input.region.as_deref().unwrap_or(&existing.region);
    let account_manager = input.account_manager.as_deref().unwrap_or(&existing.account_manager);
    let tshirt_size = input.tshirt_size.as_deref().unwrap_or(&existing.tshirt_size);
    let total_developers = input.total_developers.unwrap_or(existing.total_developers);
    let contact_name = input.contact_name.clone().or(existing.contact_name);
    let contact_email = input.contact_email.clone().or(existing.contact_email);
    let account_team = input.account_team.clone().unwrap_or(existing.account_team);
    let notes = input.notes.clone().or(existing.notes);
    let account_team_json = serde_json::to_value(&account_team)?;

    sqlx::query(
        "UPDATE customers SET name=$2, industry=$3, region=$4, account_manager=$5, tshirt_size=$6, total_developers=$7, contact_name=$8, contact_email=$9, account_team=$10, notes=$11, updated_at=NOW() WHERE id=$1"
    )
    .bind(id).bind(name).bind(industry).bind(region).bind(account_manager)
    .bind(tshirt_size).bind(total_developers).bind(&contact_name).bind(&contact_email)
    .bind(account_team_json).bind(&notes)
    .execute(pool)
    .await?;

    get_customer(pool, id).await
}

pub async fn delete_customer(pool: &PgPool, id: &str) -> Result<bool> {
    let result = sqlx::query("DELETE FROM customers WHERE id = $1")
        .bind(id)
        .execute(pool)
        .await?;
    Ok(result.rows_affected() > 0)
}

// ── Assessments ────────────────────────────────────────

pub async fn list_assessments(pool: &PgPool, status: Option<&str>) -> Result<Vec<AssessmentSummary>> {
    let rows = if let Some(status_filter) = status {
        sqlx::query(
            "SELECT id, customer_id, status, current_session, overall_score, overall_level, updated_at FROM assessments WHERE status = $1 ORDER BY updated_at DESC"
        )
        .bind(status_filter)
        .fetch_all(pool)
        .await?
    } else {
        sqlx::query(
            "SELECT id, customer_id, status, current_session, overall_score, overall_level, updated_at FROM assessments ORDER BY updated_at DESC"
        )
        .fetch_all(pool)
        .await?
    };

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(AssessmentSummary {
            id: row.try_get("id")?,
            customer_id: row.try_get("customer_id")?,
            status: row.try_get("status")?,
            current_session: row.try_get("current_session")?,
            overall_score: row.try_get("overall_score")?,
            overall_level: row.try_get("overall_level")?,
            updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn get_assessment(pool: &PgPool, id: &str) -> Result<Option<Assessment>> {
    let row = sqlx::query(
        "SELECT id, customer_id, engagement_id, version, status, scope, scope_name, total_developers, current_session, overall_score, overall_level, pe_readiness_score, pe_readiness_level, framework_version, created_at, updated_at, completed_at FROM assessments WHERE id = $1"
    )
    .bind(id)
    .fetch_optional(pool)
    .await?;

    let Some(row) = row else {
        return Ok(None);
    };

    Ok(Some(Assessment {
        id: row.try_get("id")?,
        customer_id: row.try_get("customer_id")?,
        engagement_id: row.try_get("engagement_id")?,
        version: row.try_get("version")?,
        status: row.try_get("status")?,
        scope: row.try_get("scope")?,
        scope_name: row.try_get("scope_name")?,
        total_developers: row.try_get("total_developers")?,
        current_session: row.try_get("current_session")?,
        overall_score: row.try_get("overall_score")?,
        overall_level: row.try_get("overall_level")?,
        pe_readiness_score: row.try_get("pe_readiness_score")?,
        pe_readiness_level: row.try_get("pe_readiness_level")?,
        framework_version: row.try_get("framework_version")?,
        created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
        completed_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("completed_at")?.map(|v| v.to_rfc3339()),
    }))
}

pub async fn create_assessment(pool: &PgPool, input: &CreateAssessmentInput) -> Result<Assessment> {
    let id = Uuid::new_v4().to_string();

    sqlx::query(
        "INSERT INTO assessments (id, customer_id, version, status, scope, total_developers, current_session, framework_version) VALUES ($1,$2,$3,'draft','full',0,1,$3)"
    )
    .bind(&id)
    .bind(&input.customer_id)
    .bind(input.version.clone().unwrap_or_else(|| "2.3".to_string()))
    .execute(pool)
    .await?;

    // Insert default sessions into assessment_sessions
    let sessions = crate::models::default_sessions();
    for s in &sessions {
        sqlx::query(
            "INSERT INTO assessment_sessions (id, assessment_id, session_number, name, status) VALUES ($1, $2, $3, $4, $5)"
        )
        .bind(Uuid::new_v4().to_string())
        .bind(&id)
        .bind(s.session)
        .bind(&s.name)
        .bind(&s.status)
        .execute(pool)
        .await?;
    }

    Ok(get_assessment(pool, &id).await?.expect("assessment just inserted"))
}

pub async fn create_assessment_v2(pool: &PgPool, input: &CreateAssessmentV2Input) -> Result<Assessment> {
    let id = Uuid::new_v4().to_string();
    let version = input.version.clone().unwrap_or_else(|| "2.3".to_string());
    let scope_name = input.scope_name.clone();
    let total_developers = input.total_developers.unwrap_or(0);

    sqlx::query(
        "INSERT INTO assessments (id, customer_id, engagement_id, version, status, scope, scope_name, total_developers, current_session, framework_version) \
         SELECT $1, e.customer_id, $2, $3, 'draft', $4, $5, $6, 1, $3 \
         FROM engagements e WHERE e.id = $2"
    )
    .bind(&id)
    .bind(&input.engagement_id)
    .bind(&version)
    .bind(&input.scope)
    .bind(&scope_name)
    .bind(total_developers)
    .execute(pool)
    .await?;

    // Insert 6 default sessions
    let sessions = crate::models::default_sessions();
    for s in &sessions {
        sqlx::query(
            "INSERT INTO assessment_sessions (id, assessment_id, session_number, name, status) VALUES ($1, $2, $3, $4, $5)"
        )
        .bind(Uuid::new_v4().to_string())
        .bind(&id)
        .bind(s.session)
        .bind(&s.name)
        .bind(&s.status)
        .execute(pool)
        .await?;
    }

    Ok(get_assessment(pool, &id).await?.expect("assessment just inserted"))
}

pub async fn update_assessment(pool: &PgPool, id: &str, input: &UpdateAssessmentInput) -> Result<Option<Assessment>> {
    let Some(existing) = get_assessment(pool, id).await? else {
        return Ok(None);
    };

    let status = input.status.as_deref().unwrap_or(&existing.status);

    sqlx::query("UPDATE assessments SET status=$2, updated_at=NOW() WHERE id=$1")
        .bind(id).bind(status)
        .execute(pool)
        .await?;

    get_assessment(pool, id).await
}

pub async fn list_assessments_by_engagement(pool: &PgPool, engagement_id: &str) -> Result<Vec<Assessment>> {
    let rows = sqlx::query(
        "SELECT id, customer_id, engagement_id, version, status, scope, scope_name, total_developers, current_session, overall_score, overall_level, pe_readiness_score, pe_readiness_level, framework_version, created_at, updated_at, completed_at
         FROM assessments WHERE engagement_id = $1 ORDER BY scope_name"
    ).bind(engagement_id).fetch_all(pool).await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(Assessment {
            id: row.try_get("id")?,
            customer_id: row.try_get("customer_id")?,
            engagement_id: row.try_get("engagement_id")?,
            version: row.try_get("version")?,
            status: row.try_get("status")?,
            scope: row.try_get("scope")?,
            scope_name: row.try_get("scope_name")?,
            total_developers: row.try_get("total_developers")?,
            current_session: row.try_get("current_session")?,
            overall_score: row.try_get("overall_score")?,
            overall_level: row.try_get("overall_level")?,
            pe_readiness_score: row.try_get("pe_readiness_score")?,
            pe_readiness_level: row.try_get("pe_readiness_level")?,
            framework_version: row.try_get("framework_version")?,
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
            updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
            completed_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("completed_at")?.map(|v| v.to_rfc3339()),
        });
    }
    Ok(out)
}

// ── Assessment Sessions ────────────────────────────────

pub async fn update_assessment_session(pool: &PgPool, id: &str, input: &UpdateSessionInput) -> Result<Option<Assessment>> {
    let existing = get_assessment(pool, id).await?;
    if existing.is_none() {
        return Ok(None);
    }

    // Parse optional dates
    let scheduled: Option<chrono::DateTime<chrono::Utc>> = input.scheduled_date
        .as_deref()
        .and_then(|s| s.parse::<chrono::DateTime<chrono::Utc>>().ok());
    let completed: Option<chrono::DateTime<chrono::Utc>> = input.completed_date
        .as_deref()
        .and_then(|s| s.parse::<chrono::DateTime<chrono::Utc>>().ok());

    sqlx::query(
        "UPDATE assessment_sessions SET status = $3, scheduled_date = COALESCE($4, scheduled_date), completed_date = COALESCE($5, completed_date), notes = COALESCE($6, notes) \
         WHERE assessment_id = $1 AND session_number = $2"
    )
    .bind(id)
    .bind(input.session)
    .bind(&input.status)
    .bind(scheduled)
    .bind(completed)
    .bind(&input.notes)
    .execute(pool)
    .await?;

    // Auto-advance current_session if this session is completed and there is a next one
    if input.status == "completed" {
        let next_session = input.session + 1;
        if next_session <= 6 {
            sqlx::query(
                "UPDATE assessments SET current_session = $2, updated_at = NOW() WHERE id = $1 AND current_session = $3"
            )
            .bind(id)
            .bind(next_session)
            .bind(input.session)
            .execute(pool)
            .await?;
        }
    }

    // Always touch updated_at
    sqlx::query("UPDATE assessments SET updated_at = NOW() WHERE id = $1")
        .bind(id)
        .execute(pool)
        .await?;

    get_assessment(pool, id).await
}

pub async fn list_sessions(pool: &PgPool, assessment_id: &str) -> Result<Vec<SessionProgress>> {
    let rows = sqlx::query(
        "SELECT session_number, name, status, scheduled_date, completed_date, notes \
         FROM assessment_sessions WHERE assessment_id = $1 ORDER BY session_number"
    )
    .bind(assessment_id)
    .fetch_all(pool)
    .await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(SessionProgress {
            session: row.try_get("session_number")?,
            name: row.try_get("name")?,
            status: row.try_get("status")?,
            scheduled_date: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("scheduled_date")?.map(|v| v.to_rfc3339()),
            completed_date: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("completed_date")?.map(|v| v.to_rfc3339()),
            notes: row.try_get("notes")?,
        });
    }
    Ok(out)
}

pub async fn get_current_session(pool: &PgPool, id: &str) -> Result<i32> {
    let row = sqlx::query("SELECT current_session FROM assessments WHERE id = $1")
        .bind(id)
        .fetch_one(pool)
        .await?;
    Ok(row.try_get("current_session")?)
}

// ── Assessment Responses ───────────────────────────────

pub async fn submit_responses(pool: &PgPool, id: &str, new_responses: &[SubmitResponseInput]) -> Result<Option<Assessment>> {
    let Some(existing) = get_assessment(pool, id).await? else {
        return Ok(None);
    };

    for r in new_responses {
        sqlx::query(
            "INSERT INTO assessment_responses (id, assessment_id, question_id, pillar, capability, selected_level, evidence_text, notes, answered_at) \
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW()) \
             ON CONFLICT (assessment_id, question_id) DO UPDATE SET \
               selected_level = EXCLUDED.selected_level, \
               evidence_text = EXCLUDED.evidence_text, \
               notes = EXCLUDED.notes, \
               answered_at = NOW()"
        )
        .bind(Uuid::new_v4().to_string())
        .bind(id)
        .bind(&r.question_id)
        .bind(r.pillar)
        .bind(&r.capability)
        .bind(r.selected_level)
        .bind(&r.evidence)
        .bind(&r.notes)
        .execute(pool)
        .await?;
    }

    // Auto-transition draft -> in_progress (FR-01)
    if existing.status == "draft" {
        sqlx::query("UPDATE assessments SET status = 'in_progress', updated_at = NOW() WHERE id = $1")
            .bind(id)
            .execute(pool)
            .await?;
    } else {
        sqlx::query("UPDATE assessments SET updated_at = NOW() WHERE id = $1")
            .bind(id)
            .execute(pool)
            .await?;
    }

    get_assessment(pool, id).await
}

pub async fn get_assessment_responses(pool: &PgPool, id: &str) -> Result<Vec<AssessmentResponse>> {
    let rows = sqlx::query(
        "SELECT question_id, pillar, capability, selected_level, evidence_text, notes, answered_at \
         FROM assessment_responses WHERE assessment_id = $1 ORDER BY answered_at"
    )
    .bind(id)
    .fetch_all(pool)
    .await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(AssessmentResponse {
            question_id: row.try_get("question_id")?,
            pillar: row.try_get("pillar")?,
            capability: row.try_get("capability")?,
            selected_level: row.try_get("selected_level")?,
            evidence: row.try_get("evidence_text")?,
            notes: row.try_get("notes")?,
            answered_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("answered_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

// ── Assessment Scores ──────────────────────────────────

pub async fn save_assessment_scores(
    pool: &PgPool,
    id: &str,
    _scores: &[PillarScore],
    overall_score: f64,
    overall_level: &str,
) -> Result<()> {
    // Save overall score/level to assessments table.
    // Detailed per-capability scores will be saved to capability_scores table in a future task.
    sqlx::query(
        "UPDATE assessments SET overall_score = $2, overall_level = $3, updated_at = NOW() WHERE id = $1"
    )
    .bind(id)
    .bind(overall_score)
    .bind(overall_level)
    .execute(pool)
    .await?;

    Ok(())
}

// ── Assessment Lifecycle ───────────────────────────────

pub async fn update_assessment_status(
    pool: &PgPool,
    id: &str,
    new_status: &str,
    reason: Option<&str>,
    actor_email: Option<&str>,
) -> Result<Assessment> {
    let existing = get_assessment(pool, id).await?
        .ok_or_else(|| anyhow!("Assessment not found: {}", id))?;

    let current = existing.status.as_str();

    // Validate state machine transitions
    let valid = matches!(
        (current, new_status),
        ("draft", "in_progress")
            | ("in_progress", "scoring")
            | ("scoring", "review")
            | ("review", "completed")
            | ("completed", "archived")
            | ("completed", "reopened")
    );

    if !valid {
        return Err(anyhow!(
            "Invalid status transition: {} -> {}",
            current,
            new_status
        ));
    }

    // Special handling for "reopened": require reason, set metadata, then transition to "review"
    if new_status == "reopened" {
        let justification = reason.ok_or_else(|| anyhow!("Reason is required to reopen an assessment"))?;
        let actor = actor_email.unwrap_or("unknown");

        sqlx::query(
            "UPDATE assessments SET status = 'review', reopened_at = NOW(), reopened_by = $2, reopened_justification = $3, updated_at = NOW() WHERE id = $1"
        )
        .bind(id)
        .bind(actor)
        .bind(justification)
        .execute(pool)
        .await?;
    } else {
        // For "completed", also set completed_at
        if new_status == "completed" {
            sqlx::query(
                "UPDATE assessments SET status = $2, completed_at = NOW(), updated_at = NOW() WHERE id = $1"
            )
            .bind(id)
            .bind(new_status)
            .execute(pool)
            .await?;
        } else {
            sqlx::query(
                "UPDATE assessments SET status = $2, updated_at = NOW() WHERE id = $1"
            )
            .bind(id)
            .bind(new_status)
            .execute(pool)
            .await?;
        }
    }

    get_assessment(pool, id).await.map(|o| o.expect("assessment exists"))
}

// ── Engagements ────────────────────────────────────────

pub async fn create_engagement(pool: &PgPool, input: &CreateEngagementInput) -> Result<Engagement> {
    let id = Uuid::new_v4().to_string();
    let facilitator_id = input.facilitator_id.clone().unwrap_or_default();
    let language = input.language.clone().unwrap_or_else(|| "en".to_string());

    sqlx::query(
        "INSERT INTO engagements (id, customer_id, name, facilitator_id, language, notes) VALUES ($1, $2, $3, $4, $5, $6)"
    )
    .bind(&id)
    .bind(&input.customer_id)
    .bind(&input.name)
    .bind(&facilitator_id)
    .bind(&language)
    .bind(&input.notes)
    .execute(pool)
    .await?;

    get_engagement(pool, &id).await.map(|o| o.expect("engagement just inserted"))
}

pub async fn list_engagements(pool: &PgPool, customer_id: &str) -> Result<Vec<Engagement>> {
    let rows = sqlx::query(
        "SELECT id, customer_id, name, facilitator_id, status, language, started_at, target_completion, notes, created_at, updated_at \
         FROM engagements WHERE customer_id = $1 ORDER BY updated_at DESC"
    )
    .bind(customer_id)
    .fetch_all(pool)
    .await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(engagement_from_row(&row)?);
    }
    Ok(out)
}

pub async fn get_engagement(pool: &PgPool, id: &str) -> Result<Option<Engagement>> {
    let row = sqlx::query(
        "SELECT id, customer_id, name, facilitator_id, status, language, started_at, target_completion, notes, created_at, updated_at \
         FROM engagements WHERE id = $1"
    )
    .bind(id)
    .fetch_optional(pool)
    .await?;

    let Some(row) = row else {
        return Ok(None);
    };

    Ok(Some(engagement_from_row(&row)?))
}

fn engagement_from_row(row: &sqlx::postgres::PgRow) -> Result<Engagement> {
    Ok(Engagement {
        id: row.try_get("id")?,
        customer_id: row.try_get("customer_id")?,
        name: row.try_get("name")?,
        facilitator_id: row.try_get("facilitator_id")?,
        status: row.try_get("status")?,
        language: row.try_get("language")?,
        started_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("started_at")?.map(|v| v.to_rfc3339()),
        target_completion: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("target_completion")?.map(|v| v.to_rfc3339()),
        notes: row.try_get("notes")?,
        created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        updated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
    })
}

// ── Audit Log ──────────────────────────────────────────

pub async fn insert_audit_log(
    pool: &PgPool,
    entity_type: &str,
    entity_id: &str,
    action: &str,
    actor_email: &str,
    actor_role: &str,
    details: Option<Value>,
) -> Result<()> {
    sqlx::query(
        "INSERT INTO audit_log (id, entity_type, entity_id, action, actor_email, actor_role, details) \
         VALUES ($1, $2, $3, $4, $5, $6, $7)"
    )
    .bind(Uuid::new_v4().to_string())
    .bind(entity_type)
    .bind(entity_id)
    .bind(action)
    .bind(actor_email)
    .bind(actor_role)
    .bind(details)
    .execute(pool)
    .await?;

    Ok(())
}

pub async fn list_audit_log(pool: &PgPool, entity_type: &str, entity_id: &str) -> Result<Vec<AuditEntry>> {
    let rows = sqlx::query(
        "SELECT id, entity_type, entity_id, action, actor_email, actor_role, details, created_at \
         FROM audit_log WHERE entity_type = $1 AND entity_id = $2 ORDER BY created_at DESC"
    )
    .bind(entity_type)
    .bind(entity_id)
    .fetch_all(pool)
    .await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(AuditEntry {
            id: row.try_get("id")?,
            entity_type: row.try_get("entity_type")?,
            entity_id: row.try_get("entity_id")?,
            action: row.try_get("action")?,
            actor_email: row.try_get("actor_email")?,
            actor_role: row.try_get("actor_role")?,
            details: row.try_get("details")?,
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

// ── Capability Targets ─────────────────────────────────

pub async fn set_capability_target(pool: &PgPool, assessment_id: &str, capability_id: &str, target_level: f64, source: &str, set_by: Option<&str>) -> Result<()> {
    sqlx::query(
        "INSERT INTO capability_targets (id, assessment_id, capability_id, target_level, source, set_by)
         VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5)
         ON CONFLICT (assessment_id, capability_id) DO UPDATE
         SET target_level = $3, source = $4, set_by = $5"
    )
    .bind(assessment_id).bind(capability_id).bind(target_level).bind(source).bind(set_by)
    .execute(pool).await?;
    Ok(())
}

pub async fn list_capability_targets(pool: &PgPool, assessment_id: &str) -> Result<Vec<CapabilityTarget>> {
    let rows = sqlx::query(
        "SELECT id, assessment_id, capability_id, target_level, source, set_by FROM capability_targets WHERE assessment_id = $1 ORDER BY capability_id"
    ).bind(assessment_id).fetch_all(pool).await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(CapabilityTarget {
            id: row.try_get("id")?,
            assessment_id: row.try_get("assessment_id")?,
            capability_id: row.try_get("capability_id")?,
            target_level: row.try_get("target_level")?,
            source: row.try_get("source")?,
            set_by: row.try_get("set_by")?,
        });
    }
    Ok(out)
}

// ── Score Overrides ────────────────────────────────────

pub async fn submit_score_override(pool: &PgPool, assessment_id: &str, question_id: &str, adjusted_level: f64, reason: &str, adjusted_by: &str) -> Result<()> {
    // Get original level
    let original: Option<f64> = sqlx::query_scalar(
        "SELECT selected_level FROM assessment_responses WHERE assessment_id = $1 AND question_id = $2"
    ).bind(assessment_id).bind(question_id).fetch_optional(pool).await?;

    let original = original.ok_or_else(|| anyhow::anyhow!("Response not found for question {}", question_id))?;

    // Insert override record (immutable audit)
    sqlx::query(
        "INSERT INTO score_overrides (id, assessment_id, question_id, original_level, adjusted_level, adjusted_by, adjusted_at, reason)
         VALUES (gen_random_uuid()::text, $1, $2, $3, $4, $5, NOW(), $6)"
    )
    .bind(assessment_id).bind(question_id).bind(original).bind(adjusted_level).bind(adjusted_by).bind(reason)
    .execute(pool).await?;

    // Update the actual response
    sqlx::query(
        "UPDATE assessment_responses SET selected_level = $3, original_level = $4, adjusted_by = $5, adjustment_reason = $6
         WHERE assessment_id = $1 AND question_id = $2"
    )
    .bind(assessment_id).bind(question_id).bind(adjusted_level).bind(original).bind(adjusted_by).bind(reason)
    .execute(pool).await?;

    Ok(())
}

pub async fn list_score_overrides(pool: &PgPool, assessment_id: &str) -> Result<Vec<ScoreOverride>> {
    let rows = sqlx::query(
        "SELECT id, assessment_id, question_id, original_level, adjusted_level, adjusted_by, adjusted_at, reason
         FROM score_overrides WHERE assessment_id = $1 ORDER BY adjusted_at DESC"
    ).bind(assessment_id).fetch_all(pool).await?;

    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(ScoreOverride {
            id: row.try_get("id")?,
            assessment_id: row.try_get("assessment_id")?,
            question_id: row.try_get("question_id")?,
            original_level: row.try_get("original_level")?,
            adjusted_level: row.try_get("adjusted_level")?,
            adjusted_by: row.try_get("adjusted_by")?,
            adjusted_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("adjusted_at")?.to_rfc3339(),
            reason: row.try_get("reason")?,
        });
    }
    Ok(out)
}

// ── AI Readiness ────────────────────────────────────────

pub async fn update_readiness_scores(
    pool: &PgPool, assessment_id: &str,
    ai_score: f64, human_score: f64, quadrant: &str,
) -> Result<()> {
    sqlx::query(
        "UPDATE assessments SET ai_readiness_score = $2, human_readiness_score = $3, readiness_quadrant = $4, updated_at = NOW() WHERE id = $1"
    ).bind(assessment_id).bind(ai_score).bind(human_score).bind(quadrant)
    .execute(pool).await?;
    Ok(())
}

pub async fn get_readiness_scores(pool: &PgPool, assessment_id: &str) -> Result<ReadinessScores> {
    let row = sqlx::query(
        "SELECT ai_readiness_score, human_readiness_score, readiness_quadrant FROM assessments WHERE id = $1"
    ).bind(assessment_id).fetch_optional(pool).await?;
    match row {
        Some(row) => Ok(ReadinessScores {
            ai_readiness_score: row.try_get("ai_readiness_score")?,
            human_readiness_score: row.try_get("human_readiness_score")?,
            readiness_quadrant: row.try_get("readiness_quadrant")?,
        }),
        None => Ok(ReadinessScores { ai_readiness_score: None, human_readiness_score: None, readiness_quadrant: None }),
    }
}

// ── AI Provenance ───────────────────────────────────────

pub async fn insert_ai_provenance(
    pool: &PgPool, assessment_id: Option<&str>, output_type: &str,
    model_id: &str, prompt_hash: &str, confidence: Option<f64>,
) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query(
        "INSERT INTO ai_output_provenance (id, assessment_id, output_type, model_id, prompt_hash, confidence_score) VALUES ($1, $2, $3, $4, $5, $6)"
    ).bind(&id).bind(assessment_id).bind(output_type).bind(model_id).bind(prompt_hash).bind(confidence)
    .execute(pool).await?;
    Ok(id)
}

pub async fn update_ai_review_status(
    pool: &PgPool, provenance_id: &str, status: &str, reviewed_by: &str,
) -> Result<()> {
    sqlx::query(
        "UPDATE ai_output_provenance SET human_review_status = $2, reviewed_by = $3, reviewed_at = NOW() WHERE id = $1"
    ).bind(provenance_id).bind(status).bind(reviewed_by)
    .execute(pool).await?;
    Ok(())
}

pub async fn list_ai_provenance(pool: &PgPool, assessment_id: &str) -> Result<Vec<AiOutputProvenance>> {
    let rows = sqlx::query(
        "SELECT id, assessment_id, output_type, model_id, prompt_hash, confidence_score, human_review_status, reviewed_by, reviewed_at, output_included_in_report, created_at FROM ai_output_provenance WHERE assessment_id = $1 ORDER BY created_at DESC"
    ).bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::with_capacity(rows.len());
    for row in rows {
        out.push(AiOutputProvenance {
            id: row.try_get("id")?,
            assessment_id: row.try_get("assessment_id")?,
            output_type: row.try_get("output_type")?,
            model_id: row.try_get("model_id")?,
            prompt_hash: row.try_get("prompt_hash")?,
            confidence_score: row.try_get("confidence_score")?,
            human_review_status: row.try_get("human_review_status")?,
            reviewed_by: row.try_get("reviewed_by")?,
            reviewed_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("reviewed_at")?.map(|v| v.to_rfc3339()),
            output_included_in_report: row.try_get("output_included_in_report")?,
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

// ── Assessment Comparison ───────────────────────────────

pub async fn compute_comparison(
    pool: &PgPool, baseline_id: &str, retest_id: &str,
) -> Result<Vec<AssessmentComparison>> {
    // Get scores for both assessments
    let baseline_caps = sqlx::query(
        "SELECT capability_id, score FROM capability_scores WHERE assessment_id = $1"
    ).bind(baseline_id).fetch_all(pool).await?;

    let retest_caps = sqlx::query(
        "SELECT capability_id, score FROM capability_scores WHERE assessment_id = $1"
    ).bind(retest_id).fetch_all(pool).await?;

    let mut retest_map: HashMap<String, f64> = HashMap::new();
    for row in &retest_caps {
        let cap_id: String = row.try_get("capability_id")?;
        let score: f64 = row.try_get("score")?;
        retest_map.insert(cap_id, score);
    }

    let mut results = Vec::new();
    for row in &baseline_caps {
        let cap_id: String = row.try_get("capability_id")?;
        let baseline_score: f64 = row.try_get("score")?;
        if let Some(&retest_score) = retest_map.get(&cap_id) {
            let delta = retest_score - baseline_score;
            let id = Uuid::new_v4().to_string();
            results.push(AssessmentComparison {
                id,
                baseline_assessment_id: baseline_id.to_string(),
                retest_assessment_id: retest_id.to_string(),
                capability_id: cap_id,
                baseline_score,
                retest_score,
                delta,
                time_elapsed_months: None,
                improvement_rate: None,
                regressed: delta < 0.0,
            });
        }
    }
    Ok(results)
}

// ── Business Case Classification ────────────────────────

pub async fn classify_business_case(
    pool: &PgPool, assessment_id: &str, input: &ClassifyBusinessCaseInput, classified_by: &str,
) -> Result<StrategyBusinessCase> {
    let id = Uuid::new_v4().to_string();
    sqlx::query(
        "INSERT INTO strategy_business_cases (id, assessment_id, strategy_id, case_type, estimated_roi, rationale, classified_by, classified_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())"
    )
    .bind(&id).bind(assessment_id).bind(&input.strategy_id).bind(&input.case_type)
    .bind(&input.estimated_roi).bind(&input.rationale).bind(classified_by)
    .execute(pool).await?;

    Ok(StrategyBusinessCase {
        id,
        assessment_id: assessment_id.to_string(),
        strategy_id: input.strategy_id.clone(),
        case_type: input.case_type.clone(),
        estimated_roi: input.estimated_roi.clone(),
        rationale: input.rationale.clone(),
        classified_by: Some(classified_by.to_string()),
        classified_at: crate::models::now_iso(),
    })
}

pub async fn list_business_cases(pool: &PgPool, assessment_id: &str) -> Result<Vec<StrategyBusinessCase>> {
    let rows = sqlx::query(
        "SELECT id, assessment_id, strategy_id, case_type, estimated_roi, rationale, classified_by, classified_at FROM strategy_business_cases WHERE assessment_id = $1 ORDER BY classified_at"
    ).bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(StrategyBusinessCase {
            id: row.try_get("id")?,
            assessment_id: row.try_get("assessment_id")?,
            strategy_id: row.try_get("strategy_id")?,
            case_type: row.try_get("case_type")?,
            estimated_roi: row.try_get("estimated_roi")?,
            rationale: row.try_get("rationale")?,
            classified_by: row.try_get("classified_by")?,
            classified_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("classified_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

// ── ODM Mappings (FR-11) ────────────────────────────────

pub async fn list_odm_mappings(pool: &PgPool, capability_id: Option<&str>) -> Result<Vec<OdmMapping>> {
    let rows = if let Some(cap_id) = capability_id {
        sqlx::query("SELECT id, capability_id, metric_type, metric_name, business_outcome, unit, source FROM odm_mappings WHERE capability_id = $1 ORDER BY metric_type")
            .bind(cap_id).fetch_all(pool).await?
    } else {
        sqlx::query("SELECT id, capability_id, metric_type, metric_name, business_outcome, unit, source FROM odm_mappings ORDER BY capability_id, metric_type")
            .fetch_all(pool).await?
    };
    let mut out = Vec::new();
    for row in rows {
        out.push(OdmMapping {
            id: row.try_get("id")?, capability_id: row.try_get("capability_id")?,
            metric_type: row.try_get("metric_type")?, metric_name: row.try_get("metric_name")?,
            business_outcome: row.try_get("business_outcome")?, unit: row.try_get("unit")?,
            source: row.try_get("source")?,
        });
    }
    Ok(out)
}

pub async fn list_odm_values(pool: &PgPool, assessment_id: &str) -> Result<Vec<AssessmentOdmValue>> {
    let rows = sqlx::query(
        "SELECT v.id, v.assessment_id, v.odm_mapping_id, COALESCE(m.metric_name,'') as metric_name, v.measured_value, v.measured_unit, v.data_source, v.recorded_at FROM assessment_odm_values v LEFT JOIN odm_mappings m ON v.odm_mapping_id = m.id WHERE v.assessment_id = $1"
    ).bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(AssessmentOdmValue {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            odm_mapping_id: row.try_get("odm_mapping_id")?, metric_name: row.try_get("metric_name")?,
            measured_value: row.try_get("measured_value")?, measured_unit: row.try_get("measured_unit")?,
            data_source: row.try_get("data_source")?,
            recorded_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("recorded_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn record_odm_value(pool: &PgPool, assessment_id: &str, input: &RecordOdmValueInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO assessment_odm_values (id, assessment_id, odm_mapping_id, measured_value, measured_unit, data_source) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (assessment_id, odm_mapping_id) DO UPDATE SET measured_value=$4, measured_unit=$5, data_source=$6")
        .bind(&id).bind(assessment_id).bind(&input.odm_mapping_id).bind(&input.measured_value).bind(&input.measured_unit).bind(&input.data_source)
        .execute(pool).await?;
    Ok(id)
}

// ── Value Metrics (FR-15) ───────────────────────────────

pub async fn list_value_metrics(pool: &PgPool, assessment_id: &str) -> Result<Vec<AssessmentValueMetric>> {
    let rows = sqlx::query("SELECT id, assessment_id, metric_category, metric_name, metric_value, metric_unit, time_saved_hours_weekly, value_created_hours_weekly, data_source, recorded_at FROM assessment_value_metrics WHERE assessment_id = $1 ORDER BY metric_category")
        .bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(AssessmentValueMetric {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            metric_category: row.try_get("metric_category")?, metric_name: row.try_get("metric_name")?,
            metric_value: row.try_get("metric_value")?, metric_unit: row.try_get("metric_unit")?,
            time_saved_hours_weekly: row.try_get("time_saved_hours_weekly")?,
            value_created_hours_weekly: row.try_get("value_created_hours_weekly")?,
            data_source: row.try_get("data_source")?,
            recorded_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("recorded_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn record_value_metric(pool: &PgPool, assessment_id: &str, input: &RecordValueMetricInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO assessment_value_metrics (id, assessment_id, metric_category, metric_name, metric_value, metric_unit, time_saved_hours_weekly, value_created_hours_weekly, data_source) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (assessment_id, metric_name) DO UPDATE SET metric_value=$5, time_saved_hours_weekly=$7, value_created_hours_weekly=$8")
        .bind(&id).bind(assessment_id).bind(&input.metric_category).bind(&input.metric_name).bind(input.metric_value).bind(&input.metric_unit).bind(input.time_saved_hours_weekly).bind(input.value_created_hours_weekly).bind(&input.data_source)
        .execute(pool).await?;
    Ok(id)
}

// ── Industry Benchmarks (FR-17) ─────────────────────────

pub async fn list_benchmarks(pool: &PgPool, industry: Option<&str>) -> Result<Vec<IndustryBenchmark>> {
    let rows = if let Some(ind) = industry {
        sqlx::query("SELECT id, metric_name, industry, percentile_25, percentile_50, percentile_75, source, source_year FROM industry_benchmarks WHERE industry = $1 OR industry IS NULL ORDER BY metric_name")
            .bind(ind).fetch_all(pool).await?
    } else {
        sqlx::query("SELECT id, metric_name, industry, percentile_25, percentile_50, percentile_75, source, source_year FROM industry_benchmarks ORDER BY metric_name")
            .fetch_all(pool).await?
    };
    let mut out = Vec::new();
    for row in rows {
        out.push(IndustryBenchmark {
            id: row.try_get("id")?, metric_name: row.try_get("metric_name")?,
            industry: row.try_get("industry")?, percentile_25: row.try_get("percentile_25")?,
            percentile_50: row.try_get("percentile_50")?, percentile_75: row.try_get("percentile_75")?,
            source: row.try_get("source")?, source_year: row.try_get("source_year")?,
        });
    }
    Ok(out)
}

// ── Value Velocity (FR-19) ──────────────────────────────

pub async fn get_velocity(pool: &PgPool, assessment_id: &str) -> Result<Option<AssessmentValueVelocity>> {
    let row = sqlx::query("SELECT id, assessment_id, baseline_assessment_id, adoption_phase, score_improvement, business_impact_factor, time_elapsed_months, velocity_score, velocity_pattern, calculated_at FROM assessment_value_velocity WHERE assessment_id = $1")
        .bind(assessment_id).fetch_optional(pool).await?;
    match row {
        Some(row) => Ok(Some(AssessmentValueVelocity {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            baseline_assessment_id: row.try_get("baseline_assessment_id")?,
            adoption_phase: row.try_get("adoption_phase")?, score_improvement: row.try_get("score_improvement")?,
            business_impact_factor: row.try_get("business_impact_factor")?, time_elapsed_months: row.try_get("time_elapsed_months")?,
            velocity_score: row.try_get("velocity_score")?, velocity_pattern: row.try_get("velocity_pattern")?,
            calculated_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("calculated_at")?.to_rfc3339(),
        })),
        None => Ok(None),
    }
}

pub async fn save_velocity(pool: &PgPool, assessment_id: &str, baseline_id: Option<&str>, phase: &str, improvement: f64, impact: f64, months: f64, velocity: f64, pattern: &str) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO assessment_value_velocity (id, assessment_id, baseline_assessment_id, adoption_phase, score_improvement, business_impact_factor, time_elapsed_months, velocity_score, velocity_pattern) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (assessment_id) DO UPDATE SET adoption_phase=$4, score_improvement=$5, velocity_score=$8, velocity_pattern=$9, calculated_at=NOW()")
        .bind(&id).bind(assessment_id).bind(baseline_id).bind(phase).bind(improvement).bind(impact).bind(months).bind(velocity).bind(pattern)
        .execute(pool).await?;
    Ok(id)
}

// ── Export Jobs (FR-10) ─────────────────────────────────

pub async fn request_export(pool: &PgPool, requested_by: &str, input: &RequestExportInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO export_jobs (id, requested_by, export_type, format, scope_entity_type, scope_entity_id, status) VALUES ($1,$2,$3,$4,$5,$6,'pending')")
        .bind(&id).bind(requested_by).bind(&input.export_type).bind(&input.format).bind(&input.scope_entity_type).bind(&input.scope_entity_id)
        .execute(pool).await?;
    Ok(id)
}

pub async fn list_export_jobs(pool: &PgPool, requested_by: &str) -> Result<Vec<ExportJob>> {
    let rows = sqlx::query("SELECT id, requested_by, export_type, format, status, blob_path, error_message, requested_at, completed_at FROM export_jobs WHERE requested_by = $1 ORDER BY requested_at DESC LIMIT 20")
        .bind(requested_by).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(ExportJob {
            id: row.try_get("id")?, requested_by: row.try_get("requested_by")?,
            export_type: row.try_get("export_type")?, format: row.try_get("format")?,
            status: row.try_get("status")?, blob_path: row.try_get("blob_path")?,
            error_message: row.try_get("error_message")?,
            requested_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("requested_at")?.to_rfc3339(),
            completed_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("completed_at")?.map(|d| d.to_rfc3339()),
        });
    }
    Ok(out)
}

// ── GDPR Anonymization (NFR-06) ─────────────────────────

pub async fn anonymize_customer(pool: &PgPool, customer_id: &str) -> Result<()> {
    sqlx::query("UPDATE customers SET contact_name = '[REDACTED]', contact_email = '[REDACTED]', notes = NULL, is_anonymized = TRUE, anonymized_at = NOW() WHERE id = $1")
        .bind(customer_id).execute(pool).await?;
    Ok(())
}

pub async fn list_customers_pending_anonymization(pool: &PgPool) -> Result<Vec<String>> {
    let rows = sqlx::query_scalar::<_, String>("SELECT id FROM customers WHERE deleted_at IS NOT NULL AND anonymized_at IS NULL AND deleted_at < NOW() - INTERVAL '90 days'")
        .fetch_all(pool).await?;
    Ok(rows)
}

// ── KM Maturity (FR-18) ────────────────────────────────

pub async fn get_km_assessment(pool: &PgPool, assessment_id: &str) -> Result<Option<KmMaturityAssessment>> {
    let row = sqlx::query("SELECT id, assessment_id, is_enabled, overall_score, overall_level, misalignment_flags, assessed_by, assessed_at FROM km_maturity_assessments WHERE assessment_id = $1")
        .bind(assessment_id).fetch_optional(pool).await?;
    match row {
        Some(row) => Ok(Some(KmMaturityAssessment {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            is_enabled: row.try_get("is_enabled")?,
            overall_score: row.try_get("overall_score")?, overall_level: row.try_get("overall_level")?,
            misalignment_flags: row.try_get("misalignment_flags")?,
            assessed_by: row.try_get("assessed_by")?,
            assessed_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("assessed_at")?.to_rfc3339(),
        })),
        None => Ok(None),
    }
}

pub async fn create_km_assessment(pool: &PgPool, assessment_id: &str, assessed_by: &str) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO km_maturity_assessments (id, assessment_id, is_enabled, assessed_by) VALUES ($1, $2, TRUE, $3) ON CONFLICT (assessment_id) DO UPDATE SET is_enabled = TRUE")
        .bind(&id).bind(assessment_id).bind(assessed_by).execute(pool).await?;
    Ok(id)
}

pub async fn get_km_pillar_scores(pool: &PgPool, km_assessment_id: &str) -> Result<Vec<KmPillarScore>> {
    let rows = sqlx::query("SELECT id, km_assessment_id, pillar, level, level_name, notes FROM km_pillar_scores WHERE km_assessment_id = $1 ORDER BY pillar")
        .bind(km_assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(KmPillarScore {
            id: row.try_get("id")?, km_assessment_id: row.try_get("km_assessment_id")?,
            pillar: row.try_get("pillar")?, level: row.try_get("level")?,
            level_name: row.try_get("level_name")?, notes: row.try_get("notes")?,
        });
    }
    Ok(out)
}

pub async fn upsert_km_pillar_score(pool: &PgPool, km_assessment_id: &str, input: &KmPillarInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO km_pillar_scores (id, km_assessment_id, pillar, level, level_name, notes) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (km_assessment_id, pillar) DO UPDATE SET level = $4, level_name = $5, notes = $6")
        .bind(&id).bind(km_assessment_id).bind(&input.pillar).bind(input.level).bind(&input.level_name).bind(&input.notes)
        .execute(pool).await?;
    Ok(id)
}

pub async fn update_km_overall(pool: &PgPool, km_assessment_id: &str, score: f64, level: &str, flags: Option<&str>) -> Result<()> {
    sqlx::query("UPDATE km_maturity_assessments SET overall_score = $2, overall_level = $3, misalignment_flags = $4 WHERE id = $1")
        .bind(km_assessment_id).bind(score).bind(level).bind(flags).execute(pool).await?;
    Ok(())
}

// ── Metric Quality (FR-20) ─────────────────────────────

pub async fn list_metric_quality_scores(pool: &PgPool, assessment_id: &str) -> Result<Vec<MetricQualityScore>> {
    let rows = sqlx::query("SELECT id, assessment_id, metric_id, metric_name, measurability, correlation, actionability, cadence, overall_quality, flagged, recommendation, scored_by, scored_at FROM metric_quality_scores WHERE assessment_id = $1 ORDER BY overall_quality ASC")
        .bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(MetricQualityScore {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            metric_id: row.try_get("metric_id")?, metric_name: row.try_get("metric_name")?,
            measurability: row.try_get("measurability")?, correlation: row.try_get("correlation")?,
            actionability: row.try_get("actionability")?, cadence: row.try_get("cadence")?,
            overall_quality: row.try_get("overall_quality")?, flagged: row.try_get("flagged")?,
            recommendation: row.try_get("recommendation")?, scored_by: row.try_get("scored_by")?,
            scored_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("scored_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn score_metric_quality(pool: &PgPool, assessment_id: &str, input: &ScoreMetricQualityInput, scored_by: &str) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    let overall = (input.measurability + input.correlation + input.actionability + input.cadence) as f64 / 4.0;
    let flagged = overall < 3.0;
    sqlx::query("INSERT INTO metric_quality_scores (id, assessment_id, metric_id, metric_name, measurability, correlation, actionability, cadence, overall_quality, flagged, recommendation, scored_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT (assessment_id, metric_id) DO UPDATE SET measurability=$5, correlation=$6, actionability=$7, cadence=$8, overall_quality=$9, flagged=$10, recommendation=$11, scored_at=NOW()")
        .bind(&id).bind(assessment_id).bind(&input.metric_id).bind(&input.metric_name)
        .bind(input.measurability).bind(input.correlation).bind(input.actionability).bind(input.cadence)
        .bind(overall).bind(flagged).bind(&input.recommendation).bind(scored_by)
        .execute(pool).await?;
    Ok(id)
}

// ── Notifications (FR-04) ───────────────────────────────

pub async fn list_notifications(pool: &PgPool, recipient: &str) -> Result<Vec<Notification>> {
    let rows = sqlx::query("SELECT id, assessment_id, recipient_email, notification_type, status, scheduled_for, sent_at, created_at FROM notifications WHERE recipient_email = $1 ORDER BY created_at DESC LIMIT 50")
        .bind(recipient).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(Notification {
            id: row.try_get("id")?, assessment_id: row.try_get("assessment_id")?,
            recipient_email: row.try_get("recipient_email")?,
            notification_type: row.try_get("notification_type")?,
            status: row.try_get("status")?, message: None,
            scheduled_for: row.try_get::<chrono::DateTime<chrono::Utc>, _>("scheduled_for")?.to_rfc3339(),
            sent_at: row.try_get::<Option<chrono::DateTime<chrono::Utc>>, _>("sent_at")?.map(|d| d.to_rfc3339()),
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn create_notification(pool: &PgPool, input: &CreateNotificationInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO notifications (id, assessment_id, recipient_email, notification_type, status, scheduled_for) VALUES ($1,$2,$3,$4,'pending',$5::timestamptz)")
        .bind(&id).bind(&input.assessment_id).bind(&input.recipient_email).bind(&input.notification_type).bind(&input.scheduled_for)
        .execute(pool).await?;
    Ok(id)
}

// ── Agent Maturity (FR-14) — full CRUD ──────────────────

pub async fn create_agent_assessment(pool: &PgPool, assessment_id: &str, assessed_by: &str) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO agent_maturity_assessments (id, assessment_id, is_enabled, assessed_by) VALUES ($1,$2,TRUE,$3) ON CONFLICT (assessment_id) DO UPDATE SET is_enabled = TRUE")
        .bind(&id).bind(assessment_id).bind(assessed_by).execute(pool).await?;
    let existing: Option<String> = sqlx::query_scalar("SELECT id FROM agent_maturity_assessments WHERE assessment_id = $1")
        .bind(assessment_id).fetch_optional(pool).await?;
    Ok(existing.unwrap_or(id))
}

pub async fn get_agent_assessment(pool: &PgPool, assessment_id: &str) -> Result<Option<(String, bool, Option<String>)>> {
    let row = sqlx::query("SELECT id, is_enabled, sweet_spot_result FROM agent_maturity_assessments WHERE assessment_id = $1")
        .bind(assessment_id).fetch_optional(pool).await?;
    match row {
        Some(r) => Ok(Some((r.try_get("id")?, r.try_get("is_enabled")?, r.try_get("sweet_spot_result")?))),
        None => Ok(None),
    }
}

pub async fn score_agent_capability(pool: &PgPool, agent_assessment_id: &str, input: &ScoreAgentCapabilityInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO agent_capability_scores (id, agent_assessment_id, capability, level, level_numeric, notes) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (agent_assessment_id, capability) DO UPDATE SET level=$4, level_numeric=$5, notes=$6")
        .bind(&id).bind(agent_assessment_id).bind(&input.capability).bind(&input.level).bind(input.level_numeric).bind(&input.notes)
        .execute(pool).await?;
    Ok(id)
}

pub async fn get_agent_scores(pool: &PgPool, agent_assessment_id: &str) -> Result<Vec<(String, String, i32, Option<String>)>> {
    let rows = sqlx::query("SELECT capability, level, level_numeric, notes FROM agent_capability_scores WHERE agent_assessment_id = $1 ORDER BY capability")
        .bind(agent_assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push((row.try_get("capability")?, row.try_get("level")?, row.try_get("level_numeric")?, row.try_get("notes")?));
    }
    Ok(out)
}

pub async fn update_agent_sweet_spot(pool: &PgPool, agent_assessment_id: &str, result: &str) -> Result<()> {
    sqlx::query("UPDATE agent_maturity_assessments SET sweet_spot_result = $2 WHERE id = $1")
        .bind(agent_assessment_id).bind(result).execute(pool).await?;
    Ok(())
}

// ── AI Cost Tracking (NFR-13) ──────────────────────────────

pub async fn record_ai_cost(pool: &PgPool, input: &RecordAiCostInput) -> Result<String> {
    let id = Uuid::new_v4().to_string();
    // Write to both old columns (migration 004) and new columns (migration 007) for compatibility
    sqlx::query(
        "INSERT INTO ai_cost_records (id, assessment_id, feature_name, model_id, model_name, operation, \
         tokens_input, tokens_output, estimated_cost_usd, input_tokens, output_tokens, cost_usd, \
         duration_ms, metadata, created_at) \
         VALUES ($1, $2, $3, $4, $4, $3, $5, $6, $7, $5, $6, $7, $8, $9, NOW())")
        .bind(&id)                    // $1
        .bind(&input.assessment_id)   // $2
        .bind(&input.operation)       // $3 → feature_name + operation
        .bind(&input.model_name)      // $4 → model_id + model_name
        .bind(input.input_tokens)     // $5 → tokens_input + input_tokens
        .bind(input.output_tokens)    // $6 → tokens_output + output_tokens
        .bind(input.cost_usd)         // $7 → estimated_cost_usd + cost_usd
        .bind(input.duration_ms)      // $8
        .bind(&input.metadata)        // $9
        .execute(pool).await?;
    Ok(id)
}

pub async fn get_ai_cost_records(pool: &PgPool, assessment_id: &str) -> Result<Vec<AiCostRecord>> {
    let rows = sqlx::query("SELECT id, assessment_id, model_name, operation, input_tokens, output_tokens, cost_usd, duration_ms, metadata, created_at FROM ai_cost_records WHERE assessment_id = $1 ORDER BY created_at DESC")
        .bind(assessment_id).fetch_all(pool).await?;
    let mut out = Vec::new();
    for row in rows {
        out.push(AiCostRecord {
            id: row.try_get("id")?,
            assessment_id: row.try_get("assessment_id")?,
            model_name: row.try_get("model_name")?,
            operation: row.try_get("operation")?,
            input_tokens: row.try_get("input_tokens")?,
            output_tokens: row.try_get("output_tokens")?,
            cost_usd: row.try_get("cost_usd")?,
            duration_ms: row.try_get("duration_ms")?,
            metadata: row.try_get("metadata")?,
            created_at: row.try_get::<chrono::DateTime<chrono::Utc>, _>("created_at")?.to_rfc3339(),
        });
    }
    Ok(out)
}

pub async fn get_ai_cost_summary(pool: &PgPool, assessment_id: &str, customer_id: &str) -> Result<AiCostSummary> {
    let row = sqlx::query("SELECT COALESCE(SUM(COALESCE(cost_usd, estimated_cost_usd, 0.0)), 0.0) as total_cost, COALESCE(SUM(COALESCE(input_tokens, tokens_input, 0)::bigint), 0) as total_input, COALESCE(SUM(COALESCE(output_tokens, tokens_output, 0)::bigint), 0) as total_output, COUNT(*) as cnt FROM ai_cost_records WHERE assessment_id = $1")
        .bind(assessment_id).fetch_one(pool).await?;
    let total_cost: f64 = row.try_get("total_cost")?;
    let total_input: i64 = row.try_get("total_input")?;
    let total_output: i64 = row.try_get("total_output")?;
    let count: i64 = row.try_get("cnt")?;

    let cap = get_budget_cap(pool, customer_id).await?;
    let usage_pct = cap.as_ref().map(|c| if c.monthly_cap_usd > 0.0 { (total_cost / c.monthly_cap_usd) * 100.0 } else { 0.0 });

    Ok(AiCostSummary {
        total_cost_usd: total_cost,
        total_input_tokens: total_input,
        total_output_tokens: total_output,
        record_count: count,
        budget_cap: cap,
        budget_usage_pct: usage_pct,
    })
}

pub async fn set_budget_cap(pool: &PgPool, input: &SetBudgetCapInput) -> Result<String> {
    // Check if a budget cap already exists for this customer
    let existing: Option<String> = sqlx::query_scalar("SELECT id FROM ai_budget_caps WHERE customer_id = $1")
        .bind(&input.customer_id).fetch_optional(pool).await?;
    let threshold = input.alert_threshold_pct.unwrap_or(80);
    let hard = input.is_hard_cap.unwrap_or(false);
    if let Some(existing_id) = existing {
        sqlx::query("UPDATE ai_budget_caps SET monthly_cap_usd=$2, alert_threshold_pct=$3, is_hard_cap=$4, updated_at=NOW() WHERE id=$1")
            .bind(&existing_id).bind(input.monthly_cap_usd).bind(threshold).bind(hard)
            .execute(pool).await?;
        Ok(existing_id)
    } else {
        let id = Uuid::new_v4().to_string();
        sqlx::query("INSERT INTO ai_budget_caps (id, customer_id, monthly_cap_usd, alert_threshold_pct, is_hard_cap, updated_at) VALUES ($1,$2,$3,$4,$5,NOW())")
            .bind(&id).bind(&input.customer_id).bind(input.monthly_cap_usd).bind(threshold).bind(hard)
            .execute(pool).await?;
        Ok(id)
    }
}

pub async fn get_budget_cap(pool: &PgPool, customer_id: &str) -> Result<Option<AiBudgetCap>> {
    let row = sqlx::query("SELECT id, customer_id, monthly_cap_usd, current_month_usage, alert_threshold_pct, is_hard_cap, updated_at FROM ai_budget_caps WHERE customer_id = $1")
        .bind(customer_id).fetch_optional(pool).await?;
    match row {
        Some(r) => Ok(Some(AiBudgetCap {
            id: r.try_get("id")?,
            customer_id: r.try_get("customer_id")?,
            monthly_cap_usd: r.try_get("monthly_cap_usd")?,
            current_month_usage: r.try_get("current_month_usage")?,
            alert_threshold_pct: r.try_get("alert_threshold_pct")?,
            is_hard_cap: r.try_get("is_hard_cap")?,
            updated_at: r.try_get::<chrono::DateTime<chrono::Utc>, _>("updated_at")?.to_rfc3339(),
        })),
        None => Ok(None),
    }
}
