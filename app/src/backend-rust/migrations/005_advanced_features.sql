-- Migration 005: Advanced features — comparison, ODM values, evidence links

-- Assessment Comparison (FR-05)
CREATE TABLE IF NOT EXISTS assessment_comparisons (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    baseline_assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    retest_assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    capability_id TEXT NOT NULL,
    baseline_score DOUBLE PRECISION NOT NULL,
    retest_score DOUBLE PRECISION NOT NULL,
    delta DOUBLE PRECISION NOT NULL,
    time_elapsed_months DOUBLE PRECISION,
    improvement_rate DOUBLE PRECISION,
    regressed BOOLEAN NOT NULL DEFAULT FALSE,
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(baseline_assessment_id, retest_assessment_id, capability_id)
);

-- ODM Measured Values (FR-11 enrichment)
CREATE TABLE IF NOT EXISTS assessment_odm_values (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
    odm_mapping_id TEXT REFERENCES odm_mappings(id),
    metric_name TEXT NOT NULL,
    measured_value DOUBLE PRECISION,
    measured_unit TEXT,
    data_source TEXT,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(assessment_id, metric_name)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_comparisons_baseline ON assessment_comparisons(baseline_assessment_id);
CREATE INDEX IF NOT EXISTS idx_comparisons_retest ON assessment_comparisons(retest_assessment_id);
CREATE INDEX IF NOT EXISTS idx_odm_values_assessment ON assessment_odm_values(assessment_id);
