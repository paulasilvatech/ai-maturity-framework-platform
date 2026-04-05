// ──────────────────────────────────────────────────────────────
// API Client
// Typed HTTP client for backend communication
// ──────────────────────────────────────────────────────────────

import type {
  Customer,
  Assessment,
  PillarScore,
  PillarReference,
  Strategy,
  MaturityLevel,
  Engagement,
} from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL || '';

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

function mapAssessmentStatus(status: string): Assessment['status'] {
  if (status === 'draft') return 'not_started';
  if (status === 'in-progress') return 'in_progress';
  if (status === 'completed') return 'completed';
  return 'analysis';
}

function mapSessionStatus(status: string): 'not_started' | 'scheduled' | 'in_progress' | 'completed' {
  if (status === 'not-started') return 'not_started';
  if (status === 'in-progress') return 'in_progress';
  return status as 'not_started' | 'scheduled' | 'in_progress' | 'completed';
}

async function graphqlRequest<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const url = `${BASE}/graphql`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // In dev mode, no auth token needed (backend bypasses)
  // In production, inject MSAL token via interceptor
  const token =
    typeof window !== 'undefined'
      ? sessionStorage.getItem('msal_access_token')
      : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  });

  const body: GraphQLResponse<T> = await res.json();

  if (body.errors?.length) {
    throw new Error(body.errors[0]?.message || `Request failed: ${res.status}`);
  }

  if (!body.data) {
    throw new Error('No data returned from GraphQL API');
  }

  return body.data;
}

// ── Customers ────────────────────────────────────────────────

export const customers = {
  list: async (search?: string) => {
    const result = await graphqlRequest<{ customers: Customer[] }>(`
      query Customers($search: String) {
        customers(search: $search) {
          id name industry region contactName contactEmail accountTeam notes createdAt updatedAt
        }
      }
    `, { search });
    return result.customers;
  },

  get: async (id: string) => {
    const result = await graphqlRequest<{ customer: Customer }>(`
      query Customer($id: ID!) {
        customer(id: $id) {
          id
          name
          industry
          region
          contactName
          contactEmail
          accountTeam
          notes
          createdAt
          updatedAt
        }
      }
    `, { id });
    return result.customer;
  },

  create: async (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
    const result = await graphqlRequest<{ createCustomer: Customer }>(`
      mutation CreateCustomer($input: CreateCustomerInput!) {
        createCustomer(input: $input) {
          id
          name
          industry
          region
          contactName
          contactEmail
          accountTeam
          notes
          createdAt
          updatedAt
        }
      }
    `, { input: data });
    return result.createCustomer;
  },

  update: async (id: string, data: Partial<Customer>) => {
    const result = await graphqlRequest<{ updateCustomer: Customer }>(`
      mutation UpdateCustomer($id: ID!, $input: UpdateCustomerInput!) {
        updateCustomer(id: $id, input: $input) {
          id name industry region contactName contactEmail accountTeam notes createdAt updatedAt
        }
      }
    `, { id, input: data });
    return result.updateCustomer;
  },

  delete: async (id: string) => {
    await graphqlRequest<{ deleteCustomer: boolean }>(`
      mutation DeleteCustomer($id: ID!) {
        deleteCustomer(id: $id)
      }
    `, { id });
  },
};

// ── Assessments ──────────────────────────────────────────────

