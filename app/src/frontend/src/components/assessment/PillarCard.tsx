import type { PillarScore } from '@/types';
import MaturityBadge from './MaturityBadge';

const PILLAR_ACCENT: Record<number, string> = {
  1: 'border-l-ms-blue',
  2: 'border-l-ms-green',
  3: 'border-l-ms-yellow',
};

export default function PillarCard({ pillarScore }: { pillarScore: PillarScore }) {
  const pct = Math.round(pillarScore.completionPct);
  const accent = PILLAR_ACCENT[pillarScore.pillar] || 'border-l-slate-400';

  return (
    <div className={`rounded-xl border border-slate-200 border-l-4 bg-white p-6 shadow-card ${accent}`} role="region" aria-labelledby={`pillar-${pillarScore.pillar}-heading`}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Pillar {pillarScore.pillar}</p>
          <h3 id={`pillar-${pillarScore.pillar}-heading`} className="text-[15px] font-semibold text-slate-900">{pillarScore.name}</h3>
        </div>
        <MaturityBadge level={pillarScore.level} />
      </div>

      <div className="mb-4 flex items-end gap-1" aria-label={`Score: ${pillarScore.score.toFixed(2)} out of 4.0`}>
        <span className="text-3xl font-bold text-slate-900">{pillarScore.score.toFixed(2)}</span>
        <span className="mb-1 text-sm text-slate-400">/ 4.0</span>
      </div>

      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between text-[12px] text-slate-400">
          <span>Completion</span>
          <span className="font-medium">{pct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Completion: ${pct}%`}>
          <div className="h-1.5 rounded-full bg-primary-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="space-y-1.5">
        {pillarScore.capabilities.map((cap) => (
          <div key={cap.id} className="flex items-center justify-between text-[12px]">
            <span className="truncate text-slate-500">{cap.id} {cap.name}</span>
            <span className="ml-2 font-mono font-medium text-slate-800">{cap.score.toFixed(1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
