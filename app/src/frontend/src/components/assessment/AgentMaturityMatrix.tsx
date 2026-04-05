'use client';

import { useState, useEffect } from 'react';
import { Bot, AlertTriangle, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { agentMaturity } from '@/lib/api';

const CAPABILITIES = ['perception', 'decisioning', 'actioning', 'agency', 'adaptability', 'knowledge'] as const;
const LEVELS = ['minimal', 'emerging', 'basic', 'intermediate', 'advanced'] as const;

const CAPABILITY_LABELS: Record<string, { name: string; desc: string }> = {
  perception: { name: 'Perception', desc: 'How the agent senses its environment' },
  decisioning: { name: 'Decisioning', desc: 'How the agent makes choices' },
  actioning: { name: 'Actioning', desc: 'How the agent executes tasks' },
  agency: { name: 'Agency', desc: 'Degree of autonomy' },
  adaptability: { name: 'Adaptability', desc: 'Ability to learn and evolve' },
  knowledge: { name: 'Knowledge', desc: 'Breadth of understanding' },
};

const LEVEL_LABELS: Record<string, { short: string[] }> = {
  perception: { short: ['Simple', 'Signals', 'Attentive', 'Active', 'Integral'] },
  decisioning: { short: ['Mechanical', 'Deterministic', 'Analytical', 'Optimized', 'Strategic'] },
  actioning: { short: ['Rigid', 'Controlled', 'Situational', 'Orchestrated', 'Proactive'] },
  agency: { short: ['Reactive', 'Assistive', 'Augmented', 'Autonomous', 'Independent'] },
  adaptability: { short: ['Static', 'Contextual', 'Dynamic', 'Learning', 'Evolving'] },
  knowledge: { short: ['Limited', 'Specialized', 'Multidisciplinary', 'Abstracted', 'Universal'] },
};

const LEVEL_COLORS = ['bg-slate-100', 'bg-blue-50', 'bg-indigo-50', 'bg-purple-50', 'bg-emerald-50'];
const LEVEL_ACTIVE = ['bg-slate-300 ring-slate-400', 'bg-blue-300 ring-blue-400', 'bg-indigo-300 ring-indigo-400', 'bg-purple-300 ring-purple-400', 'bg-emerald-300 ring-emerald-400'];

const SWEET_SPOT_LABELS: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
  viable: { icon: <CheckCircle2 size={18} />, label: 'AI Agent Sweet Spot — Viable', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  overkill: { icon: <XCircle size={18} />, label: 'Overkill — Traditional automation sufficient', color: 'text-slate-600 bg-slate-50 border-slate-200' },
  not_ready: { icon: <AlertTriangle size={18} />, label: 'Not Ready — Too complex/risky for current agent tech', color: 'text-red-600 bg-red-50 border-red-200' },
  costs_prohibitive: { icon: <XCircle size={18} />, label: 'Costs Prohibitive', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  needs_human_touch: { icon: <XCircle size={18} />, label: 'Needs Human Touch', color: 'text-violet-600 bg-violet-50 border-violet-200' },
  reliability_concern: { icon: <AlertTriangle size={18} />, label: 'Reliability Concern', color: 'text-orange-600 bg-orange-50 border-orange-200' },
  realtime_constraint: { icon: <AlertTriangle size={18} />, label: 'Real-time Constraint', color: 'text-red-600 bg-red-50 border-red-200' },
};

interface Props {
  assessmentId?: string;
  scores?: Record<string, number>;
  sweetSpotResult?: string;
  onScoreChange?: (capability: string, level: number) => void;
  readOnly?: boolean;
}

export function AgentMaturityMatrix({ assessmentId, scores: initialScores = {}, sweetSpotResult: initialSweetSpot, onScoreChange, readOnly = false }: Props) {
  const [localScores, setLocalScores] = useState<Record<string, number>>(initialScores);
  const [sweetSpotResult, setSweetSpotResult] = useState<string | undefined>(initialSweetSpot);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(!!assessmentId);

  useEffect(() => {
    if (!assessmentId) { setLoading(false); return; }
    agentMaturity.getAgent(assessmentId)
      .then(data => {
        if (data) {
          setAgentId(data.id);
          setSweetSpotResult(data.sweetSpotResult || undefined);
          const mapped: Record<string, number> = {};
          for (const s of data.capabilityScores) mapped[s.capability] = s.levelNumeric;
          setLocalScores(mapped);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [assessmentId]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading agent maturity matrix"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="sr-only">Loading agent maturity matrix...</span></div>;

  const handleSelect = async (capability: string, levelIdx: number) => {
    if (readOnly) return;
    const newLevel = levelIdx + 1;
    const newScores = { ...localScores, [capability]: newLevel };
    setLocalScores(newScores);
    onScoreChange?.(capability, newLevel);

    // Persist to backend if we have an agent assessment
    if (agentId) {
      const levelName = LEVELS[levelIdx];
      await agentMaturity.scoreAgentCapability(agentId, {
        capability, level: levelName, levelNumeric: newLevel,
      }).catch(() => {});
    }
  };

  const avgScore = Object.values(localScores).length > 0
    ? Object.values(localScores).reduce((a, b) => a + b, 0) / Object.values(localScores).length
    : 0;

  const sweetSpot = sweetSpotResult ? SWEET_SPOT_LABELS[sweetSpotResult] : null;

  return (
    <div className="space-y-6" role="region" aria-labelledby="agent-maturity-heading">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600" aria-hidden="true"><Bot size={22} /></div>
          <div>
            <h3 id="agent-maturity-heading" className="text-[15px] font-semibold text-slate-900">AI Agent Maturity Assessment</h3>
            <p className="text-xs text-slate-500">Gartner AI Agent Assessment Framework — 6 capabilities × 5 levels</p>
          </div>
        </div>
        {avgScore > 0 && (
          <div className="text-right" aria-live="polite">
            <p className="text-2xl font-bold text-slate-900">{avgScore.toFixed(1)}</p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Avg Level</p>
          </div>
        )}
      </div>

      {/* Sweet Spot Result */}
      {sweetSpot && (
        <div className={cn('flex items-center gap-2 p-3 rounded-xl border', sweetSpot.color)}>
          {sweetSpot.icon}
          <span className="text-sm font-semibold">{sweetSpot.label}</span>
        </div>
      )}

      {/* Matrix Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm" role="table" aria-label="Agent maturity capability scores matrix">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-4 py-3 font-semibold text-slate-600 w-40">Capability</th>
              {LEVELS.map((level, i) => (
                <th key={level} className="text-center px-2 py-3 font-semibold text-slate-500 capitalize text-xs">
                  L{i + 1}: {level}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {CAPABILITIES.map((cap) => {
              const selectedLevel = localScores[cap] || 0;
              const labels = LEVEL_LABELS[cap]?.short || [];
              return (
                <tr key={cap} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-800">{CAPABILITY_LABELS[cap]?.name}</p>
                    <p className="text-[10px] text-slate-400">{CAPABILITY_LABELS[cap]?.desc}</p>
                  </td>
                  {LEVELS.map((_, i) => {
                    const isSelected = selectedLevel === i + 1;
                    return (
                      <td key={i} className="text-center px-2 py-3">
                        <button
                          type="button"
                          disabled={readOnly}
                          onClick={() => handleSelect(cap, i)}
                          aria-label={`${CAPABILITY_LABELS[cap]?.name} - Level ${i + 1}: ${labels[i] || LEVELS[i]}${isSelected ? ' (selected)' : ''}`}
                          aria-pressed={isSelected}
                          className={cn(
                            'px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all focus:ring-2 focus:ring-blue-500 focus:outline-none',
                            isSelected ? `${LEVEL_ACTIVE[i]} ring-2` : `${LEVEL_COLORS[i]} hover:shadow-sm`,
                            readOnly ? 'cursor-default' : 'cursor-pointer'
                          )}
                        >
                          {labels[i] || LEVELS[i]}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