export const assessments = {
  list: async (status?: string) => {
    const result = await graphqlRequest<{
      assessments: Array<{
        id: string;
        customerId: string;
        status: string;
        currentSession: number;
        overallScore?: number;
        overallLevel?: string;
        updatedAt: string;
      }>;
    }>(`
      query Assessments($status: String) {
        assessments(status: $status) {
          id
          customerId
          status
          currentSession
          overallScore
          overallLevel
          updatedAt
        }
      }
    `, { status });

    return result.assessments.map((assessment) => ({
      id: assessment.id,
      customerId: assessment.customerId,
      facilitatorId: 'n/a',
      status: mapAssessmentStatus(assessment.status),
      currentSession: `S${assessment.currentSession}`,
      sessions: [],
      overallScore: assessment.overallScore,
      overallLevel: assessment.overallLevel as Assessment['overallLevel'],
      notes: '',
      createdAt: assessment.updatedAt,
      updatedAt: assessment.updatedAt,
    }));
  },

  get: async (id: string) => {
    const result = await graphqlRequest<{
      assessment: {
        id: string;
        customerId: string;
        version: string;
        status: string;
        currentSession: number;
        sessions: Array<{
          session: number;
          name: string;
          status: string;
          scheduledDate?: string;
          completedDate?: string;
          notes?: string;
        }>;
        createdAt: string;
        updatedAt: string;
      };
    }>(`
      query Assessment($id: ID!) {
        assessment(id: $id) {
          id
          customerId
          version
          status
          currentSession
          sessions {
            session
            name
            status
            scheduledDate
            completedDate
            notes
          }
          createdAt
          updatedAt
        }
      }
    `, { id });

    const assessment = result.assessment;
    return {
      id: assessment.id,
      customerId: assessment.customerId,
      facilitatorId: 'n/a',
      status: mapAssessmentStatus(assessment.status),
      currentSession: `S${assessment.currentSession}`,
      sessions: assessment.sessions.map((session) => ({
        sessionId: String(session.session),
        name: session.name,
        focus: '',
        status: mapSessionStatus(session.status),
        scheduledDate: session.scheduledDate,
        completedDate: session.completedDate,
        notes: session.notes || '',
      })),
      notes: '',
      createdAt: assessment.createdAt,
      updatedAt: assessment.updatedAt,
    } as Assessment;
  },

  create: async (data: { customerId: string; notes?: string }) => {
    const result = await graphqlRequest<{ createAssessment: { id: string } & Assessment }>(`
      mutation CreateAssessment($input: CreateAssessmentInput!) {
        createAssessment(input: $input) {
          id
          customerId
          status
          currentSession
          createdAt
          updatedAt
        }
      }
    `, { input: { customerId: data.customerId } });

    const created = result.createAssessment;
    return {
      id: created.id,
      customerId: created.customerId,
      facilitatorId: 'n/a',
      status: mapAssessmentStatus((created as unknown as { status: string }).status),
      currentSession: `S${(created as unknown as { currentSession: number }).currentSession}`,
      sessions: [],
      notes: data.notes || '',
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
    } as Assessment;
  },

  update: async (id: string, data: Partial<Assessment>) => {
    const result = await graphqlRequest<{ updateAssessment: { id: string; status: string } }>(`
      mutation UpdateAssessment($id: ID!, $input: UpdateAssessmentInput!) {
        updateAssessment(id: $id, input: $input) { id status }
      }
    `, { id, input: { status: data.status, notes: data.notes } });
    return assessments.get(result.updateAssessment.id);
  },

  updateSession: (
    id: string,
    data: { sessionId: string; status: string; notes?: string }
  ) =>
    graphqlRequest<{ updateAssessmentSession: unknown }>(`
      mutation UpdateAssessmentSession($id: ID!, $input: UpdateSessionInput!) {
        updateAssessmentSession(id: $id, input: $input) {
          id
        }
      }
    `, {
      id,
      input: {
        session: Number(data.sessionId),
        status: data.status === 'in_progress' ? 'in-progress' : data.status,
      },
    }).then(() => assessments.get(id)),

  submitResponses: async (
    id: string,
    responses: Array<{
      questionId: string;
      pillar: number;
      capability: string;
      selectedLevel: number;
      evidence?: string;
      notes?: string;
    }>
  ) => {
    await graphqlRequest<{ submitResponses: { id: string } }>(`
      mutation SubmitResponses($assessmentId: ID!, $responses: [SubmitResponseInput!]!) {
        submitResponses(assessmentId: $assessmentId, responses: $responses) { id }
      }
    `, { assessmentId: id, responses });
    return assessments.get(id);
  },

  getResponses: async (id: string) => {
    const result = await graphqlRequest<{
      assessmentResponses: Array<{
        questionId: string;
        pillar: number;
        capability: string;
        selectedLevel: number;
        evidence?: string;
        notes?: string;
        answeredAt: string;
      }>;
    }>(`
      query AssessmentResponses($id: ID!) {
        assessmentResponses(id: $id) {
          questionId pillar capability selectedLevel evidence notes answeredAt
        }
      }
    `, { id });
    return result.assessmentResponses;
  },

  getScores: (id: string) =>
    graphqlRequest<{
      assessmentScores: {
        pillarScores: PillarScore[];
        overallScore: number;
        overallLevel: string;
      };
    }>(`
      query AssessmentScores($id: ID!) {
        assessmentScores(id: $id) {
          overallScore
          overallLevel
          pillarScores {
            pillar
            pillarName
            overallScore
            maturityLevel
            maturityName
            completionPct
          }
        }
      }
    `, { id }).then((result) => result.assessmentScores),

  calculateScores: (id: string) =>
    graphqlRequest<{
      calculateAssessmentScores: {
        pillarScores: PillarScore[];
        overallScore: number;
        overallLevel: string;
      };
    }>(`
      mutation CalculateScores($id: ID!) {
        calculateAssessmentScores(id: $id) {
          overallScore
          overallLevel
          pillarScores {
            pillar
            pillarName
            overallScore
            maturityLevel
            maturityName
            completionPct
          }
        }
      }
    `, { id }).then((result) => result.calculateAssessmentScores),
};

