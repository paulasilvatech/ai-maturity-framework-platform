-- ============================================
-- TEST SEED DATA — AI Maturity Assessment Platform
-- Run after migrations: psql -U postgres -d ai_maturity_db -f seed_data.sql
-- ============================================

-- Test Customers
INSERT INTO customers (id, name, industry, region, account_manager, tshirt_size, total_developers, contact_name, contact_email, notes)
VALUES
  ('cust-001', 'Contoso Corp', 'Technology', 'Americas', 'Paula Silva', 'L', 500, 'John Smith', 'john@contoso.com', 'Enterprise customer, AI transformation initiative'),
  ('cust-002', 'Fabrikam Inc', 'Financial Services', 'EMEA', 'Paula Silva', 'M', 150, 'Maria Garcia', 'maria@fabrikam.com', 'Fintech company exploring AI'),
  ('cust-003', 'Northwind Traders', 'Retail', 'APAC', 'Carlos Mendez', 'S', 50, 'Yuki Tanaka', 'yuki@northwind.com', 'Small team, first assessment')
ON CONFLICT (id) DO NOTHING;

-- Test Engagements
INSERT INTO engagements (id, customer_id, name, facilitator_id, status, language, notes)
VALUES
  ('eng-001', 'cust-001', 'AI Maturity Assessment Q1 FY26', 'paula@microsoft.com', 'active', 'en', 'Full enterprise assessment'),
  ('eng-002', 'cust-001', 'AI Maturity Re-Assessment Q3 FY26', 'paula@microsoft.com', 'active', 'en', 'Follow-up assessment'),
  ('eng-003', 'cust-002', 'Fabrikam AI Assessment', 'paula@microsoft.com', 'active', 'es', 'Spanish language assessment'),
  ('eng-004', 'cust-003', 'Northwind Quick Assessment', 'carlos@microsoft.com', 'completed', 'en', 'Completed assessment')
ON CONFLICT (id) DO NOTHING;

-- Test Assessments (various states for lifecycle testing)
INSERT INTO assessments (id, customer_id, engagement_id, version, status, scope, scope_name, total_developers, current_session, framework_version)
VALUES
  -- Contoso: 3 area assessments (multi-area testing)
  ('assess-001', 'cust-001', 'eng-001', '2.3', 'in_progress', 'organization', 'Contoso Org-Wide', 500, 2, '2.3'),
  ('assess-002', 'cust-001', 'eng-001', '2.3', 'draft', 'team', 'Platform Team', 80, 1, '2.3'),
  ('assess-003', 'cust-001', 'eng-001', '2.3', 'draft', 'team', 'Mobile Team', 40, 1, '2.3'),
  -- Contoso re-assessment
  ('assess-004', 'cust-001', 'eng-002', '2.3', 'draft', 'organization', 'Re-Assessment', 500, 1, '2.3'),
  -- Fabrikam: single assessment, in review
  ('assess-005', 'cust-002', 'eng-003', '2.3', 'review', 'organization', 'Fabrikam Full', 150, 5, '2.3'),
  -- Northwind: completed
  ('assess-006', 'cust-003', 'eng-004', '2.3', 'completed', 'organization', 'Northwind Assessment', 50, 6, '2.3')
ON CONFLICT (id) DO NOTHING;

-- Sessions for assess-001 (Contoso org-wide, in_progress)
INSERT INTO assessment_sessions (id, assessment_id, session_number, name, status)
VALUES
  ('sess-001-1', 'assess-001', 1, 'Executive Discovery', 'completed'),
  ('sess-001-2', 'assess-001', 2, 'Developer Productivity (P1)', 'in-progress'),
  ('sess-001-3', 'assess-001', 3, 'DevOps Lifecycle (P2)', 'not-started'),
  ('sess-001-4', 'assess-001', 4, 'Application Platform (P3)', 'not-started'),
  ('sess-001-5', 'assess-001', 5, 'Scoring & Gap Analysis', 'not-started'),
  ('sess-001-6', 'assess-001', 6, 'Roadmap & Next Steps', 'not-started')
ON CONFLICT (assessment_id, session_number) DO NOTHING;

