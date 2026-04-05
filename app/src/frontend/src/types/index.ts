// ──────────────────────────────────────────────────────────────
// Shared Frontend Types
// Mirrors backend types relevant to the UI
// ──────────────────────────────────────────────────────────────

export type AssessmentStatus =
  | 'not_started'
  | 'in_progress'
  | 'analysis'
  | 'completed';
export type SessionStatus = 'not_started' | 'scheduled' | 'in_progress' | 'completed';
export type UserRole = 'admin' | 'facilitator' | 'viewer' | 'customer';
export type MaturityLevelId = 'L0' | 'L1' | 'L2' | 'L3' | 'L4';
export type TShirtSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface Customer {
  id: string;
  name: string;
  industry: string;
  region: string;
  contactName: string;
  contactEmail: string;
  accountTeam: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionProgress {
  sessionId: string;
  name: string;
  focus: string;
  status: SessionStatus;
  scheduledDate?: string;
  completedDate?: string;
  notes: string;
}

export interface Assessment {
  id: string;
  customerId: string;
  facilitatorId: string;
  status: AssessmentStatus;
  currentSession: string;
  scope?: string;
  scopeName?: string;
  totalDevelopers?: number;
  engagementId?: string;
  baselineAssessmentId?: string;
  sessions: SessionProgress[];
  scores?: PillarScore[];
  overallScore?: number;
  overallLevel?: MaturityLevelId;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentResponse {
  id: string;
  assessmentId: string;
  pillar: number;
  capabilityId: string;
  questionId: string;
  value: string | number | boolean;
  notes: string;
  submittedBy: string;
  submittedAt: string;
}

export interface PillarScore {
  pillar: number;
  name: string;
  score: number;
  level: MaturityLevelId;
  capabilities: CapabilityScore[];
  completionPct: number;
}

export interface CapabilityScore {
  id: string;
  name: string;
  weight: number;
  score: number;
  level: MaturityLevelId;
  completionPct: number;
  questions?: QuestionScore[];
}

export interface QuestionScore {
  id: string;
  score: number;
  weight: number;
  level: MaturityLevelId;
}

// ── Framework Reference Types ────────────────────────────────

export interface Strategy {
  id: string;
  name: string;
  color: string;
  primaryPillars: string[];
  keyOutcome: string;
  triggerConditions: string[];
  capabilitiesImpacted: Record<string, string[]>;
}

export interface PillarReference {
  pillar: number;
  name: string;
  capabilities: CapabilityReference[];
}

export interface CapabilityReference {
  id: string;
  name: string;
  weight: number;
  hasQuestions: boolean;
  questionCount: number;
}

export interface MaturityLevel {
  name: string;
  description: string;
  aiAdoption: string;
}

// ── Engagement ──────────────────────────────────────────────

export interface Engagement {
  id: string;
  customerId: string;
  name: string;
  facilitatorId: string;
  status: 'active' | 'completed' | 'cancelled';
  language: 'en' | 'es' | 'pt-br';
  startedAt?: string;
  targetCompletion?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ── Audit Log ───────────────────────────────────────────────

export interface AuditEntry {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  actorEmail: string;
  actorRole: string;
  details?: Record<string, unknown>;
  createdAt: string;
}

// ── API Response Wrapper ─────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  meta: {
    timestamp: string;
    version: string;
  };
}