// ── Framework ────────────────────────────────────────────────

export const framework = {
  getPillars: () =>
    graphqlRequest<{ frameworkPillars: PillarReference[] }>(`
      query FrameworkPillars {
        frameworkPillars {
          pillar
          name
          capabilities {
            id
            name
            weight
            hasQuestions
            questionCount
          }
        }
      }
    `).then((result) => result.frameworkPillars),

  getPillar: async (id: number) => {
    const all = await framework.getPillars();
    const pillar = all.find((item) => item.pillar === id);
    if (!pillar) {
      throw new Error(`Pillar ${id} not found`);
    }
    return pillar;
  },

  getStrategies: () =>
    graphqlRequest<{
      frameworkStrategies: Array<{
        id: string;
        name: string;
        color: string;
        primaryPillars: string[];
        keyOutcome: string;
        triggerConditions: string[];
        capabilitiesImpacted: Array<{ pillar: string; capabilities: string[] }>;
      }>;
    }>(`
      query FrameworkStrategies {
        frameworkStrategies {
          id
          name
          color
          primaryPillars
          keyOutcome
          triggerConditions
          capabilitiesImpacted {
            pillar
            capabilities
          }
        }
      }
    `).then((result) =>
      result.frameworkStrategies.map((strategy) => ({
        ...strategy,
        capabilitiesImpacted: Object.fromEntries(
          strategy.capabilitiesImpacted.map((impact) => [impact.pillar, impact.capabilities])
        ),
      })) as Strategy[]
    ),

  getQuestions: (pillar: number, capability: string) =>
    graphqlRequest<{
      frameworkQuestions: Array<{
        id: string;
        question: string;
        weight: number;
        unit: string;
        kpi: string;
        evidence: string;
        pe: boolean;
        levels: Array<{ level: string; threshold: string; description: string }>;
      }>;
    }>(`
      query FrameworkQuestions($pillar: Int!, $capability: String!) {
        frameworkQuestions(pillar: $pillar, capability: $capability) {
          id question weight unit kpi evidence pe
          levels { level threshold description }
        }
      }
    `, { pillar, capability }).then((result) => result.frameworkQuestions),

  getMaturityLevels: () =>
    graphqlRequest<{
      maturityLevels: Array<{ id: string; name: string; description: string; aiAdoption: string }>;
    }>(`
      query MaturityLevels {
        maturityLevels {
          id
          name
          description
          aiAdoption
        }
      }
    `).then((result) => {
      const levels: Record<string, MaturityLevel> = {};
      for (const level of result.maturityLevels) {
        levels[level.id] = {
          name: level.name,
          description: level.description,
          aiAdoption: level.aiAdoption,
        };
      }
      return levels;
    }),
};

// ── Engagements ─────────────────────────────────────────

export const engagements = {
  list: async (customerId: string) => {
    const result = await graphqlRequest<{ engagements: Engagement[] }>(`
      query Engagements($customerId: ID!) {
        engagements(customerId: $customerId) {
          id customerId name facilitatorId status language
          startedAt targetCompletion notes createdAt updatedAt
        }
      }
    `, { customerId });
    return result.engagements;
  },

  get: async (id: string) => {
    const result = await graphqlRequest<{ engagement: Engagement }>(`
      query Engagement($id: ID!) {
        engagement(id: $id) {
          id customerId name facilitatorId status language
          startedAt targetCompletion notes createdAt updatedAt
        }
      }
    `, { id });
    return result.engagement;
  },

  create: async (data: { customerId: string; name: string; language?: string }) => {
    const result = await graphqlRequest<{ createEngagement: Engagement }>(`
      mutation CreateEngagement($input: CreateEngagementInput!) {
        createEngagement(input: $input) {
          id customerId name status language createdAt
        }
      }
    `, { input: data });
    return result.createEngagement;
  },
};

// ── Evidence ────────────────────────────────────────────