-- Sessions for assess-005 (Fabrikam, in review — all sessions completed)
INSERT INTO assessment_sessions (id, assessment_id, session_number, name, status)
VALUES
  ('sess-005-1', 'assess-005', 1, 'Executive Discovery', 'completed'),
  ('sess-005-2', 'assess-005', 2, 'Developer Productivity (P1)', 'completed'),
  ('sess-005-3', 'assess-005', 3, 'DevOps Lifecycle (P2)', 'completed'),
  ('sess-005-4', 'assess-005', 4, 'Application Platform (P3)', 'completed'),
  ('sess-005-5', 'assess-005', 5, 'Scoring & Gap Analysis', 'in-progress'),
  ('sess-005-6', 'assess-005', 6, 'Roadmap & Next Steps', 'not-started')
ON CONFLICT (assessment_id, session_number) DO NOTHING;

-- Sessions for assess-006 (Northwind, completed)
INSERT INTO assessment_sessions (id, assessment_id, session_number, name, status)
VALUES
  ('sess-006-1', 'assess-006', 1, 'Executive Discovery', 'completed'),
  ('sess-006-2', 'assess-006', 2, 'Developer Productivity (P1)', 'completed'),
  ('sess-006-3', 'assess-006', 3, 'DevOps Lifecycle (P2)', 'completed'),
  ('sess-006-4', 'assess-006', 4, 'Application Platform (P3)', 'completed'),
  ('sess-006-5', 'assess-006', 5, 'Scoring & Gap Analysis', 'completed'),
  ('sess-006-6', 'assess-006', 6, 'Roadmap & Next Steps', 'completed')
ON CONFLICT (assessment_id, session_number) DO NOTHING;

-- Sample responses for assess-001 (Contoso, Pillar 1 in progress)
-- Using real question IDs from scoring-criteria.json
INSERT INTO assessment_responses (id, assessment_id, question_id, pillar, capability, selected_level, answered_by, evidence_text)
VALUES
  ('resp-001', 'assess-001', 'P1-C1-Q1', 1, 'C1', 3.0, 'john@contoso.com', 'Copilot deployed to 78% of developers'),
  ('resp-002', 'assess-001', 'P1-C1-Q2', 1, 'C1', 2.5, 'john@contoso.com', 'Dashboard shows usage metrics weekly'),
  ('resp-003', 'assess-001', 'P1-C1-Q3', 1, 'C1', 2.0, 'john@contoso.com', 'Acceptance rate around 35%'),
  ('resp-004', 'assess-001', 'P1-C1-Q4', 1, 'C1', 1.5, 'john@contoso.com', 'Chat used by ~40% of developers'),
  ('resp-005', 'assess-001', 'P1-C1-Q5', 1, 'C1', 2.0, 'john@contoso.com', 'Basic governance policy exists'),
  ('resp-006', 'assess-001', 'P1-C1-Q6', 1, 'C1', 1.0, 'john@contoso.com', 'No productivity measurement yet'),
  ('resp-007', 'assess-001', 'P1-C1-Q7', 1, 'C1', 2.0, 'john@contoso.com', 'Copilot standardized across org'),
  ('resp-008', 'assess-001', 'P1-C2-Q1', 1, 'C2', 3.0, 'john@contoso.com', 'Dev containers used org-wide'),
  ('resp-009', 'assess-001', 'P1-C2-Q2', 1, 'C2', 2.5, 'john@contoso.com', 'Time to first commit < 2 days'),
  ('resp-010', 'assess-001', 'P1-C2-Q3', 1, 'C2', 3.0, 'john@contoso.com', 'Codespaces deployed for remote'),
  ('resp-011', 'assess-001', 'P1-C3-Q1', 1, 'C3', 2.0, 'john@contoso.com', 'PR review time ~24 hours'),
  ('resp-012', 'assess-001', 'P1-C3-Q2', 1, 'C3', 1.5, 'john@contoso.com', 'Some AI-assisted reviews')
ON CONFLICT (assessment_id, question_id) DO NOTHING;

