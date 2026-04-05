-- ============================================
-- Migration 007: Extend AI Cost Tables (NFR-13)
-- Tables ai_cost_records and ai_budget_caps already exist from migration 004.
-- This migration adds missing columns needed by the NFR-13 API endpoints.
-- ============================================

-- ── Extend ai_cost_records with additional tracking columns ──

ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS model_name TEXT;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS operation TEXT;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS input_tokens INT NOT NULL DEFAULT 0;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS output_tokens INT NOT NULL DEFAULT 0;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS cost_usd DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS duration_ms INT;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS metadata TEXT;
ALTER TABLE ai_cost_records ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

-- Backfill model_name from model_id where NULL
UPDATE ai_cost_records SET model_name = model_id WHERE model_name IS NULL AND model_id IS NOT NULL;
-- Backfill operation from feature_name where NULL
UPDATE ai_cost_records SET operation = feature_name WHERE operation IS NULL AND feature_name IS NOT NULL;
-- Backfill cost_usd from estimated_cost_usd where 0
UPDATE ai_cost_records SET cost_usd = estimated_cost_usd WHERE cost_usd = 0.0 AND estimated_cost_usd > 0;
-- Backfill token columns from original columns
UPDATE ai_cost_records SET input_tokens = tokens_input WHERE input_tokens = 0 AND tokens_input > 0;
UPDATE ai_cost_records SET output_tokens = tokens_output WHERE output_tokens = 0 AND tokens_output > 0;
-- Backfill created_at from invocation_timestamp
UPDATE ai_cost_records SET created_at = invocation_timestamp WHERE created_at IS NULL AND invocation_timestamp IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_ai_cost_assessment ON ai_cost_records(assessment_id);
CREATE INDEX IF NOT EXISTS idx_ai_cost_created ON ai_cost_records(created_at);

-- ── Extend ai_budget_caps with customer-level columns ──

ALTER TABLE ai_budget_caps ADD COLUMN IF NOT EXISTS customer_id TEXT REFERENCES customers(id);
ALTER TABLE ai_budget_caps ADD COLUMN IF NOT EXISTS current_month_usage DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE ai_budget_caps ADD COLUMN IF NOT EXISTS is_hard_cap BOOLEAN DEFAULT FALSE;
ALTER TABLE ai_budget_caps ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Create unique index on customer_id (partial — only for non-null customer_id)
CREATE UNIQUE INDEX IF NOT EXISTS idx_ai_budget_caps_customer ON ai_budget_caps(customer_id) WHERE customer_id IS NOT NULL;
