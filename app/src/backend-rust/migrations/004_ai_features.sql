-- Migration 004: AI features — readiness scores, agent maturity, AI provenance

-- AI Readiness dual-axis (FR-13)
ALTER TABLE assessments
    ADD COLUMN IF NOT EXISTS ai_readiness_score DOUBLE PRECISION,
    ADD COLUMN IF NOT EXISTS human_readiness_score DOUBLE PRECISION,
    ADD COLUMN IF NOT EXISTS readiness_quadrant TEXT
        CHECK (readiness_quadrant IS NULL OR readiness_quadrant IN ('ideal','tech_first','people_first','starting'));

-- Agent Maturity Sub-Assessment (FR-14)
CREATE TABLE IF NOT EXISTS agent_maturity_assessments (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    is_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    sweet_spot_result TEXT,
    assessed_at TIMESTAMPTZ DEFAULT NOW(),
    assessed_by TEXT,
    UNIQUE(assessment_id)
);

CREATE TABLE IF NOT EXISTS agent_capability_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    agent_assessment_id TEXT NOT NULL REFERENCES agent_maturity_assessments(id) ON DELETE CASCADE,
    capability TEXT NOT NULL CHECK (capability IN ('perception','decisioning','actioning','agency','adaptability','knowledge')),
    level TEXT NOT NULL CHECK (level IN ('minimal','emerging','basic','intermediate','advanced')),
    level_numeric INT NOT NULL CHECK (level_numeric BETWEEN 1 AND 5),
    notes TEXT,
    UNIQUE(agent_assessment_id, capability)
);

-- AI Output Provenance (NFR-11)
CREATE TABLE IF NOT EXISTS ai_output_provenance (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT REFERENCES assessments(id) ON DELETE CASCADE,
    output_type TEXT NOT NULL,
    model_id TEXT NOT NULL,
    prompt_hash TEXT NOT NULL,
    confidence_score DOUBLE PRECISION,
    human_review_status TEXT NOT NULL DEFAULT 'pending' CHECK (human_review_status IN ('pending','approved','rejected','edited')),
    reviewed_by TEXT,
    reviewed_at TIMESTAMPTZ,
    output_included_in_report BOOLEAN NOT NULL DEFAULT FALSE,
    token_count_input INT,
    token_count_output INT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- AI Cost Tracking (NFR-13)
CREATE TABLE IF NOT EXISTS ai_cost_records (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    engagement_id TEXT REFERENCES engagements(id) ON DELETE CASCADE,
    assessment_id TEXT REFERENCES assessments(id) ON DELETE CASCADE,
    provenance_id TEXT REFERENCES ai_output_provenance(id),
    feature_name TEXT NOT NULL,
    model_id TEXT NOT NULL,
    tokens_input INT NOT NULL DEFAULT 0,
    tokens_output INT NOT NULL DEFAULT 0,
    estimated_cost_usd DOUBLE PRECISION NOT NULL DEFAULT 0,
    invocation_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_budget_caps (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    engagement_id TEXT NOT NULL REFERENCES engagements(id) ON DELETE CASCADE,
    monthly_cap_usd DOUBLE PRECISION,
    alert_threshold_pct INT NOT NULL DEFAULT 80,
    cap_set_by TEXT,
    cap_set_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(engagement_id)
);

-- Value Metrics (FR-15)
CREATE TABLE IF NOT EXISTS assessment_value_metrics (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    metric_category TEXT NOT NULL,
    metric_name TEXT NOT NULL,
    metric_value DOUBLE PRECISION,
    metric_unit TEXT,
    time_saved_hours_weekly DOUBLE PRECISION,
    value_created_hours_weekly DOUBLE PRECISION,
    data_source TEXT,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, metric_name)
);

-- Value Velocity (FR-19)
CREATE TABLE IF NOT EXISTS assessment_value_velocity (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    baseline_assessment_id TEXT REFERENCES assessments(id),
    adoption_phase TEXT CHECK (adoption_phase IN ('experimentation','integration','transformation','innovation')),
    score_improvement DOUBLE PRECISION,
    business_impact_factor DOUBLE PRECISION,
    time_elapsed_months DOUBLE PRECISION,
    velocity_score DOUBLE PRECISION,
    velocity_pattern TEXT CHECK (velocity_pattern IN ('value_drip','value_stream')),
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_agent_maturity_assessment ON agent_maturity_assessments(assessment_id);
CREATE INDEX IF NOT EXISTS idx_agent_cap_scores ON agent_capability_scores(agent_assessment_id);
CREATE INDEX IF NOT EXISTS idx_ai_provenance_assessment ON ai_output_provenance(assessment_id);
CREATE INDEX IF NOT EXISTS idx_ai_provenance_review ON ai_output_provenance(human_review_status) WHERE human_review_status = 'pending';
CREATE INDEX IF NOT EXISTS idx_ai_cost_engagement ON ai_cost_records(engagement_id, invocation_timestamp);
CREATE INDEX IF NOT EXISTS idx_value_metrics_assessment ON assessment_value_metrics(assessment_id);
CREATE INDEX IF NOT EXISTS idx_value_velocity_assessment ON assessment_value_velocity(assessment_id);
