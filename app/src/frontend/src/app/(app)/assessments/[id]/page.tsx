'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { assessments, customers, framework, scoring, targets, reports, businessCases as businessCasesApi, agentMaturity } from '@/lib/api';
import type { Assessment, Customer, PillarScore, PillarReference } from '@/types';
import CapabilityForm from '@/components/assessment/CapabilityForm';
import SessionTracker from '@/components/assessment/SessionTracker';
import PillarCard from '@/components/assessment/PillarCard';
import ScoreRadar from '@/components/assessment/ScoreRadar';
import MaturityBadge from '@/components/assessment/MaturityBadge';
import { GapPrioritization } from '@/components/assessment/GapPrioritization';
import { CapabilityTargets } from '@/components/assessment/CapabilityTargets';
import { EvidenceUpload } from '@/components/assessment/EvidenceUpload';
import { BusinessCaseCards } from '@/components/assessment/BusinessCaseCards';
import { ValueMetricsDashboard } from '@/components/assessment/ValueMetricsDashboard';
import { IndustryBenchmarks } from '@/components/assessment/IndustryBenchmarks';
import { ValueVelocityChart } from '@/components/assessment/ValueVelocityChart';
import { AgentMaturityMatrix } from '@/components/assessment/AgentMaturityMatrix';
import { KmMaturityPanel } from '@/components/assessment/KmMaturityPanel';
import { MetricQualityDashboard } from '@/components/assessment/MetricQualityDashboard';
import { ReadinessQuadrant } from '@/components/assessment/ReadinessQuadrant';
import { OdmMetricsPanel } from '@/components/assessment/OdmMetricsPanel';
import { AssessmentComparison } from '@/components/assessment/AssessmentComparison';
import { ConsolidatedHeatmap } from '@/components/assessment/ConsolidatedHeatmap';

