'use client';

import { useState, useEffect } from 'react';
import { Zap, Loader2, AlertTriangle, Droplets, Waves } from 'lucide-react';
import { velocity as velocityApi } from '@/lib/api';

interface VelocityData {
  adoptionPhase: string | null;
  scoreImprovement: number | null;
  timeElapsedMonths: number | null;
  velocityScore: number | null;
  velocityPattern: string | null;
}

const PHASES = [
  { id: 'experimentation', label: 'Experimentation', range: '0–6 mo', color: 'bg-slate-200', textColor: 'text-slate-600' },
  { id: 'integration', label: 'Integration', range: '6–12 mo', color: 'bg-blue-200', textColor: 'text-blue-700' },
  { id: 'transformation', label: 'Transformation', range: '12–24 mo', color: 'bg-purple-200', textColor: 'text-purple-700' },
  { id: 'innovation', label: 'Innovation', range: '24+ mo', color: 'bg-emerald-200', textColor: 'text-emerald-700' },
];

export function ValueVelocityChart({ assessmentId }: { assessmentId: string }) {
  const [data, setData] = useState<VelocityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    velocityApi.get(assessmentId)
      .then((d) => setData(d))
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load velocity'))
      .finally(() => setLoading(false));
  }, [assessmentId]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading velocity data"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="sr-only">Loading velocity data...</span></div>;
  if (error) return <div className="flex flex-col items-center py-12" role="alert"><AlertTriangle size={48} className="text-red-400 mb-4" aria-hidden="true" /><p className="text-sm text-slate-500">{error}</p></div>;

  if (!data) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <Zap size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Value Velocity</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          No velocity data yet. Velocity is calculated when a re-assessment is compared to the baseline.
        </p>
      </div>
    );
  }

  const isStream = data.velocityPattern === 'value_stream';
  const currentPhaseIdx = PHASES.findIndex(p => p.id === data.adoptionPhase);

  return (
    <div className="space-y-6" role="region" aria-labelledby="value-velocity-heading">
      <h2 id="value-velocity-heading" className="sr-only">Value Velocity</h2>
      {/* Pattern Indicator */}
      <div className={`rounded-xl border p-5 ${isStream ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`} role="status" aria-live="polite">
        <div className="flex items-center gap-3">
          {isStream ? <Waves size={24} className="text-emerald-600" /> : <Droplets size={24} className="text-amber-600" />}
          <div>
            <p className={`text-sm font-bold ${isStream ? 'text-emerald-800' : 'text-amber-800'}`}>
              {isStream ? 'Value Stream' : 'Value Drip'}
            </p>
            <p className={`text-xs ${isStream ? 'text-emerald-700' : 'text-amber-700'}`}>
              {isStream
                ? 'Sustained, compounding returns. AI initiatives are delivering consistent value.'
                : 'Slow, incremental gains. Consider accelerating from Defend to Extend business cases.'}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className={`text-2xl font-bold ${isStream ? 'text-emerald-700' : 'text-amber-700'}`}>
              {data.velocityScore?.toFixed(3) || '0.000'}
            </p>
            <p className="text-[10px] text-slate-500">velocity/month</p>
          </div>
        </div>
      </div>

      {/* Phase Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6" role="region" aria-labelledby="phase-timeline-heading">
        <h4 id="phase-timeline-heading" className="text-[13px] font-semibold text-slate-700 mb-4">Adoption Phase Timeline</h4>
        <div className="flex gap-1">
          {PHASES.map((phase, i) => (
            <div key={phase.id} className="flex-1">
              <div className={`h-3 rounded-full ${i <= currentPhaseIdx ? phase.color : 'bg-slate-100'} transition-all`} />
              <div className="mt-2 text-center">
                <p className={`text-[11px] font-semibold ${i === currentPhaseIdx ? phase.textColor : 'text-slate-400'}`}>
                  {phase.label}
                  {i === currentPhaseIdx && ' ●'}
                </p>
                <p className="text-[10px] text-slate-400">{phase.range}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score Improvement</p>
          <p className="text-xl font-bold text-slate-900 mt-1">
            {(data.scoreImprovement || 0) > 0 ? '+' : ''}{data.scoreImprovement?.toFixed(2) || '0.00'}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time Elapsed</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{data.timeElapsedMonths?.toFixed(1) || '0'} <span className="text-sm font-normal">months</span></p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Impact</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{data.velocityScore?.toFixed(3) || '0'} <span className="text-sm font-normal">/month</span></p>
        </div>
      </div>
    </div>
  );
}
