'use client';

import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Minus, AlertTriangle, Loader2, GitCompareArrows } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { comparison } from '@/lib/api';

interface ComparisonItem {
  capabilityId: string;
  baselineScore: number;
  retestScore: number;
  delta: number;
  timeElapsedMonths: number;
  improvementRate: number;
  regressed: boolean;
}

interface Props {
  baselineId: string;
  retestId: string;
}

export function AssessmentComparison({ baselineId, retestId }: Props) {
  const [items, setItems] = useState<ComparisonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    comparison.get(baselineId, retestId)
      .then(setItems)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load comparison'))
      .finally(() => setLoading(false));
  }, [baselineId, retestId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16" role="status" aria-label="Loading comparison">
        <Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" />
        <span className="ml-2 text-sm text-slate-500">Loading comparison...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center" role="alert">
        <AlertTriangle size={48} className="text-red-400 mb-4" aria-hidden="true" />
        <p className="text-sm text-slate-500">{error}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <GitCompareArrows size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">No Comparison Data</h3>
        <p className="text-sm text-slate-500">Both baseline and re-assessment must have scores calculated.</p>
      </div>
    );
  }

  const improved = items.filter((i) => i.delta > 0).length;
  const regressed = items.filter((i) => i.regressed).length;
  const unchanged = items.filter((i) => i.delta === 0).length;
  const avgDelta = items.reduce((sum, i) => sum + i.delta, 0) / items.length;
  const timeElapsed = items[0]?.timeElapsedMonths || 0;

  // Radar chart data
  const radarData = items.slice(0, 12).map((item) => ({
    capability: item.capabilityId.replace(/\d+\./, '').substring(0, 15),
    baseline: item.baselineScore,
    current: item.retestScore,
  }));

  return (
    <div className="space-y-6" role="region" aria-labelledby="comparison-heading">
      {/* Summary Cards */}
      <h2 id="comparison-heading" className="sr-only">Assessment Comparison Results</h2>
      <div className="grid grid-cols-4 gap-4">
        <SummaryCard label="Improved" value={String(improved)} color="text-emerald-600" bg="bg-emerald-50" icon={<ArrowUp size={20} />} />
        <SummaryCard label="Regressed" value={String(regressed)} color="text-red-600" bg="bg-red-50" icon={<ArrowDown size={20} />} />
        <SummaryCard label="Unchanged" value={String(unchanged)} color="text-slate-600" bg="bg-slate-100" icon={<Minus size={20} />} />
        <SummaryCard label="Avg Delta" value={avgDelta > 0 ? `+${avgDelta.toFixed(2)}` : avgDelta.toFixed(2)} color={avgDelta > 0 ? 'text-emerald-600' : avgDelta < 0 ? 'text-red-600' : 'text-slate-600'} bg="bg-blue-50" icon={<GitCompareArrows size={20} />} />
      </div>

      {/* Radar Chart */}
      {radarData.length > 2 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 id="score-evolution-heading" className="text-[15px] font-semibold text-slate-900 mb-4">Score Evolution</h3>
          <div role="img" aria-label={`Score evolution radar chart comparing baseline and current scores across ${radarData.length} capabilities`}>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="capability" tick={{ fontSize: 11, fill: '#64748b' }} />
              <PolarRadiusAxis angle={30} domain={[0, 4]} tick={{ fontSize: 10 }} />
              <Radar name="Baseline" dataKey="baseline" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.15} strokeDasharray="5 5" />
              <Radar name="Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
          </div>
          {timeElapsed > 0 && (
            <p className="text-xs text-slate-400 text-center mt-2">
              Elapsed: {timeElapsed.toFixed(1)} months | Improvement rate: {(avgDelta / Math.max(timeElapsed, 1)).toFixed(3)}/month
            </p>
          )}
        </div>
      )}

      {/* Capability Delta Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 id="capability-deltas-heading" className="text-[15px] font-semibold text-slate-900">Capability Deltas</h3>
        </div>
        <table className="w-full text-sm" role="table" aria-labelledby="capability-deltas-heading">
          <thead>
            <tr className="bg-slate-50 text-slate-600">
              <th className="text-left px-4 py-2.5 font-semibold">Capability</th>
              <th className="text-center px-4 py-2.5 font-semibold">Baseline</th>
              <th className="text-center px-4 py-2.5 font-semibold">Current</th>
              <th className="text-center px-4 py-2.5 font-semibold">Delta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.capabilityId} className={item.regressed ? 'bg-red-50/50' : ''}>
                <td className="px-4 py-2.5 font-medium text-slate-800">
                  {item.capabilityId}
                  {item.regressed && <AlertTriangle size={14} className="inline ml-1.5 text-red-500" />}
                </td>
                <td className="text-center px-4 py-2.5 text-slate-500">{item.baselineScore.toFixed(2)}</td>
                <td className="text-center px-4 py-2.5 text-slate-800 font-medium">{item.retestScore.toFixed(2)}</td>
                <td className="text-center px-4 py-2.5">
                  <span className={`inline-flex items-center gap-1 font-bold text-xs ${item.delta > 0 ? 'text-emerald-600' : item.delta < 0 ? 'text-red-600' : 'text-slate-400'}`}>
                    {item.delta > 0 ? <ArrowUp size={14} /> : item.delta < 0 ? <ArrowDown size={14} /> : <Minus size={14} />}
                    {item.delta > 0 ? '+' : ''}{item.delta.toFixed(2)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color, bg, icon }: { label: string; value: string; color: string; bg: string; icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
      <div className={`p-2.5 rounded-lg ${bg} ${color}`}>{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className={`text-xl font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );
}