export default function AssessmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [scores, setScores] = useState<PillarScore[]>([]);
  const [pillars, setPillars] = useState<PillarReference[]>([]);
  const [responses, setResponses] = useState<Record<string, { value: string | number | boolean; notes: string }>>({});
  const [gaps, setGaps] = useState<any[]>([]);
  const [capTargets, setCapTargets] = useState<any[]>([]);
  const [readiness, setReadiness] = useState<{ aiReadinessScore: number | null; humanReadinessScore: number | null; readinessQuadrant: string | null } | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'overview' | 'assessment' | 'scores' | 'gaps' | 'targets' | 'business' | 'insights' | 'reports'>('overview');
  const [activePillar, setActivePillar] = useState(1);
  const [reportType, setReportType] = useState('score_justification');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    assessments.get(id).then(async (a) => {
      setAssessment(a);
      const [cust, scoreData, pillarData, existingResponses] = await Promise.all([
        customers.get(a.customerId).catch(() => null),
        assessments.getScores(id).catch(() => null),
        framework.getPillars().catch(() => [] as PillarReference[]),
        assessments.getResponses(id).catch(() => []),
      ]);
      setCustomer(cust);
      if (scoreData?.pillarScores) setScores(scoreData.pillarScores);
      setPillars(pillarData);
      const respMap: Record<string, { value: string | number | boolean; notes: string }> = {};
      for (const r of existingResponses) respMap[r.questionId] = { value: r.selectedLevel, notes: r.notes || '' };
      setResponses(respMap);
      scoring.getGaps(id).then(setGaps).catch(() => {});
      targets.list(id).then(setCapTargets).catch(() => {});
      agentMaturity.getReadinessScores(id).then(setReadiness).catch(() => {});
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleAdvanceSession = async (sessionId: string, status: string) => { const updated = await assessments.updateSession(id, { sessionId, status }); setAssessment(updated); };
  const handleRecalculate = async () => { const result = await assessments.calculateScores(id); setScores(result.pillarScores); const updated = await assessments.get(id); setAssessment(updated); };

  const handleGenerateReport = async () => {
    setGenerating(true);
    try {
      const result = await reports.generate(id, reportType);
      const byteChars = atob(result.dataB64);
      const byteNums = new Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);
      const blob = new Blob([new Uint8Array(byteNums)], {
        type: result.format === 'pdf' ? 'application/pdf' : 'application/octet-stream'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert('Report generation failed. Ensure the report service is running.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="space-y-6"><div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" /><div className="h-96 animate-pulse rounded-xl bg-slate-200" /></div>;
  if (!assessment) return <div className="flex h-64 items-center justify-center text-sm text-red-500">Assessment not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{customer?.name || 'Assessment'}</h1>
          <p className="text-sm text-slate-500">Created {new Date(assessment.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="flex items-center gap-3">
          {assessment.overallLevel && <MaturityBadge level={assessment.overallLevel} size="lg" />}
          {assessment.overallScore != null && <span className="text-2xl font-bold text-slate-900">{assessment.overallScore.toFixed(2)}</span>}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-slate-200 overflow-x-auto">
        {(['overview', 'assessment', 'scores', 'gaps', 'targets', 'business', 'insights', 'reports'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`px-5 py-2.5 text-[13px] font-medium capitalize transition-colors whitespace-nowrap ${tab === t ? 'border-b-2 border-blue-600 text-blue-700' : 'text-slate-400 hover:text-slate-700'}`}>
            {t === 'overview' ? 'Overview & Progress' : t === 'assessment' ? 'Assessment' : t === 'scores' ? 'Pillar Scores' : t === 'gaps' ? 'Gap Analysis' : t === 'targets' ? 'Targets' : t === 'business' ? 'Business Cases' : t === 'insights' ? 'Insights' : 'Reports'}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-4">
            <SessionTracker sessions={assessment.sessions} currentSession={assessment.currentSession} />
            <div className="flex flex-wrap gap-2">
              {assessment.sessions.filter((s) => s.status !== 'completed').slice(0, 1).map((s) => (
                <div key={s.sessionId} className="flex gap-2">
                  {s.status === 'not_started' && <button type="button" onClick={() => handleAdvanceSession(s.sessionId, 'scheduled')} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13px] font-medium text-slate-600 shadow-sm hover:bg-slate-50">Schedule {s.name}</button>}
                  {s.status === 'scheduled' && <button type="button" onClick={() => handleAdvanceSession(s.sessionId, 'in_progress')} className="rounded-lg bg-amber-500 px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:brightness-95">Start {s.name}</button>}
                  {s.status === 'in_progress' && <button type="button" onClick={() => handleAdvanceSession(s.sessionId, 'completed')} className="rounded-lg bg-emerald-500 px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:brightness-95">Complete {s.name}</button>}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-[15px] font-semibold text-slate-900">Details</h3>
              <InfoRow label="Status" value={assessment.status.replace('_', ' ')} />
              <InfoRow label="Facilitator" value={assessment.facilitatorId} />
              <InfoRow label="Sessions Done" value={`${assessment.sessions.filter((s) => s.status === 'completed').length} / ${assessment.sessions.length}`} />
            </div>
            <EvidenceUpload assessmentId={id} questionId="general" />
          </div>
        </div>
      )}

      {tab === 'assessment' && (
        <div className="space-y-6">
          <div className="flex gap-2">
            {pillars.map((p) => (
              <button key={p.pillar} type="button" onClick={() => setActivePillar(p.pillar)} className={`rounded-lg px-4 py-2.5 text-[13px] font-medium transition-all ${activePillar === p.pillar ? 'bg-blue-600 text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'}`}>
                P{p.pillar}: {p.name}
              </button>
            ))}
          </div>
          {pillars.filter((p) => p.pillar === activePillar).flatMap((p) => p.capabilities).map((cap) => (
            <CapabilityFormWrapper key={`${activePillar}-${cap.id}`} pillar={activePillar} capabilityRef={cap} existingResponses={responses} assessmentId={id} onResponsesSaved={(nr) => setResponses((prev) => ({ ...prev, ...nr }))} />
          ))}
          {pillars.length === 0 && <div className="py-12 text-center text-sm text-slate-400">Loading framework data...</div>}
        </div>
      )}

      {tab === 'scores' && (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button type="button" onClick={handleRecalculate} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-[13px] font-medium text-slate-600 shadow-sm hover:bg-slate-50">Recalculate Scores</button>
          </div>
          <div className="grid grid-cols-3 gap-6">{scores.map((ps) => <PillarCard key={ps.pillar} pillarScore={ps} />)}</div>
          {scores.length === 0 && <div className="py-12 text-center text-sm text-slate-400">No scores available yet. Submit assessment responses first.</div>}
          {scores.length > 0 && <ScoreRadar pillarScores={scores} />}
        </div>
      )}

      {tab === 'gaps' && (
        <GapPrioritization gaps={gaps} />
      )}

      {tab === 'targets' && (
        <CapabilityTargets
          targets={capTargets.map(t => ({
            capabilityId: t.capabilityId,
            capabilityName: t.capabilityId,
            targetLevel: t.targetLevel,
            source: t.source,
          }))}
          onUpdate={async (capId, level) => {
            await targets.set(id, capId, level);
            const updated = await targets.list(id);
            setCapTargets(updated);
          }}
        />
      )}

      {tab === 'business' && (
        <BusinessCaseCards assessmentId={id} />
      )}

      {tab === 'insights' && (
        <div className="space-y-8">
          {/* FR-13: AI Readiness × Human Readiness */}
          {readiness && readiness.aiReadinessScore != null && (
            <ReadinessQuadrant
              aiReadiness={readiness.aiReadinessScore}
              humanReadiness={readiness.humanReadinessScore ?? 0}
              quadrant={readiness.readinessQuadrant ?? 'starting'}
            />
          )}

          {/* FR-11: Outcome-Driven Metrics */}
          <OdmMetricsPanel assessmentId={id} />

          {/* FR-15: C-Suite Value Metrics */}
          <ValueMetricsDashboard assessmentId={id} />

          {/* FR-17: Industry Benchmarks */}
          <IndustryBenchmarks customerIndustry={customer?.industry} />

          {/* FR-19: Value Velocity */}
          <ValueVelocityChart assessmentId={id} />

          {/* FR-14: Agent Maturity */}
          <AgentMaturityMatrix assessmentId={id} />

          {/* FR-18: KM Maturity */}
          <KmMaturityPanel assessmentId={id} readOnly />

          {/* FR-20: Metric Quality */}
          <MetricQualityDashboard assessmentId={id} />

          {/* FR-02: Consolidated View (only if part of multi-area engagement) */}
          {assessment?.engagementId && (
            <ConsolidatedHeatmap engagementId={assessment.engagementId} />
          )}

          {/* FR-05: Assessment Comparison (only if baseline exists) */}
          {assessment?.baselineAssessmentId && (
            <AssessmentComparison baselineId={assessment.baselineAssessmentId} retestId={id} />
          )}
        </div>
      )}

      {tab === 'reports' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6">
          <h3 className="text-lg font-bold text-slate-800">Generate Report</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-600 mb-2">Report Type</label>
              <select value={reportType} onChange={e => setReportType(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-white">
                <option value="score_justification">Score Justification</option>
                <option value="gap_analysis">Gap Analysis</option>
                <option value="executive_summary">Executive Summary</option>
                <option value="board_report">Board Report (BOARD Framework)</option>
                <option value="roadmap">Roadmap</option>
              </select>
            </div>
            <button onClick={handleGenerateReport} disabled={generating}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2">
              {generating ? 'Generating...' : 'Generate & Download'}
            </button>
          </div>
          <p className="text-xs text-slate-400">Reports are generated in PDF format by the report service. Ensure Docker services are running.</p>
        </div>
      )}
    </div>
  );
}

function CapabilityFormWrapper({ pillar, capabilityRef, existingResponses, assessmentId, onResponsesSaved }: {
  pillar: number; capabilityRef: { id: string; name: string; weight: number; questionCount: number };
  existingResponses: Record<string, { value: string | number | boolean; notes: string }>; assessmentId: string;
  onResponsesSaved: (r: Record<string, { value: string | number | boolean; notes: string }>) => void;
}) {
  const [questions, setQuestions] = useState<Array<{ id: string; question: string; weight: number; unit: string; kpi: string; evidence: string; levels: Record<string, { threshold: string; description: string }> }>>([]);

  useEffect(() => {
    framework.getQuestions(pillar, capabilityRef.id).then((qs) => {
      setQuestions(qs.map((q) => ({ ...q, levels: Object.fromEntries(q.levels.map((l: { level: string; threshold: string; description: string }) => [l.level, { threshold: l.threshold, description: l.description }])) })));
    });
  }, [pillar, capabilityRef.id]);

  if (questions.length === 0) return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs text-slate-400">{capabilityRef.id}: {capabilityRef.name}</p>
      <div className="mt-2 h-4 w-32 animate-pulse rounded bg-slate-200" />
    </div>
  );

  return (
    <CapabilityForm
      capability={{ id: capabilityRef.id, name: capabilityRef.name, weight: capabilityRef.weight, questions }}
      existingResponses={existingResponses}
      onSubmit={async (formResponses) => {
        const mapped = formResponses.map((r) => ({ questionId: r.questionId, pillar, capability: r.capabilityId, selectedLevel: typeof r.value === 'number' ? r.value : parseInt(String(r.value), 10) || 0, evidence: undefined, notes: r.notes || undefined }));
        await assessments.submitResponses(assessmentId, mapped);
        const newMap: Record<string, { value: string | number | boolean; notes: string }> = {};
        for (const r of formResponses) newMap[r.questionId] = { value: r.value, notes: r.notes };
        onResponsesSaved(newMap);
      }}
    />
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between py-1"><span className="text-[13px] text-slate-500">{label}</span><span className="text-[13px] font-medium capitalize text-slate-900">{value}</span></div>;
}