-- Sample responses for assess-005 (Fabrikam, full assessment in review)
INSERT INTO assessment_responses (id, assessment_id, question_id, pillar, capability, selected_level, answered_by, evidence_text)
VALUES
  ('resp-101', 'assess-005', 'P1-C1-Q1', 1, 'C1', 2.0, 'maria@fabrikam.com', '45% Copilot adoption'),
  ('resp-102', 'assess-005', 'P1-C1-Q2', 1, 'C1', 1.5, 'maria@fabrikam.com', 'Basic usage dashboard'),
  ('resp-103', 'assess-005', 'P1-C2-Q1', 1, 'C2', 1.0, 'maria@fabrikam.com', 'Manual setup still common'),
  ('resp-104', 'assess-005', 'P1-C3-Q1', 1, 'C3', 2.5, 'maria@fabrikam.com', 'Good PR review process'),
  ('resp-105', 'assess-005', 'P2-C1-Q1', 2, 'C1', 3.0, 'maria@fabrikam.com', 'Strong CI/CD pipeline'),
  ('resp-106', 'assess-005', 'P2-C2-Q1', 2, 'C2', 2.0, 'maria@fabrikam.com', 'Test automation at 60%'),
  ('resp-107', 'assess-005', 'P2-C3-Q1', 2, 'C3', 3.5, 'maria@fabrikam.com', 'GHAS fully deployed'),
  ('resp-108', 'assess-005', 'P3-C1-Q1', 3, 'C1', 2.0, 'maria@fabrikam.com', 'Azure-based infra'),
  ('resp-109', 'assess-005', 'P3-C2-Q1', 3, 'C2', 1.0, 'maria@fabrikam.com', 'No IDP yet')
ON CONFLICT (assessment_id, question_id) DO NOTHING;

-- Capability targets for assess-005 (Fabrikam)
INSERT INTO capability_targets (id, assessment_id, capability_id, target_level, source)
VALUES
  ('tgt-001', 'assess-005', 'C1', 3.0, 'manual'),
  ('tgt-002', 'assess-005', 'C2', 2.5, 'manual'),
  ('tgt-003', 'assess-005', 'C3', 3.0, 'strategy')
ON CONFLICT (assessment_id, capability_id) DO NOTHING;

-- Score override for assess-005
INSERT INTO score_overrides (id, assessment_id, question_id, original_level, adjusted_level, adjusted_by, reason)
VALUES
  ('ovr-001', 'assess-005', 'P2-C3-Q1', 3.5, 3.0, 'paula@microsoft.com', 'GHAS deployed but not fully configured — adjusted down from L4 to L3')
ON CONFLICT DO NOTHING;

-- Audit log entries
INSERT INTO audit_log (id, entity_type, entity_id, action, actor_email, actor_role, details)
VALUES
  (gen_random_uuid()::text, 'customer', 'cust-001', 'created', 'paula@microsoft.com', 'facilitator', '{"name": "Contoso Corp"}'),
  (gen_random_uuid()::text, 'engagement', 'eng-001', 'created', 'paula@microsoft.com', 'facilitator', '{"name": "AI Maturity Assessment Q1 FY26"}'),
  (gen_random_uuid()::text, 'assessment', 'assess-001', 'created', 'paula@microsoft.com', 'facilitator', '{"scope": "organization"}'),
  (gen_random_uuid()::text, 'assessment', 'assess-005', 'status_change', 'paula@microsoft.com', 'facilitator', '{"new_status": "review"}'),
  (gen_random_uuid()::text, 'assessment', 'assess-005', 'score_override', 'paula@microsoft.com', 'facilitator', '{"question_id": "P2-C3-Q1", "adjusted_level": 3.0}')
ON CONFLICT DO NOTHING;

-- Test Users reference (these map to JWT roles in Azure AD)
-- Admin: admin@microsoft.com (roles: ["admin"])
-- Facilitator: paula@microsoft.com (roles: ["facilitator"])
-- Assessment Lead: john@contoso.com (roles: ["assessment_lead"])
-- Customer/Respondent: maria@fabrikam.com (roles: ["customer"])
-- Viewer: viewer@microsoft.com (roles: ["viewer"])
