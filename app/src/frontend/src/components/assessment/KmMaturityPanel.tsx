'use client';

import { useState, useEffect } from 'react';
import { BookOpen, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { km as kmApi, agentMaturity } from '@/lib/api';

const KM_PILLARS = [
  { id: 'strategy', name: 'Strategy', desc: 'KM vision, objectives, and alignment with business goals' },
  { id: 'culture', name: 'Culture', desc: 'Knowledge-sharing behavior, collaboration, and trust' },
  { id: 'people', name: 'People', desc: 'Skills, roles, and competencies for knowledge work' },
  { id: 'process', name: 'Process', desc: 'Knowledge capture, validation, and dissemination workflows' },
  { id: 'governance', name: 'Governance', desc: 'Policies, standards, and quality assurance for knowledge assets' },
  { id: 'technology', name: 'Technology', desc: 'Tools, platforms, and infrastructure for KM' },
] as const;

const LEVELS = [
  { value: 1, name: 'Initial', color: 'bg-slate-100 text-slate-600' },
  { value: 2, name: 'Developing', color: 'bg-blue-50 text-blue-700' },
  { value: 3, name: 'Defined', color: 'bg-indigo-50 text-indigo-700' },
  { value: 4, name: 'Managed', color: 'bg-purple-50 text-purple-700' },
  { value: 5, name: 'Advanced', color: 'bg-emerald-50 text-emerald-700' },
];

interface Props {
  assessmentId?: string;
  scores?: Record<string, number>;
  aiReadinessScore?: number;
  onScoreChange?: (pillar: string, level: number) => void;
  readOnly?: boolean;
}

export function KmMaturityPanel({ assessmentId, scores: initialScores = {}, aiReadinessScore: initialAiReadiness, onScoreChange, readOnly = false }: Props) {
  const [localScores, setLocalScores] = useState<Record<string, number>>(initialScores);
  const [aiReadinessScore, setAiReadinessScore] = useState<number | undefined>(initialAiReadiness);
  const [loading, setLoading] = useState(!!assessmentId);

  useEffect(() => {
    if (!assessmentId) return;
    const load = async () => {
      try {
        const [kmData, readiness] = await Promise.all([
          kmApi.getAssessment(assessmentId).catch(() => null),
          agentMaturity.getReadinessScores(assessmentId).catch(() => null),
        ]);
        if (readiness?.aiReadinessScore != null) setAiReadinessScore(readiness.aiReadinessScore);
        if (kmData?.id) {
          const pillars = await kmApi.getPillarScores(kmData.id).catch(() => []);
          const mapped: Record<string, number> = {};
          for (const p of pillars) mapped[p.pillar] = p.level;
          setLocalScores(mapped);
        }
      } catch { /* empty state is fine */ }
      setLoading(false);
    };
    load();
  }, [assessmentId]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading KM maturity data"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="sr-only">Loading KM maturity data...</span></div>;

  const handleSelect = (pillar: string, level: number) => {
    if (readOnly) return;
    setLocalScores(prev => ({ ...prev, [pillar]: level }));
    onScoreChange?.(pillar, level);
  };

  const scoredPillars = Object.values(localScores).filter(v => v > 0);
  const avgScore = scoredPillars.length > 0
    ? scoredPillars.reduce((a, b) => a + b, 0) / scoredPillars.length : 0;

  // Misalignment detection: high AI readiness but low KM governance
  const govScore = localScores['governance'] || 0;
  const hasMisalignment = aiReadinessScore != null && aiReadinessScore > 2.5 && govScore > 0 && govScore < 3;

  return (
    <div className="space-y-6" role="region" aria-labelledby="km-maturity-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600" aria-hidden="true"><BookOpen size={22} /></div>
          <div>
            <h3 id="km-maturity-heading" className="text-[15px] font-semibold text-slate-900">Knowledge Management Maturity</h3>
            <p className="text-xs text-slate-500">Gartner KM Maturity Model — 6 pillars × 5 levels. Cross-references with AI readiness.</p>
          </div>
        </div>
        {avgScore > 0 && (
          <div className="text-right" aria-live="polite">
            <p className="text-2xl font-bold text-slate-900">{avgScore.toFixed(1)}</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">KM Score</p>
          </div>
        )}
      </div>

      {hasMisalignment && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">KM-AI Misalignment Detected</p>
            <p className="text-xs text-amber-700 mt-1">
              High AI readiness ({aiReadinessScore?.toFixed(1)}) but low KM governance (Level {govScore}).
              This indicates fragile AI adoption that may not sustain without stronger knowledge governance.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm" role="table" aria-label="Knowledge management maturity scoring matrix">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-600 w-48">KM Pillar</th>
              {LEVELS.map(l => (
                <th key={l.value} className="text-center px-2 py-3 text-xs font-semibold text-slate-500">{l.value}. {l.name}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {KM_PILLARS.map(pillar => {
              const selected = localScores[pillar.id] || 0;
              return (
                <tr key={pillar.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">{pillar.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{pillar.desc}</p>
                  </td>
                  {LEVELS.map(l => (
                    <td key={l.value} className="text-center px-2 py-3">
                      <button
                        type="button"
                        disabled={readOnly}
                        onClick={() => handleSelect(pillar.id, l.value)}
                        aria-label={`${pillar.name} - Level ${l.value}: ${l.name}${selected === l.value ? ' (selected)' : ''}`}
                        aria-pressed={selected === l.value}
                        className={cn(
                          'w-8 h-8 rounded-lg text-xs font-bold transition-all focus:ring-2 focus:ring-blue-500 focus:outline-none',
                          selected === l.value ? `${l.color} ring-2 ring-offset-1 ring-current` : 'bg-slate-50 text-slate-400 hover:bg-slate-100',
                          readOnly ? 'cursor-default' : 'cursor-pointer'
                        )}
                      >
                        {l.value}
                      </button>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {scoredPillars.length === KM_PILLARS.length && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-700" role="status" aria-live="polite">
          <CheckCircle2 size={18} />
          <span className="font-medium">All 6 KM pillars scored. Overall KM maturity: {avgScore.toFixed(1)} ({LEVELS[Math.round(avgScore) - 1]?.name || 'N/A'})</span>
        </div>
      )}
    </div>
  );
}
