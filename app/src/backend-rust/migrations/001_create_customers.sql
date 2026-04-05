CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  industry TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  account_manager TEXT NOT NULL DEFAULT '',
  tshirt_size TEXT NOT NULL DEFAULT 'M',
  total_developers INTEGER NOT NULL DEFAULT 0,
  contact_name TEXT,
  contact_email TEXT,
  account_team JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
