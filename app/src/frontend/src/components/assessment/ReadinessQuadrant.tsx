'use client';

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label,
  Cell,
} from 'recharts';

interface Props {
  aiReadiness: number;
  humanReadiness: number;
  quadrant: string;
}

const QUADRANT_INFO: Record<string, { label: string; color: string; pct: string; strategy: string }> = {
  ideal: { label: 'Ideal', color: '#10b981', pct: '11%', strategy: 'Scale AI initiatives, pursue Upend business cases' },
  tech_first: { label: 'Tech-First', color: '#3b82f6', pct: '29%', strategy: 'Invest in change management (+100-200 days per AI project)' },
  people_first: { label: 'People-First', color: '#a855f7', pct: '24%', strategy: 'Accelerate technical infrastructure, data platform' },
  starting: { label: 'Starting', color: '#94a3b8', pct: '36%', strategy: 'Begin with Defend cases, build foundations on both axes' },
};

const QUADRANT_LABELS = [
  { x: 1, y: 3.5, label: 'Tech-First (29%)', color: '#3b82f6' },
  { x: 3.5, y: 3.5, label: 'Ideal (11%)', color: '#10b981' },
  { x: 1, y: 0.8, label: 'Starting (36%)', color: '#94a3b8' },
  { x: 3.5, y: 0.8, label: 'People-First (24%)', color: '#a855f7' },
];

export function ReadinessQuadrant({ aiReadiness, humanReadiness, quadrant }: Props) {
  const info = QUADRANT_INFO[quadrant] || QUADRANT_INFO.starting;
  const customerPoint = [{ x: humanReadiness, y: aiReadiness, name: 'Your Organization' }];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4" role="region" aria-labelledby="readiness-quadrant-heading">
      <div>
        <h3 id="readiness-quadrant-heading" className="text-[15px] font-semibold text-slate-900">AI Readiness × Human Readiness</h3>
        <p className="text-xs text-slate-500 mt-1">
          Gartner Golden Path — Only 11% of organizations score high on both axes.
        </p>
      </div>

      <div role="img" aria-label={`Readiness quadrant chart. AI Readiness: ${aiReadiness.toFixed(2)}, Human Readiness: ${humanReadiness.toFixed(2)}. Quadrant: ${info.label}`}>
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 30, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis type="number" dataKey="x" name="Human Readiness" domain={[0, 4]} tick={{ fontSize: 11 }}>
            <Label value="Human Readiness →" offset={-10} position="insideBottom" style={{ fontSize: 11, fill: '#64748b' }} />
          </XAxis>
          <YAxis type="number" dataKey="y" name="AI Readiness" domain={[0, 4]} tick={{ fontSize: 11 }}>
            <Label value="AI Readiness →" angle={-90} position="insideLeft" style={{ fontSize: 11, fill: '#64748b' }} />
          </YAxis>
          <ReferenceLine x={2} stroke="#cbd5e1" strokeDasharray="5 5" />
          <ReferenceLine y={2} stroke="#cbd5e1" strokeDasharray="5 5" />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(v: number) => v.toFixed(2)} />
          <Scatter data={customerPoint} fill={info.color}>
            {customerPoint.map((_, i) => (
              <Cell key={i} fill={info.color} r={10} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
      </div>

      {/* Quadrant labels overlay */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        {Object.entries(QUADRANT_INFO).map(([key, q]) => (
          <div key={key} className={`p-3 rounded-lg border ${quadrant === key ? 'border-2 bg-white shadow-sm' : 'border-slate-100 bg-slate-50/50'}`} style={{ borderColor: quadrant === key ? q.color : undefined }}>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: q.color }} />
              <span className="font-bold text-slate-700">{q.label} ({q.pct})</span>
              {quadrant === key && <span className="text-[9px] font-bold text-white px-1.5 py-0.5 rounded" style={{ backgroundColor: q.color }}>YOU</span>}
            </div>
            <p className="text-slate-500 mt-1">{q.strategy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
