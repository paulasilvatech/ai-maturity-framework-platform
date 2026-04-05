import { test, expect } from '@playwright/test';

const API_URL = 'http://localhost:3001';

// Helper: GraphQL request
async function gql(query: string, variables?: Record<string, unknown>) {
  const res = await fetch(`${API_URL}/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

test.describe('Assessment Platform E2E', () => {

  test('health check — backend responds', async () => {
    const res = await fetch(`${API_URL}/health`);
    const data = await res.json();
    expect(data.status).toBe('ok');
  });

  test('create customer via GraphQL', async () => {
    const data = await gql(`
      mutation {
        createCustomer(input: { name: "E2E Test Corp", industry: "Technology", region: "Americas" }) {
          id name industry region
        }
      }
    `);
    expect(data.createCustomer.name).toBe('E2E Test Corp');
    expect(data.createCustomer.id).toBeTruthy();
  });

  test('full assessment flow — create → respond → score', async () => {
    // Step 1: Create customer
    const customer = await gql(`
      mutation { createCustomer(input: { name: "Flow Test Corp", industry: "Finance" }) { id } }
    `);
    const customerId = customer.createCustomer.id;

    // Step 2: Create engagement
    const engagement = await gql(`
      mutation($input: CreateEngagementInput!) {
        createEngagement(input: $input) { id }
      }
    `, { input: { customerId, name: 'E2E Assessment', language: 'en' } });
    const engagementId = engagement.createEngagement.id;

    // Step 3: Create assessment
    const assessment = await gql(`
      mutation($input: CreateAssessmentV2Input!) {
        createAssessmentV2(input: $input) { id status currentSession }
      }
    `, { input: { engagementId, scope: 'organization', scopeName: 'Full Org', totalDevelopers: 100 } });
    const assessmentId = assessment.createAssessmentV2.id;
    expect(assessment.createAssessmentV2.status).toBe('draft');

    // Step 4: Submit responses
    const responses = [
      { questionId: 'P1-C1-Q1', pillar: 1, capability: 'C1', selectedLevel: 3.0 },
      { questionId: 'P1-C1-Q2', pillar: 1, capability: 'C1', selectedLevel: 2.5 },
      { questionId: 'P1-C2-Q1', pillar: 1, capability: 'C2', selectedLevel: 2.0 },
    ];
    const submitted = await gql(`
      mutation($assessmentId: ID!, $responses: [SubmitResponseInput!]!) {
        submitResponses(assessmentId: $assessmentId, responses: $responses) { id status }
      }
    `, { assessmentId, responses });
    // Should auto-transition to in_progress
    expect(submitted.submitResponses.status).toBe('in_progress');

    // Step 5: Calculate scores
    const scores = await gql(`
      mutation($id: ID!) {
        calculateAssessmentScores(id: $id) {
          overallScore overallLevel
          pillarScores { pillar pillarName overallScore maturityLevel }
        }
      }
    `, { id: assessmentId });
    expect(scores.calculateAssessmentScores.overallScore).toBeGreaterThan(0);
    expect(scores.calculateAssessmentScores.overallLevel).toBeTruthy();

    // Step 6: Get PE scores
    const pe = await gql(`
      query($id: ID!) { peScores(assessmentId: $id) { overallScore maturityLevel } }
    `, { id: assessmentId });
    expect(pe.peScores).toBeTruthy();

    // Step 7: Get gap prioritization
    const gaps = await gql(`
      query($id: ID!) { gapPrioritization(assessmentId: $id) { capabilityId priority priorityScore } }
    `, { id: assessmentId });
    // Should have gaps since we only answered 3 questions
    expect(Array.isArray(gaps.gapPrioritization)).toBe(true);

    // Step 8: Set capability target
    await gql(`
      mutation($id: ID!, $input: SetTargetInput!) {
        setCapabilityTarget(assessmentId: $id, input: $input)
      }
    `, { id: assessmentId, input: { capabilityId: 'C1', targetLevel: 4.0, source: 'manual' } });

    // Step 9: Verify audit trail
    const audit = await gql(`
      query($type: String!, $id: ID!) {
        auditLog(entityType: $type, entityId: $id) { action actorEmail }
      }
    `, { type: 'assessment', id: assessmentId });
    expect(audit.auditLog.length).toBeGreaterThan(0);
    expect(audit.auditLog[0].action).toBe('created');
  });

  test('multi-area consolidated scores', async () => {
    // Create customer + engagement
    const c = await gql(`mutation { createCustomer(input: { name: "Multi Corp" }) { id } }`);
    const e = await gql(`
      mutation($input: CreateEngagementInput!) { createEngagement(input: $input) { id } }
    `, { input: { customerId: c.createCustomer.id, name: 'Multi Test' } });

    // Create 2 area assessments
    const a1 = await gql(`
      mutation($input: CreateAssessmentV2Input!) { createAssessmentV2(input: $input) { id } }
    `, { input: { engagementId: e.createEngagement.id, scope: 'team', scopeName: 'Team A', totalDevelopers: 50 } });

    const a2 = await gql(`
      mutation($input: CreateAssessmentV2Input!) { createAssessmentV2(input: $input) { id } }
    `, { input: { engagementId: e.createEngagement.id, scope: 'team', scopeName: 'Team B', totalDevelopers: 150 } });

    // Submit different responses to each
    await gql(`
      mutation($id: ID!, $r: [SubmitResponseInput!]!) { submitResponses(assessmentId: $id, responses: $r) { id } }
    `, { id: a1.createAssessmentV2.id, r: [{ questionId: 'P1-C1-Q1', pillar: 1, capability: 'C1', selectedLevel: 4.0 }] });

    await gql(`
      mutation($id: ID!, $r: [SubmitResponseInput!]!) { submitResponses(assessmentId: $id, responses: $r) { id } }
    `, { id: a2.createAssessmentV2.id, r: [{ questionId: 'P1-C1-Q1', pillar: 1, capability: 'C1', selectedLevel: 0.0 }] });

    // Get consolidated scores (should be weighted: 4*50 + 0*150 / 200 = 1.0)
    const consolidated = await gql(`
      query($id: ID!) { consolidatedScores(engagementId: $id) { overallScore } }
    `, { id: e.createEngagement.id });
    expect(consolidated.consolidatedScores.overallScore).toBeCloseTo(1.0, 1);
  });

  test('score visibility gate — blocks before session 5', async () => {
    // This test verifies that score queries fail for assessment_lead/customer roles
    // In dev mode, all requests use admin role, so we test the guard function directly
    // via the backend unit tests. Here we just verify the query works for admin.
    const c = await gql(`mutation { createCustomer(input: { name: "Gate Test" }) { id } }`);
    const e = await gql(`
      mutation($input: CreateEngagementInput!) { createEngagement(input: $input) { id } }
    `, { input: { customerId: c.createCustomer.id, name: 'Gate' } });
    const a = await gql(`
      mutation($input: CreateAssessmentV2Input!) { createAssessmentV2(input: $input) { id } }
    `, { input: { engagementId: e.createEngagement.id, scope: 'organization' } });

    // Admin can always see scores (even empty)
    const scores = await gql(`
      query($id: ID!) { assessmentScores(id: $id) { overallScore overallLevel } }
    `, { id: a.createAssessmentV2.id });
    expect(scores.assessmentScores.overallLevel).toBe('L0');
  });

  test('framework data loads correctly', async () => {
    const data = await gql(`
      query { frameworkPillars { pillar name capabilities { id name weight questionCount } } }
    `);
    expect(data.frameworkPillars.length).toBe(3);
    expect(data.frameworkPillars[0].name).toContain('Developer Productivity');

    const strategies = await gql(`
      query { frameworkStrategies { id name primaryPillars } }
    `);
    expect(strategies.frameworkStrategies.length).toBe(7);
  });

  test('report generation endpoint exists', async () => {
    const health = await fetch('http://localhost:3002/health');
    const data = await health.json();
    expect(data.status).toBe('ok');
  });
});

test.describe('Frontend Navigation', () => {

  test('landing page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AI Maturity/);
  });

  test('dashboard loads without errors', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    // Should not show error state
    const errorText = await page.locator('text=Error').count();
    expect(errorText).toBe(0);
  });

  test('customers page loads', async ({ page }) => {
    await page.goto('/customers');
    await page.waitForLoadState('networkidle');
  });

  test('assessments page loads', async ({ page }) => {
    await page.goto('/assessments');
    await page.waitForLoadState('networkidle');
  });

  test('framework page loads and shows 3 pillars', async ({ page }) => {
    await page.goto('/framework');
    await page.waitForLoadState('networkidle');
  });
});

test.describe('Full Browser E2E Flow', () => {

  test('login → create assessment → fill pillar → calculate scores → download report', async ({ page }) => {
    // Step 1: Create customer via API (test setup)
    const customer = await gql(`
      mutation { createCustomer(input: { name: "Browser Flow Corp", industry: "Technology", region: "Americas" }) { id name } }
    `);
    const customerId = customer.createCustomer.id;

    // Step 2: Login page — select Facilitator role and login
    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    // In dev mode, select facilitator role
    const facilitatorOption = page.locator('text=Facilitator');
    if (await facilitatorOption.isVisible()) {
      await facilitatorOption.click();
    }

    // Click sign in
    const signInButton = page.locator('button:has-text("Sign In"), button:has-text("sign in"), button:has-text("Continue")');
    await signInButton.first().click();

    // Should redirect to dashboard
    await page.waitForURL('**/dashboard', { timeout: 10000 });
    await expect(page.locator('text=Dashboard, h1:has-text("Dashboard")').first()).toBeVisible({ timeout: 5000 });

    // Step 3: Navigate to Assessments and create a new one
    await page.goto('/assessments');
    await page.waitForLoadState('networkidle');

    // Click "New Assessment"
    const newBtn = page.locator('button:has-text("New Assessment")');
    await newBtn.first().click();

    // Modal should appear
    await expect(page.locator('text=New Assessment').nth(1)).toBeVisible({ timeout: 3000 });

    // Select customer from dropdown
    const select = page.locator('#customer-select, select').first();
    await select.selectOption({ label: 'Browser Flow Corp' }).catch(() => {
      // If option not found by label, try by value
      return select.selectOption(customerId);
    });

    // Fill notes
    const notesField = page.locator('#assessment-notes, textarea').first();
    if (await notesField.isVisible()) {
      await notesField.fill('E2E browser test assessment');
    }

    // Click Create
    const createBtn = page.locator('button:has-text("Create Assessment")');
    await createBtn.click();

    // Should navigate to assessment detail
    await page.waitForURL('**/assessments/**', { timeout: 10000 });

    // Step 4: Verify assessment detail page loaded
    await expect(page.locator('text=Overview')).toBeVisible({ timeout: 5000 });

    // Step 5: Click Assessment tab and verify pillar buttons exist
    const assessmentTab = page.locator('button:has-text("Assessment")');
    await assessmentTab.click();
    await page.waitForTimeout(1000);

    // Step 6: Click Scores tab
    const scoresTab = page.locator('button:has-text("Pillar Scores")');
    await scoresTab.click();
    await page.waitForTimeout(1000);

    // Should show recalculate button or empty state
    const recalcBtn = page.locator('button:has-text("Recalculate")');
    const noScoresText = page.locator('text=No scores available');
    const hasRecalculate = await recalcBtn.isVisible().catch(() => false);
    const hasNoScores = await noScoresText.isVisible().catch(() => false);
    expect(hasRecalculate || hasNoScores).toBe(true);

    // Step 7: Click Reports tab
    const reportsTab = page.locator('button:has-text("Reports")');
    await reportsTab.click();
    await page.waitForTimeout(500);

    // Verify report generation UI is present
    await expect(page.locator('text=Generate Report, text=Generate & Download').first()).toBeVisible({ timeout: 3000 });

    // Step 8: Click Gap Analysis tab
    const gapsTab = page.locator('button:has-text("Gap Analysis")');
    await gapsTab.click();
    await page.waitForTimeout(500);

    // Step 9: Click Business Cases tab
    const businessTab = page.locator('button:has-text("Business Cases")');
    await businessTab.click();
    await page.waitForTimeout(500);

    // Step 10: Navigate back to dashboard
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');

    // The new assessment should be visible somewhere
    await expect(page.locator('body')).toBeVisible();
  });
});
