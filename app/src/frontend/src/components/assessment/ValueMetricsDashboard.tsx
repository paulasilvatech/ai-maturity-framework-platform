'use client';

import { useState, useEffect } from 'react';
import { TrendingDown, TrendingUp, AlertTriangle, Loader2, DollarSign, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { valueMetrics } from '@/lib/api';

interface ValueMetric {
  id: string;
  metricCategory: string;
  metricName: string;
  metricValue: number | null;
  metricUnit: string | null;
  timeSavedHoursWeekly: number | null;
  valueCreatedHoursWeekly: number | null;
}

export function ValueMetricsDashboard({ assessmentId }: { assessmentId: string }) {
  const [metrics, setMetrics] = useState<ValueMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    valueMetrics.list(assessmentId)
      .then(setMetrics)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load metrics'))
      .finally(() => setLoading(false));
  }, [assessmentId]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading value metrics"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="ml-2 text-sm text-slate-500">Loading value metrics...</span></div>;
  if (error) return <div className="flex flex-col items-center py-12" role="alert"><AlertTriangle size={48} className="text-red-400 mb-4" aria-hidden="true" /><p className="text-sm text-slate-500">{error}</p></div>;

  if (metrics.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <DollarSign size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">C-Suite Value Metrics</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          No value metrics recorded yet. Track AI-driven cost reduction and revenue growth metrics here.
        </p>
      </div>
    );
  }

  const reduceCost = metrics.filter(m => m.metricCategory === 'reduce_cost');
  const growRevenue = metrics.filter(m => m.metricCategory === 'grow_revenue');

  // Productivity paradox calculation
  const totalTimeSaved = metrics.reduce((sum, m) => sum + (m.timeSavedHoursWeekly || 0), 0);
  const totalValueCreated = metrics.reduce((sum, m) => sum + (m.valueCreatedHoursWeekly || 0), 0);
  const paradoxRatio = totalTimeSaved > 0 ? (totalValueCreated / totalTimeSaved * 100) : 0;

  const chartData = metrics.map(m => ({
    name: m.metricName.length > 20 ? m.metricName.substring(0, 20) + '...' : m.metricName,
    value: m.metricValue || 0,
    category: m.metricCategory,
  }));

  return (
    <div className="space-y-6" role="region" aria-labelledby="value-metrics-heading">
      <h2 id="value-metrics-heading" className="sr-only">C-Suite Value Metrics Dashboard</h2>
      {/* Productivity Paradox Warning */}
      {totalTimeSaved > 0 && paradoxRatio < 50 && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Productivity Paradox Detected</p>
            <p className="text-xs text-amber-700 mt-1">
              {totalTimeSaved.toFixed(1)} hrs/week saved but only {totalValueCreated.toFixed(1)} hrs/week on value-adding work ({paradoxRatio.toFixed(0)}%).
              Gartner shows employees save 5.47 hrs/week from AI but only reinvest 1.7 hrs in value work (31%).
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5" role="region" aria-labelledby="reduce-cost-heading">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600" aria-hidden="true"><TrendingDown size={18} /></div>
            <h4 id="reduce-cost-heading" className="text-[13px] font-semibold text-slate-700">Reduce Cost</h4>
          </div>
          <p className="text-2xl font-bold text-slate-900">{reduceCost.length} <span className="text-sm font-normal text-slate-500">metrics</span></p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5" role="region" aria-labelledby="grow-revenue-heading">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600" aria-hidden="true"><TrendingUp size={18} /></div>
            <h4 id="grow-revenue-heading" className="text-[13px] font-semibold text-slate-700">Grow Revenue</h4>
          </div>
          <p className="text-2xl font-bold text-slate-900">{growRevenue.length} <span className="text-sm font-normal text-slate-500">metrics</span></p>
        </div>
      </div>

      {/* Time Saved vs Value Created */}
      {totalTimeSaved > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5" role="region" aria-labelledby="time-saved-heading">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={18} className="text-slate-500" aria-hidden="true" />
            <h4 id="time-saved-heading" className="text-[13px] font-semibold text-slate-700">Time Saved vs Value Created (weekly)</h4>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '100%' }} />
              </div>
              <p className="text-xs text-slate-500 mt-1">{totalTimeSaved.toFixed(1)} hrs saved</p>
            </div>
            <div className="flex-1">
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${paradoxRatio}%` }} />
              </div>
              <p className="text-xs text-slate-500 mt-1">{totalValueCreated.toFixed(1)} hrs on value work ({paradoxRatio.toFixed(0)}%)</p>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Chart */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h4 className="text-[13px] font-semibold text-slate-700 mb-4">Metric Values</h4>
          <div role="img" aria-label={`Bar chart showing ${chartData.length} value metrics comparing cost reduction and revenue growth`}>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData} layout="vertical" margin={{ left: 120 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={120} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.category === 'reduce_cost' ? '#10b981' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
