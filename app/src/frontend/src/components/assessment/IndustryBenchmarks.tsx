'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Loader2, AlertTriangle, ExternalLink } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { benchmarks as benchmarksApi } from '@/lib/api';

interface Benchmark {
  id: string;
  metricName: string;
  industry: string | null;
  percentile25: number | null;
  percentile50: number | null;
  percentile75: number | null;
  source: string;
  sourceYear: number;
}

interface Props {
  customerIndustry?: string;
  customerScore?: number;
}

export function IndustryBenchmarks({ customerIndustry, customerScore }: Props) {
  const [data, setData] = useState<Benchmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    benchmarksApi.list(customerIndustry)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load benchmarks'))
      .finally(() => setLoading(false));
  }, [customerIndustry]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading benchmarks"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="ml-2 text-sm text-slate-500">Loading benchmarks...</span></div>;
  if (error) return <div className="flex flex-col items-center py-12" role="alert"><AlertTriangle size={48} className="text-red-400 mb-4" aria-hidden="true" /><p className="text-sm text-slate-500">{error}</p></div>;

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <BarChart3 size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Industry Benchmarks</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          No benchmark data available. Benchmarks from Gartner and IDC research will appear here once configured.
        </p>
      </div>
    );
  }

  const chartData = data.map(b => ({
    name: b.metricName.length > 25 ? b.metricName.substring(0, 25) + '...' : b.metricName,
    p25: b.percentile25 || 0,
    p50: b.percentile50 || 0,
    p75: b.percentile75 || 0,
    fullName: b.metricName,
    source: b.source,
    year: b.sourceYear,
  }));

  return (
    <div className="space-y-6" role="region" aria-labelledby="industry-benchmarks-heading">
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 id="industry-benchmarks-heading" className="text-[15px] font-semibold text-slate-900">Industry Benchmarks</h3>
            <p className="text-xs text-slate-500 mt-1">
              Where your organization stands relative to industry baselines. Source: Gartner/IDC research.
            </p>
          </div>
          {customerIndustry && (
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">{customerIndustry}</span>
          )}
        </div>

        <div role="img" aria-label={`Industry benchmark bar chart showing percentile comparisons across ${data.length} metrics`}>
        <ResponsiveContainer width="100%" height={Math.max(200, data.length * 40)}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 140 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={140} />
            <Tooltip
              content={({ payload }) => {
                if (!payload?.length) return null;
                const d = payload[0]?.payload;
                return (
                  <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-xs">
                    <p className="font-semibold text-slate-800">{d.fullName}</p>
                    <p className="text-slate-500 mt-1">P25: {d.p25}% | P50: {d.p50}% | P75: {d.p75}%</p>
                    <p className="text-slate-400 mt-1">{d.source} ({d.year})</p>
                  </div>
                );
              }}
            />
            <Bar dataKey="p25" fill="#94a3b8" name="P25" radius={[0, 2, 2, 0]} />
            <Bar dataKey="p50" fill="#3b82f6" name="P50 (Median)" radius={[0, 2, 2, 0]} />
            <Bar dataKey="p75" fill="#10b981" name="P75" radius={[0, 2, 2, 0]} />
            {customerScore != null && (
              <ReferenceLine x={customerScore} stroke="#ef4444" strokeDasharray="5 5" label={{ value: 'You', fill: '#ef4444', fontSize: 11 }} />
            )}
          </BarChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Benchmark Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm" role="table" aria-label="Industry benchmark data table">
          <thead>
            <tr className="bg-slate-50 text-slate-600">
              <th scope="col" className="text-left px-4 py-2.5 font-semibold">Metric</th>
              <th className="text-center px-4 py-2.5 font-semibold">P25</th>
              <th className="text-center px-4 py-2.5 font-semibold">P50</th>
              <th className="text-center px-4 py-2.5 font-semibold">P75</th>
              <th className="text-left px-4 py-2.5 font-semibold">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map(b => (
              <tr key={b.id}>
                <td className="px-4 py-2.5 font-medium text-slate-800">{b.metricName}</td>
                <td className="text-center px-4 py-2.5 text-slate-500">{b.percentile25 ?? '—'}%</td>
                <td className="text-center px-4 py-2.5 font-medium text-blue-700">{b.percentile50 ?? '—'}%</td>
                <td className="text-center px-4 py-2.5 text-emerald-600">{b.percentile75 ?? '—'}%</td>
                <td className="px-4 py-2.5 text-xs text-slate-400 flex items-center gap-1">
                  {b.source} ({b.sourceYear}) <ExternalLink size={12} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
