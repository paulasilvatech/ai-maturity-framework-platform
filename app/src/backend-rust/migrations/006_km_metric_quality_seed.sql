-- ============================================
-- Migration 006: KM Maturity + Metric Quality + Seed Data
-- FR-18: Knowledge Management Maturity Alignment
-- FR-20: Metric Quality & Reliability Scoring
-- Also seeds ODM mappings and industry benchmarks
-- ============================================

-- ── FR-18: Knowledge Management Maturity ────────────────

CREATE TABLE IF NOT EXISTS km_maturity_assessments (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id),
    is_enabled BOOLEAN DEFAULT FALSE,
    overall_score DOUBLE PRECISION,
    overall_level TEXT,
    misalignment_flags TEXT, -- JSON array of misalignment descriptions
    assessed_by TEXT,
    assessed_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id)
);

CREATE TABLE IF NOT EXISTS km_pillar_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    km_assessment_id TEXT NOT NULL REFERENCES km_maturity_assessments(id),
    pillar TEXT NOT NULL CHECK (pillar IN ('strategy', 'culture', 'people', 'process', 'governance', 'technology')),
    level INT NOT NULL CHECK (level BETWEEN 1 AND 5),
    level_name TEXT NOT NULL,
    notes TEXT,
    UNIQUE(km_assessment_id, pillar)
);

CREATE INDEX idx_km_assessment ON km_maturity_assessments(assessment_id);

-- ── FR-20: Metric Quality Scoring ───────────────────────

CREATE TABLE IF NOT EXISTS metric_quality_scores (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    assessment_id TEXT NOT NULL REFERENCES assessments(id),
    metric_id TEXT NOT NULL, -- refers to a question_id or capability_id
    metric_name TEXT NOT NULL,
    measurability INT CHECK (measurability BETWEEN 1 AND 5),
    correlation INT CHECK (correlation BETWEEN 1 AND 5),
    actionability INT CHECK (actionability BETWEEN 1 AND 5),
    cadence INT CHECK (cadence BETWEEN 1 AND 5),
    overall_quality DOUBLE PRECISION, -- average of 4 dimensions
    flagged BOOLEAN DEFAULT FALSE, -- true if overall_quality < 3.0
    recommendation TEXT, -- improvement suggestion
    scored_by TEXT,
    scored_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, metric_id)
);

CREATE INDEX idx_metric_quality_assessment ON metric_quality_scores(assessment_id);
CREATE INDEX idx_metric_quality_flagged ON metric_quality_scores(assessment_id) WHERE flagged = TRUE;

-- ── Seed: ODM Mappings ──────────────────────────────────
-- Maps capabilities to operational→business metrics per Gartner ODM framework

INSERT INTO odm_mappings (id, capability_id, metric_type, metric_name, business_outcome, unit, source) VALUES
(gen_random_uuid()::text, 'C1', 'operational', 'Code review turnaround time', 'Developer velocity increase', 'hours', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C1', 'business', 'Feature delivery cycle time', 'Time-to-market reduction', 'days', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C2', 'operational', 'AI pair-programming adoption rate', 'Developer productivity gain', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C2', 'leading', 'Copilot suggestion acceptance rate', 'Code quality improvement', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C3', 'operational', 'Automated test coverage', 'Defect cost avoidance', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C3', 'lagging', 'Defect escape rate', 'Quality cost reduction', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C4', 'operational', 'Tech debt ratio', 'Maintenance cost reduction', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C5', 'operational', 'Deployment frequency', 'Release velocity', 'count', 'DORA/Gartner'),
(gen_random_uuid()::text, 'C5', 'business', 'Lead time for changes', 'Time-to-market acceleration', 'hours', 'DORA/Gartner'),
(gen_random_uuid()::text, 'C6', 'operational', 'MTTR (Mean Time to Recovery)', 'Service reliability improvement', 'minutes', 'DORA/Gartner'),
(gen_random_uuid()::text, 'C6', 'lagging', 'Change failure rate', 'Operational risk reduction', 'percentage', 'DORA/Gartner'),
(gen_random_uuid()::text, 'C7', 'operational', 'Vulnerability remediation time', 'Security posture improvement', 'days', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C7', 'business', 'Critical vulnerability exposure window', 'Compliance risk reduction', 'hours', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C8', 'operational', 'Container platform adoption', 'Infrastructure modernization', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C9', 'operational', 'Golden path adoption rate', 'Developer onboarding acceleration', 'percentage', 'Gartner ODM G00821655'),
(gen_random_uuid()::text, 'C10', 'operational', 'AI agent task completion rate', 'Automation ROI', 'percentage', 'Gartner G00836131')
ON CONFLICT DO NOTHING;

-- ── Seed: Industry Benchmarks ───────────────────────────
-- Key benchmarks from SDD Section 3.2 (FR-17) research data

INSERT INTO industry_benchmarks (id, metric_name, industry, percentile_25, percentile_50, percentile_75, source, source_year) VALUES
(gen_random_uuid()::text, 'AI projects delivering measurable value', NULL, 30, 45, 65, 'IDC US53174825', 2025),
(gen_random_uuid()::text, 'GenAI embedded in SaaS adoption', NULL, 35, 53, 72, 'IDC US53184025', 2026),
(gen_random_uuid()::text, 'Agentic AI enterprise-wide deployment', NULL, 5, 17, 30, 'IDC US53184025', 2026),
(gen_random_uuid()::text, 'GenAI code modernization accuracy', NULL, 60, 80, 90, 'Gartner G00811968', 2025),
(gen_random_uuid()::text, 'GenAI code acceptance rate', NULL, 15, 30, 50, 'Gartner G00811968', 2025),
(gen_random_uuid()::text, 'Weekly hours saved by AI tools', NULL, 3.0, 5.47, 8.0, 'Gartner G00823889', 2025),
(gen_random_uuid()::text, 'Hours reinvested in value work', NULL, 0.5, 1.7, 3.5, 'Gartner G00823889', 2025),
(gen_random_uuid()::text, 'Organizations replacing SaaS lacking GenAI', NULL, 10, 22, 35, 'IDC US53184025', 2026),
(gen_random_uuid()::text, 'LLM agent failure rate (GPT-4 class)', NULL, 25, 39.4, 55, 'Gartner G00834529', 2025),
(gen_random_uuid()::text, 'Deployment frequency (elite performers)', NULL, 1, 7, 30, 'DORA 2024', 2024),
(gen_random_uuid()::text, 'Lead time for changes (elite)', NULL, 1, 24, 168, 'DORA 2024', 2024),
(gen_random_uuid()::text, 'Change failure rate (elite)', NULL, 5, 15, 30, 'DORA 2024', 2024)
ON CONFLICT DO NOTHING;
