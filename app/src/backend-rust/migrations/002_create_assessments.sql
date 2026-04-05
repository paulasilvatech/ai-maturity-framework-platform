CREATE TABLE IF NOT EXISTS assessments (
  id TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  version TEXT NOT NULL DEFAULT '2.3',
  status TEXT NOT NULL DEFAULT 'draft',
  current_session INTEGER NOT NULL DEFAULT 1,
  sessions JSONB NOT NULL DEFAULT '[]'::jsonb,
  responses JSONB NOT NULL DEFAULT '[]'::jsonb,
  scores JSONB NOT NULL DEFAULT '[]'::jsonb,
  overall_score DOUBLE PRECISION,
  overall_level TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_assessments_customer_id ON assessments(customer_id);
CREATE INDEX IF NOT EXISTS idx_assessments_status ON assessments(status);