export const evidence = {
  addText: async (assessmentId: string, questionId: string, text: string) => {
    await graphqlRequest<{ addEvidenceText: boolean }>(`
      mutation AddEvidenceText($assessmentId: ID!, $questionId: String!, $text: String!) {
        addEvidenceText(assessmentId: $assessmentId, questionId: $questionId, text: $text)
      }
    `, { assessmentId, questionId, text });
  },

  addLink: async (assessmentId: string, questionId: string, url: string, title?: string) => {
    await graphqlRequest<{ addEvidenceLink: boolean }>(`
      mutation AddEvidenceLink($assessmentId: ID!, $questionId: String!, $url: String!, $title: String) {
        addEvidenceLink(assessmentId: $assessmentId, questionId: $questionId, url: $url, title: $title)
      }
    `, { assessmentId, questionId, url, title });
  },

  uploadFile: async (assessmentId: string, questionId: string, file: File) => {
    const reader = new FileReader();
    const base64 = await new Promise<string>((resolve) => {
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // strip data:...;base64, prefix
      };
      reader.readAsDataURL(file);
    });

    await graphqlRequest<{ uploadEvidenceFile: boolean }>(`
      mutation UploadEvidence($assessmentId: ID!, $questionId: String!, $filename: String!, $contentType: String!, $dataB64: String!) {
        uploadEvidenceFile(assessmentId: $assessmentId, questionId: $questionId, filename: $filename, contentType: $contentType, dataB64: $dataB64)
      }
    `, { assessmentId, questionId, filename: file.name, contentType: file.type, dataB64: base64 });
  },
};

// ── Targets ─────────────────────────────────────────────

export const targets = {
  list: async (assessmentId: string) => {
    const result = await graphqlRequest<{ capabilityTargets: Array<{
      id: string; assessmentId: string; capabilityId: string; targetLevel: number; source: string;
    }> }>(`
      query CapabilityTargets($assessmentId: ID!) {
        capabilityTargets(assessmentId: $assessmentId) {
          id assessmentId capabilityId targetLevel source
        }
      }
    `, { assessmentId });
    return result.capabilityTargets;
  },

  set: async (assessmentId: string, capabilityId: string, targetLevel: number) => {
    await graphqlRequest<{ setCapabilityTarget: boolean }>(`
      mutation SetTarget($assessmentId: ID!, $input: SetTargetInput!) {
        setCapabilityTarget(assessmentId: $assessmentId, input: $input)
      }
    `, { assessmentId, input: { capabilityId, targetLevel, source: 'manual' } });
  },
};

// ── Reports ─────────────────────────────────────────────

export const reports = {
  generate: async (assessmentId: string, reportType: string) => {
    const result = await graphqlRequest<{ generateReport: {
      format: string; filename: string; dataB64: string;
    } }>(`
      mutation GenerateReport($assessmentId: ID!, $input: GenerateReportInput!) {
        generateReport(assessmentId: $assessmentId, input: $input) {
          format filename dataB64
        }
      }
    `, { assessmentId, input: { reportType } });
    return result.generateReport;
  },
};

// ── Scoring (PE + Gaps) ─────────────────────────────────

export const scoring = {
  getPeScores: async (assessmentId: string) => {
    const result = await graphqlRequest<{ peScores: {
      overallScore: number; maturityLevel: string; maturityName: string;
      answeredQuestions: number; totalPeQuestions: number;
    } }>(`
      query PeScores($assessmentId: ID!) {
        peScores(assessmentId: $assessmentId) {
          overallScore maturityLevel maturityName answeredQuestions totalPeQuestions
        }
      }
    `, { assessmentId });
    return result.peScores;
  },

  getGaps: async (assessmentId: string) => {
    const result = await graphqlRequest<{ gapPrioritization: Array<{
      capabilityId: string; capabilityName: string; pillar: number;
      currentScore: number; targetLevel: number; gap: number;
      capabilityWeight: number; priorityScore: number; priority: string;
    }> }>(`
      query GapPrioritization($assessmentId: ID!) {
        gapPrioritization(assessmentId: $assessmentId) {
          capabilityId capabilityName pillar currentScore targetLevel
          gap capabilityWeight priorityScore priority
        }
      }
    `, { assessmentId });
    return result.gapPrioritization;
  },
};

// ── Consolidated Scores (FR-02) ─────────────────────────

