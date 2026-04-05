-- Migration 003: Normalize JSONB to relational tables + add engagement layer
-- Runs in a single transaction — rolls back fully on any failure

-- ============================================
-- PHASE A: New tables
-- ============================================

CREATE TABLE engagements (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    facilitator_id TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','completed','cancelled')),
    language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en','es','pt-br')),
    started_at TIMESTAMPTZ,
    target_completion TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE assessment_sessions (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    session_number INT NOT NULL CHECK (session_number BETWEEN 1 AND 6),
    name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'not-started' CHECK (status IN ('not-started','scheduled','in-progress','completed','skipped')),
    scheduled_date TIMESTAMPTZ,
    completed_date TIMESTAMPTZ,
    notes TEXT,
    UNIQUE(assessment_id, session_number)
);

CREATE TABLE assessment_responses (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    pillar INT NOT NULL CHECK (pillar BETWEEN 1 AND 3),
    capability TEXT NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL DEFAULT 0 CHECK (selected_level >= 0 AND selected_level <= 4),
    original_level DOUBLE PRECISION,
    evidence_text TEXT,
    notes TEXT,
    adjustment_reason TEXT,
    adjusted_by TEXT,
    answered_by TEXT NOT NULL DEFAULT '',
    answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

CREATE TABLE assessment_evidence_files (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    response_id TEXT NOT NULL REFERENCES assessment_responses(id) ON DELETE CASCADE,
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL,
    blob_path TEXT NOT NULL,
    uploaded_by TEXT NOT NULL,
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE assessment_evidence_links (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    response_id TEXT NOT NULL REFERENCES assessment_responses(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    title TEXT,
    added_by TEXT NOT NULL,
    added_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE capability_targets (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    capability_id TEXT NOT NULL,
    target_level DOUBLE PRECISION NOT NULL DEFAULT 3.0,
    source TEXT NOT NULL DEFAULT 'default' CHECK (source IN ('default','manual','strategy')),
    set_by TEXT,
    UNIQUE(assessment_id, capability_id)
);

CREATE TABLE assessment_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    pillar INT NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    level TEXT NOT NULL,
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, pillar)
);

CREATE TABLE capability_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    capability_id TEXT NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    level TEXT NOT NULL,
    gap_to_target DOUBLE PRECISION,
    gap_priority TEXT CHECK (gap_priority IN ('P0','P1','P2','P3')),
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, capability_id)
);

CREATE TABLE question_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    weight DOUBLE PRECISION NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL,
    weighted_score DOUBLE PRECISION NOT NULL,
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

CREATE TABLE score_overrides (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    original_level DOUBLE PRECISION NOT NULL,
    adjusted_level DOUBLE PRECISION NOT NULL,
    adjusted_by TEXT NOT NULL,
    adjusted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    reason TEXT NOT NULL
);

CREATE TABLE audit_log (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    action TEXT NOT NULL,
    actor_email TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE generated_reports (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    report_type TEXT NOT NULL,
    format TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    blob_path TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','generating','completed','failed')),
    generated_by TEXT,
    generated_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notifications (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT REFERENCES assessments(id) ON DELETE CASCADE,
    session_id TEXT REFERENCES assessment_sessions(id) ON DELETE CASCADE,
    recipient_email TEXT NOT NULL,
    notification_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','sent','failed')),
    scheduled_for TIMESTAMPTZ NOT NULL,
    sent_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE export_jobs (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    requested_by TEXT NOT NULL,
    export_type TEXT NOT NULL,
    scope_entity_type TEXT,
    scope_entity_id TEXT,
    format TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','processing','completed','failed')),
    blob_path TEXT,
    error_message TEXT,
    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE TABLE odm_mappings (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    capability_id TEXT NOT NULL,
    metric_type TEXT NOT NULL,
    metric_name TEXT NOT NULL,
    business_outcome TEXT,
    unit TEXT,
    source TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE industry_benchmarks (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    metric_name TEXT NOT NULL,
    industry TEXT,
    percentile_25 DOUBLE PRECISION,
    percentile_50 DOUBLE PRECISION,
    percentile_75 DOUBLE PRECISION,
    source TEXT NOT NULL,
    source_year INT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE strategy_business_cases (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT REFERENCES assessments(id) ON DELETE CASCADE,
    strategy_id TEXT NOT NULL,
    case_type TEXT NOT NULL CHECK (case_type IN ('defend','extend','upend')),
    estimated_roi TEXT,
    rationale TEXT,
    classified_by TEXT,
    classified_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- PHASE B: ALTER assessments table
-- ============================================

ALTER TABLE assessments
    ADD COLUMN engagement_id TEXT REFERENCES engagements(id),
    ADD COLUMN scope TEXT NOT NULL DEFAULT 'organization' CHECK (scope IN ('organization','team','department')),
    ADD COLUMN scope_name TEXT,
    ADD COLUMN total_developers INT NOT NULL DEFAULT 0,
    ADD COLUMN framework_version TEXT NOT NULL DEFAULT '2.3',
    ADD COLUMN pe_readiness_score DOUBLE PRECISION,
    ADD COLUMN pe_readiness_level TEXT,
    ADD COLUMN baseline_assessment_id TEXT REFERENCES assessments(id),
    ADD COLUMN assessment_sequence INT NOT NULL DEFAULT 1,
    ADD COLUMN reopened_at TIMESTAMPTZ,
    ADD COLUMN reopened_by TEXT,
    ADD COLUMN reopened_justification TEXT;

ALTER TABLE assessments
    ADD CONSTRAINT chk_assessment_status
    CHECK (status IN ('draft','in_progress','scoring','review','completed','archived','reopened'));

ALTER TABLE customers
    ADD COLUMN deleted_at TIMESTAMPTZ,
    ADD COLUMN anonymized_at TIMESTAMPTZ,
    ADD COLUMN is_anonymized BOOLEAN NOT NULL DEFAULT FALSE;

-- ============================================
-- PHASE C: ETL — migrate JSONB to normalized tables
-- ============================================

INSERT INTO assessment_sessions (assessment_id, session_number, name, status, scheduled_date, completed_date, notes)
SELECT
    a.id,
    (s->>'session')::int,
    s->>'name',
    COALESCE(s->>'status', 'not-started'),
    (s->>'scheduled_date')::timestamptz,
    (s->>'completed_date')::timestamptz,
    s->>'notes'
FROM assessments a,
     jsonb_array_elements(a.sessions) AS s
WHERE jsonb_array_length(a.sessions) > 0
ON CONFLICT (assessment_id, session_number) DO NOTHING;

INSERT INTO assessment_responses (assessment_id, question_id, pillar, capability, selected_level, evidence_text, notes, answered_at)
SELECT
    a.id,
    r->>'question_id',
    (r->>'pillar')::int,
    r->>'capability',
    COALESCE((r->>'selected_level')::double precision, 0),
    r->>'evidence',
    r->>'notes',
    COALESCE((r->>'answered_at')::timestamptz, NOW())
FROM assessments a,
     jsonb_array_elements(a.responses) AS r
WHERE jsonb_array_length(a.responses) > 0
ON CONFLICT (assessment_id, question_id) DO NOTHING;

-- ============================================
-- PHASE D: DROP JSONB columns
-- ============================================

ALTER TABLE assessments DROP COLUMN IF EXISTS sessions;
ALTER TABLE assessments DROP COLUMN IF EXISTS responses;
ALTER TABLE assessments DROP COLUMN IF EXISTS scores;

-- ============================================
-- PHASE E: Indexes
-- ============================================

CREATE INDEX idx_engagements_customer ON engagements(customer_id);
CREATE INDEX idx_assessments_engagement ON assessments(engagement_id);
CREATE INDEX idx_sessions_assessment ON assessment_sessions(assessment_id);
CREATE INDEX idx_responses_assessment ON assessment_responses(assessment_id);
CREATE INDEX idx_responses_capability ON assessment_responses(assessment_id, capability);
CREATE INDEX idx_responses_pillar ON assessment_responses(assessment_id, pillar);
CREATE INDEX idx_evidence_files_response ON assessment_evidence_files(response_id);
CREATE INDEX idx_evidence_links_response ON assessment_evidence_links(response_id);
CREATE INDEX idx_targets_assessment ON capability_targets(assessment_id);
CREATE INDEX idx_scores_assessment ON assessment_scores(assessment_id);
CREATE INDEX idx_cap_scores_assessment ON capability_scores(assessment_id);
CREATE INDEX idx_q_scores_assessment ON question_scores(assessment_id);
CREATE INDEX idx_overrides_assessment ON score_overrides(assessment_id);
CREATE INDEX idx_audit_entity ON audit_log(entity_type, entity_id);
CREATE INDEX idx_audit_actor ON audit_log(actor_email);
CREATE INDEX idx_audit_created ON audit_log(created_at);
CREATE INDEX idx_reports_assessment ON generated_reports(assessment_id);
CREATE INDEX idx_notifications_pending ON notifications(scheduled_for) WHERE status = 'pending';
CREATE INDEX idx_customers_pending_anon ON customers(deleted_at) WHERE deleted_at IS NOT NULL AND anonymized_at IS NULL;
