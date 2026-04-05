'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Loader2, Target, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { metricQuality as metricQualityApi } from '@/lib/api';

interface MetricQuality {
  id: string;
  metricId: string;
  metricName: string;
  measurability: number | null;
  correlation: number | null;
  actionability: number | null;
  cadence: number | null;
  overallQuality: number | null;
  flagged: boolean;
  recommendation: string | null;
}

interface Props {
  assessmentId: string;
}

const DIM_LABELS = [
  { key: 'measurability', label: 'Measurability', desc: 'Can it be measured reliably?' },
  { key: 'correlation', label: 'Correlation', desc: 'Does it correlate with the outcome?' },
  { key: 'actionability', label: 'Actionability', desc: 'Can the team influence it?' },
  { key: 'cadence', label: 'Cadence', desc: 'Is measurement frequency appropriate?' },
] as const;

function QualityBadge({ score }: { score: number | null }) {
  if (score == null) return <span className="text-xs text-slate-400">—</span>;
  const color = score >= 4 ? 'bg-emerald-50 text-emerald-700' : score >= 3 ? 'bg-blue-50 text-blue-700' : score >= 2 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700';
  return <span className={cn('px-2 py-0.5 rounded text-xs font-bold', color)}>{score}/5</span>;
}

export function MetricQualityDashboard({ assessmentId }: Props) {
  const [metrics, setMetrics] = useState<MetricQuality[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    metricQualityApi.list(assessmentId)
      .then(data => setMetrics(data as unknown as MetricQuality[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [assessmentId]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading metric quality data"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="sr-only">Loading metric quality data...</span></div>;

  if (metrics.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <Target size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Metric Quality Scoring</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Evaluate assessment metrics using Gartner&apos;s Metric Review Decision Tree.
          Each metric is scored on measurability, correlation, actionability, and cadence.
        </p>
        <p className="text-xs text-slate-400 mt-4">Sweet spot: 10–18 metrics per assessment level (Gartner)</p>
      </div>
    );
  }

  const flagged = metrics.filter(m => m.flagged);
  const passing = metrics.filter(m => !m.flagged);
  const avgQuality = metrics.reduce((sum, m) => sum + (m.overallQuality || 0), 0) / metrics.length;
  const metricCount = metrics.length;
  const inSweetSpot = metricCount >= 10 && metricCount <= 18;

  return (
    <div className="space-y-6" role="region" aria-labelledby="metric-quality-heading">
      <h2 id="metric-quality-heading" className="sr-only">Metric Quality Dashboard</h2>
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <SummaryCard label="Total Metrics" value={String(metricCount)} color={inSweetSpot ? 'text-emerald-600' : 'text-amber-600'} icon={<Target size={18} />} note={inSweetSpot ? 'In sweet spot (10-18)' : metricCount < 10 ? 'Below sweet spot' : 'Above sweet spot — risk of measurement fatigue'} />
        <SummaryCard label="Passing" value={String(passing.length)} color="text-emerald-600" icon={<CheckCircle2 size={18} />} />
        <SummaryCard label="Flagged" value={String(flagged.length)} color={flagged.length > 0 ? 'text-red-600' : 'text-slate-400'} icon={<AlertTriangle size={18} />} />
        <SummaryCard label="Avg Quality" value={avgQuality.toFixed(1)} color={avgQuality >= 3 ? 'text-blue-600' : 'text-amber-600'} icon={<Target size={18} />} note="/5.0" />
      </div>

      {!inSweetSpot && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-amber-700">
            {metricCount < 10
              ? `Only ${metricCount} metrics tracked. Gartner recommends 10-18 metrics for effective decision-making.`
              : `${metricCount} metrics tracked. Gartner finds organizations tracking 19+ metrics experience measurement fatigue and decision paralysis.`}
          </p>
        </div>
      )}

      {/* Flagged Metrics */}
      {flagged.length > 0 && (
        <div className="bg-white rounded-2xl border border-red-200 overflow-hidden">
          <div className="px-4 py-3 bg-red-50 border-b border-red-100 flex items-center gap-2">
            <XCircle size={16} className="text-red-500" />
            <h4 className="text-[13px] font-semibold text-red-800">Flagged Metrics (quality &lt; 3.0)</h4>
          </div>
          <div className="divide-y divide-red-50">
            {flagged.map(m => (
              <div key={m.id} className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-800">{m.metricName}</span>
                  <span className="text-xs font-bold text-red-600">{m.overallQuality?.toFixed(1)}/5.0</span>
                </div>
                <div className="flex gap-3 mt-2">
                  {DIM_LABELS.map(d => <QualityBadge key={d.key} score={m[d.key as keyof MetricQuality] as number | null} />)}
                </div>
                {m.recommendation && <p className="text-xs text-slate-500 mt-2 italic">{m.recommendation}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Metrics Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <h4 id="all-metrics-heading" className="text-[13px] font-semibold text-slate-700">All Metric Scores</h4>
        </div>
        <table className="w-full text-sm" role="table" aria-labelledby="all-metrics-heading">
          <thead>
            <tr className="bg-slate-50 text-slate-600">
              <th className="text-left px-4 py-2 font-semibold">Metric</th>
              {DIM_LABELS.map(d => <th key={d.key} className="text-center px-2 py-2 font-semibold text-xs">{d.label}</th>)}
              <th className="text-center px-4 py-2 font-semibold">Overall</th>
              <th className="text-center px-2 py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {metrics.map(m => (
              <tr key={m.id} className={m.flagged ? 'bg-red-50/30' : ''}>
                <td className="px-4 py-2 font-medium text-slate-800 text-xs">{m.metricName}</td>
                {DIM_LABELS.map(d => <td key={d.key} className="text-center px-2 py-2"><QualityBadge score={m[d.key as keyof MetricQuality] as number | null} /></td>)}
                <td className="text-center px-4 py-2 font-bold text-sm">{m.overallQuality?.toFixed(1) || '—'}</td>
                <td className="text-center px-2 py-2">
                  {m.flagged ? <AlertTriangle size={14} className="text-red-500 mx-auto" /> : <CheckCircle2 size={14} className="text-emerald-500 mx-auto" />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color, icon, note }: { label: string; value: string; color: string; icon: React.ReactNode; note?: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className={cn('mb-1', color)}>{icon}</div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className={cn('text-xl font-bold', color)}>{value} {note && <span className="text-xs font-normal text-slate-400">{note}</span>}</p>
    </div>
  );
}