export const consolidated = {
  getScores: async (engagementId: string) => {
    const result = await graphqlRequest<{ consolidatedScores: {
      pillarScores: Array<{ pillar: number; name: string; score: number; level: string; capabilities: Array<{ id: string; name: string; score: number; level: string }> }>;
      overallScore: number;
      overallLevel: string;
    } }>(`
      query ConsolidatedScores($engagementId: ID!) {
        consolidatedScores(engagementId: $engagementId) {
          pillarScores { pillar name score level capabilities { id name score level } }
          overallScore
          overallLevel
        }
      }
    `, { engagementId });
    return result.consolidatedScores;
  },

  getAreas: async (engagementId: string) => {
    const result = await graphqlRequest<{ assessmentAreas: Array<{
      id: string; scopeName: string; totalDevelopers: number;
      overallScore: number; overallLevel: string;
    }> }>(`
      query AssessmentAreas($engagementId: ID!) {
        assessmentAreas(engagementId: $engagementId) {
          id scopeName totalDevelopers overallScore overallLevel
        }
      }
    `, { engagementId });
    return result.assessmentAreas;
  },
};

// ── Assessment Comparison (FR-05) ───────────────────────

export const comparison = {
  get: async (baselineId: string, retestId: string) => {
    const result = await graphqlRequest<{ assessmentComparison: Array<{
      capabilityId: string; baselineScore: number; retestScore: number;
      delta: number; timeElapsedMonths: number; improvementRate: number; regressed: boolean;
    }> }>(`
      query AssessmentComparison($baselineId: ID!, $retestId: ID!) {
        assessmentComparison(baselineId: $baselineId, retestId: $retestId) {
          capabilityId baselineScore retestScore delta
          timeElapsedMonths improvementRate regressed
        }
      }
    `, { baselineId, retestId });
    return result.assessmentComparison;
  },
};

// ── Business Cases (FR-12) ──────────────────────────────

export const businessCases = {
  list: async (assessmentId: string) => {
    const result = await graphqlRequest<{ businessCases: Array<{
      id: string; assessmentId: string; strategyId: string; caseType: string;
      estimatedRoi: string | null; rationale: string | null;
      classifiedBy: string | null; classifiedAt: string;
    }> }>(`
      query BusinessCases($assessmentId: ID!) {
        businessCases(assessmentId: $assessmentId) {
          id assessmentId strategyId caseType estimatedRoi rationale classifiedBy classifiedAt
        }
      }
    `, { assessmentId });
    return result.businessCases;
  },

  classify: async (assessmentId: string, input: { strategyId: string; caseType: string; estimatedRoi?: string; rationale?: string }) => {
    const result = await graphqlRequest<{ classifyBusinessCase: {
      id: string; strategyId: string; caseType: string;
    } }>(`
      mutation ClassifyBusinessCase($assessmentId: ID!, $input: ClassifyBusinessCaseInput!) {
        classifyBusinessCase(assessmentId: $assessmentId, input: $input) {
          id strategyId caseType
        }
      }
    `, { assessmentId, input });
    return result.classifyBusinessCase;
  },
};

// ── ODM Mappings (FR-11) ────────────────────────────────

export const odm = {
  getMappings: async (capabilityId?: string) => {
    const result = await graphqlRequest<{ odmMappings: Array<{
      id: string; capabilityId: string; metricType: string; metricName: string;
      businessOutcome: string | null; unit: string | null; source: string | null;
    }> }>(`
      query OdmMappings($capabilityId: String) {
        odmMappings(capabilityId: $capabilityId) {
          id capabilityId metricType metricName businessOutcome unit source
        }
      }
    `, { capabilityId });
    return result.odmMappings;
  },

  getValues: async (assessmentId: string) => {
    const result = await graphqlRequest<{ odmValues: Array<{
      id: string; assessmentId: string; odmMappingId: string; metricName: string;
      measuredValue: string | null; measuredUnit: string | null; dataSource: string | null;
    }> }>(`
      query OdmValues($assessmentId: ID!) {
        odmValues(assessmentId: $assessmentId) {
          id assessmentId odmMappingId metricName measuredValue measuredUnit dataSource
        }
      }
    `, { assessmentId });
    return result.odmValues;
  },

  recordValue: async (assessmentId: string, input: { odmMappingId: string; measuredValue: string; measuredUnit?: string; dataSource?: string }) => {
    const result = await graphqlRequest<{ recordOdmValue: string }>(`
      mutation RecordOdmValue($assessmentId: ID!, $input: RecordOdmValueInput!) {
        recordOdmValue(assessmentId: $assessmentId, input: $input)
      }
    `, { assessmentId, input });
    return result.recordOdmValue;
  },
};

// ── Value Metrics (FR-15) ───────────────────────────────

export const valueMetrics = {
  list: async (assessmentId: string) => {
    const result = await graphqlRequest<{ valueMetrics: Array<{
      id: string; assessmentId: string; metricCategory: string; metricName: string;
      metricValue: number | null; metricUnit: string | null;
      timeSavedHoursWeekly: number | null; valueCreatedHoursWeekly: number | null;
      dataSource: string | null; recordedAt: string;
    }> }>(`
      query ValueMetrics($assessmentId: ID!) {
        valueMetrics(assessmentId: $assessmentId) {
          id assessmentId metricCategory metricName metricValue metricUnit
          timeSavedHoursWeekly valueCreatedHoursWeekly dataSource recordedAt
        }
      }
    `, { assessmentId });
    return result.valueMetrics;
  },

  record: async (assessmentId: string, input: { metricCategory: string; metricName: string; metricValue?: number; timeSavedHoursWeekly?: number; valueCreatedHoursWeekly?: number; dataSource?: string }) => {
    const result = await graphqlRequest<{ recordValueMetric: string }>(`
      mutation RecordValueMetric($assessmentId: ID!, $input: RecordValueMetricInput!) {
        recordValueMetric(assessmentId: $assessmentId, input: $input)
      }
    `, { assessmentId, input });
    return result.recordValueMetric;
  },
};

// ── Industry Benchmarks (FR-17) ─────────────────────────

export const benchmarks = {
  list: async (industry?: string) => {
    const result = await graphqlRequest<{ industryBenchmarks: Array<{
      id: string; metricName: string; industry: string | null;
      percentile25: number | null; percentile50: number | null; percentile75: number | null;
      source: string; sourceYear: number;
    }> }>(`
      query IndustryBenchmarks($industry: String) {
        industryBenchmarks(industry: $industry) {
          id metricName industry percentile25 percentile50 percentile75 source sourceYear
        }
      }
    `, { industry });
    return result.industryBenchmarks;
  },
};

// ── Value Velocity (FR-19) ──────────────────────────────

export const velocity = {
  get: async (assessmentId: string) => {
    const result = await graphqlRequest<{ valueVelocity: {
      id: string; assessmentId: string; baselineAssessmentId: string | null;
      adoptionPhase: string | null; scoreImprovement: number | null;
      businessImpactFactor: number | null; timeElapsedMonths: number | null;
      velocityScore: number | null; velocityPattern: string | null; calculatedAt: string;
    } | null }>(`
      query ValueVelocity($assessmentId: ID!) {
        valueVelocity(assessmentId: $assessmentId) {
          id assessmentId baselineAssessmentId adoptionPhase scoreImprovement
          businessImpactFactor timeElapsedMonths velocityScore velocityPattern calculatedAt
        }
      }
    `, { assessmentId });
    return result.valueVelocity;
  },

  calculate: async (assessmentId: string, baselineId: string, businessImpactFactor: number) => {
    const result = await graphqlRequest<{ calculateVelocity: {
      velocityScore: number; velocityPattern: string; adoptionPhase: string;
    } }>(`
      mutation CalculateVelocity($assessmentId: ID!, $baselineId: ID!, $businessImpactFactor: Float!) {
        calculateVelocity(assessmentId: $assessmentId, baselineId: $baselineId, businessImpactFactor: $businessImpactFactor) {
          velocityScore velocityPattern adoptionPhase
        }
      }
    `, { assessmentId, baselineId, businessImpactFactor });
    return result.calculateVelocity;
  },
};

// ── Export Jobs (FR-10) ─────────────────────────────────

export const exports = {
  request: async (input: { exportType: string; format: string; scopeEntityType?: string; scopeEntityId?: string }) => {
    const result = await graphqlRequest<{ requestExport: string }>(`
      mutation RequestExport($input: RequestExportInput!) {
        requestExport(input: $input)
      }
    `, { input });
    return result.requestExport;
  },

  list: async () => {
    const result = await graphqlRequest<{ exportJobs: Array<{
      id: string; exportType: string; format: string; status: string;
      blobPath: string | null; requestedAt: string; completedAt: string | null;
    }> }>(`
      query ExportJobs { exportJobs { id exportType format status blobPath requestedAt completedAt } }
    `);
    return result.exportJobs;
  },
};

// ── KM Assessment (FR-18) ───────────────────────────────

export const km = {
  getAssessment: async (assessmentId: string) => {
    const result = await graphqlRequest<{ kmAssessment: {
      id: string; assessmentId: string; isEnabled: boolean;
      overallScore: number | null; overallLevel: string | null;
      misalignmentFlags: string | null; assessedBy: string | null;
    } | null }>(`
      query KmAssessment($assessmentId: ID!) {
        kmAssessment(assessmentId: $assessmentId) {
          id assessmentId isEnabled overallScore overallLevel misalignmentFlags assessedBy
        }
      }
    `, { assessmentId });
    return result.kmAssessment;
  },

  getPillarScores: async (kmAssessmentId: string) => {
    const result = await graphqlRequest<{ kmPillarScores: Array<{
      id: string; pillar: string; level: number; levelName: string; notes: string | null;
    }> }>(`
      query KmPillarScores($kmAssessmentId: ID!) {
        kmPillarScores(kmAssessmentId: $kmAssessmentId) {
          id pillar level levelName notes
        }
      }
    `, { kmAssessmentId });
    return result.kmPillarScores;
  },

  enable: async (assessmentId: string) => {
    const result = await graphqlRequest<{ enableKmAssessment: string }>(`
      mutation EnableKm($assessmentId: ID!) { enableKmAssessment(assessmentId: $assessmentId) }
    `, { assessmentId });
    return result.enableKmAssessment;
  },

  scorePillar: async (kmAssessmentId: string, input: { pillar: string; level: number; levelName: string; notes?: string }) => {
    const result = await graphqlRequest<{ scoreKmPillar: string }>(`
      mutation ScoreKmPillar($kmAssessmentId: ID!, $input: KmPillarInput!) {
        scoreKmPillar(kmAssessmentId: $kmAssessmentId, input: $input)
      }
    `, { kmAssessmentId, input });
    return result.scoreKmPillar;
  },
};

// ── Metric Quality (FR-20) ──────────────────────────────

export const metricQuality = {
  list: async (assessmentId: string) => {
    const result = await graphqlRequest<{ metricQualityScores: Array<{
      id: string; assessmentId: string; metricId: string; metricName: string;
      measurability: number | null; correlation: number | null;
      actionability: number | null; cadence: number | null;
      overallQuality: number | null; flagged: boolean;
      recommendation: string | null; scoredBy: string | null;
    }> }>(`
      query MetricQualityScores($assessmentId: ID!) {
        metricQualityScores(assessmentId: $assessmentId) {
          id assessmentId metricId metricName measurability correlation
          actionability cadence overallQuality flagged recommendation scoredBy
        }
      }
    `, { assessmentId });
    return result.metricQualityScores;
  },

  score: async (assessmentId: string, input: { metricId: string; metricName: string; measurability: number; correlation: number; actionability: number; cadence: number; recommendation?: string }) => {
    const result = await graphqlRequest<{ scoreMetricQuality: string }>(`
      mutation ScoreMetricQuality($assessmentId: ID!, $input: ScoreMetricQualityInput!) {
        scoreMetricQuality(assessmentId: $assessmentId, input: $input)
      }
    `, { assessmentId, input });
    return result.scoreMetricQuality;
  },
};

// ── Agent Maturity (FR-14) — API for agent assessment ───

export const agentMaturity = {
  getAssessment: async (assessmentId: string) => {
    // Uses the KM assessment query since agent maturity is stored via agent_maturity_assessments
    const result = await graphqlRequest<{ kmAssessment: {
      id: string; isEnabled: boolean;
    } | null }>(`
      query AgentCheck($assessmentId: ID!) {
        kmAssessment(assessmentId: $assessmentId) { id isEnabled }
      }
    `, { assessmentId });
    return result.kmAssessment;
  },

  // Readiness scores are stored on the assessment itself
  getReadinessScores: async (assessmentId: string) => {
    const result = await graphqlRequest<{ readinessScores: {
      aiReadinessScore: number | null; humanReadinessScore: number | null; readinessQuadrant: string | null;
    } }>(`
      query ReadinessScores($assessmentId: ID!) {
        readinessScores(assessmentId: $assessmentId) {
          aiReadinessScore humanReadinessScore readinessQuadrant
        }
      }
    `, { assessmentId });
    return result.readinessScores;
  },

  // Agent maturity CRUD
  enableAgent: async (assessmentId: string) => {
    const result = await graphqlRequest<{ enableAgentAssessment: string }>(`
      mutation EnableAgent($assessmentId: ID!) { enableAgentAssessment(assessmentId: $assessmentId) }
    `, { assessmentId });
    return result.enableAgentAssessment;
  },

  getAgent: async (assessmentId: string) => {
    const result = await graphqlRequest<{ agentAssessment: {
      id: string; isEnabled: boolean; sweetSpotResult: string | null;
      capabilityScores: Array<{ capability: string; level: string; levelNumeric: number; notes: string | null }>;
    } | null }>(`
      query AgentAssessment($assessmentId: ID!) {
        agentAssessment(assessmentId: $assessmentId) {
          id isEnabled sweetSpotResult
          capabilityScores { capability level levelNumeric notes }
        }
      }
    `, { assessmentId });
    return result.agentAssessment;
  },

  scoreAgentCapability: async (agentAssessmentId: string, input: { capability: string; level: string; levelNumeric: number; notes?: string }) => {
    const result = await graphqlRequest<{ scoreAgentCapability: string }>(`
      mutation ScoreAgent($agentAssessmentId: ID!, $input: ScoreAgentCapabilityInput!) {
        scoreAgentCapability(agentAssessmentId: $agentAssessmentId, input: $input)
      }
    `, { agentAssessmentId, input });
    return result.scoreAgentCapability;
  },
};

// ── Notifications (FR-04) ───────────────────────────────

export const notifications = {
  list: async () => {
    const result = await graphqlRequest<{ notifications: Array<{
      id: string; assessmentId: string | null; recipientEmail: string;
      notificationType: string; status: string; scheduledFor: string;
      sentAt: string | null; createdAt: string;
    }> }>(`
      query Notifications { notifications { id assessmentId recipientEmail notificationType status scheduledFor sentAt createdAt } }
    `);
    return result.notifications;
  },

  create: async (input: { assessmentId?: string; recipientEmail: string; notificationType: string; message?: string; scheduledFor: string }) => {
    const result = await graphqlRequest<{ createNotification: string }>(`
      mutation CreateNotification($input: CreateNotificationInput!) {
        createNotification(input: $input)
      }
    `, { input });
    return result.createNotification;
  },
};

// ── AI Cost Tracking (NFR-13) ───────────────────────────

export const aiCost = {
  getRecords: async (assessmentId: string) => {
    const result = await graphqlRequest<{ aiCostRecords: Array<{
      id: string; assessmentId: string; modelName: string; operation: string;
      inputTokens: number; outputTokens: number; costUsd: number;
      durationMs: number | null; metadata: string | null; createdAt: string;
    }> }>(`
      query AiCostRecords($assessmentId: ID!) {
        aiCostRecords(assessmentId: $assessmentId) {
          id assessmentId modelName operation inputTokens outputTokens costUsd durationMs metadata createdAt
        }
      }
    `, { assessmentId });
    return result.aiCostRecords;
  },

  getSummary: async (assessmentId: string, customerId: string) => {
    const result = await graphqlRequest<{ aiCostSummary: {
      totalCostUsd: number; totalInputTokens: number; totalOutputTokens: number;
      recordCount: number; budgetUsagePct: number | null;
      budgetCap: { id: string; customerId: string; monthlyCapUsd: number; currentMonthUsage: number; alertThresholdPct: number; isHardCap: boolean } | null;
    } }>(`
      query AiCostSummary($assessmentId: ID!, $customerId: ID!) {
        aiCostSummary(assessmentId: $assessmentId, customerId: $customerId) {
          totalCostUsd totalInputTokens totalOutputTokens recordCount budgetUsagePct
          budgetCap { id customerId monthlyCapUsd currentMonthUsage alertThresholdPct isHardCap }
        }
      }
    `, { assessmentId, customerId });
    return result.aiCostSummary;
  },

  recordCost: async (input: { assessmentId: string; modelName: string; operation: string; inputTokens: number; outputTokens: number; costUsd: number; durationMs?: number; metadata?: string }) => {
    const result = await graphqlRequest<{ recordAiCost: string }>(`
      mutation RecordAiCost($input: RecordAiCostInput!) {
        recordAiCost(input: $input)
      }
    `, { input });
    return result.recordAiCost;
  },

  setBudgetCap: async (input: { customerId: string; monthlyCapUsd: number; alertThresholdPct?: number; isHardCap?: boolean }) => {
    const result = await graphqlRequest<{ setBudgetCap: string }>(`
      mutation SetBudgetCap($input: SetBudgetCapInput!) {
        setBudgetCap(input: $input)
      }
    `, { input });
    return result.setBudgetCap;
  },
};
