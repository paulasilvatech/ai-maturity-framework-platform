'use client';

import { useState, useEffect } from 'react';
import { Shield, TrendingUp, Rocket, AlertTriangle, Loader2, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { businessCases } from '@/lib/api';

interface BusinessCase {
  id: string;
  assessmentId: string;
  strategyId: string;
  caseType: string;
  estimatedRoi: string | null;
  rationale: string | null;
  classifiedBy: string | null;
  classifiedAt: string;
}

const CASE_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; icon: React.ReactNode; desc: string }> = {
  defend: {
    label: 'Defend',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: <Shield size={20} />,
    desc: 'ROE ~$500/worker. Productivity gains — time saved, error reduction.',
  },
  extend: {
    label: 'Extend',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: <TrendingUp size={20} />,
    desc: 'ROI ~134%. Process transformation — new workflows, automated pipelines.',
  },
  upend: {
    label: 'Upend',
    color: 'text-purple-700',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    icon: <Rocket size={20} />,
    desc: 'Return on Future. Strategic bets on new business models enabled by AI.',
  },
};

const PIE_COLORS = { defend: '#f59e0b', extend: '#3b82f6', upend: '#8b5cf6' };

interface Props {
  assessmentId: string;
  strategies?: Array<{ id: string; name: string }>;
}

export function BusinessCaseCards({ assessmentId, strategies = [] }: Props) {
  const [cases, setCases] = useState<BusinessCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    businessCases.list(assessmentId)
      .then(setCases)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load business cases'))
      .finally(() => setLoading(false));
  }, [assessmentId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12" role="status" aria-label="Loading business cases">
        <Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" />
        <span className="ml-2 text-sm text-slate-500">Loading business cases...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center" role="alert">
        <AlertTriangle size={48} className="text-red-400 mb-4" aria-hidden="true" />
        <p className="text-sm text-slate-500">{error}</p>
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <PieChartIcon size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Business Case Classification</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          No strategies have been classified yet. The facilitator can classify each strategy (S1–S7) as Defend, Extend, or Upend.
        </p>
      </div>
    );
  }

  // Portfolio distribution
  const distribution = { defend: 0, extend: 0, upend: 0 };
  for (const c of cases) {
    const t = c.caseType.toLowerCase();
    if (t in distribution) distribution[t as keyof typeof distribution]++;
  }
  const total = cases.length;
  const defendPct = Math.round((distribution.defend / total) * 100);
  const showWarning = defendPct > 50;

  const pieData = Object.entries(distribution)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({
      name: CASE_CONFIG[key]?.label || key,
      value,
      color: PIE_COLORS[key as keyof typeof PIE_COLORS] || '#94a3b8',
    }));

  return (
    <div className="space-y-6" role="region" aria-labelledby="business-cases-heading">
      <h2 id="business-cases-heading" className="sr-only">Business Case Classification</h2>
      {/* Warning Banner */}
      {showWarning && (
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Portfolio Imbalance Detected</p>
            <p className="text-xs text-amber-700 mt-1">
              {defendPct}% of strategies are Defend-only. Gartner research shows organizations with &gt;50% Defend investments underperform.
              Ideal portfolio: 10% Defend, 80% Extend, 10% Upend.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribution Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h4 id="portfolio-dist-heading" className="text-[13px] font-semibold text-slate-700 mb-4">Portfolio Distribution</h4>
          <div role="img" aria-label={`Portfolio distribution: ${pieData.map(d => `${d.name} ${d.value}`).join(', ')}`}>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value} (${Math.round((value / total) * 100)}%)`} />
            </PieChart>
          </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {pieData.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-slate-600">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Case Cards */}
        <div className="lg:col-span-2 space-y-3" role="list" aria-label="Business case cards">
          {cases.map((bc) => {
            const config = CASE_CONFIG[bc.caseType.toLowerCase()] || CASE_CONFIG.defend;
            const strategyName = strategies.find((s) => s.id === bc.strategyId)?.name || bc.strategyId;
            return (
              <div key={bc.id} role="listitem" aria-label={`${strategyName} - ${config.label}`} className={`rounded-xl border ${config.border} ${config.bg} p-4`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/80 ${config.color}`}>{config.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{strategyName}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/60 ${config.color}`}>
                          {config.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{config.desc}</p>
                    </div>
                  </div>
                  {bc.estimatedRoi && (
                    <span className="text-xs font-semibold text-slate-700 bg-white/60 px-2.5 py-1 rounded-lg">
                      ROI: {bc.estimatedRoi}
                    </span>
                  )}
                </div>
                {bc.rationale && (
                  <p className="text-xs text-slate-500 mt-3 pl-11">{bc.rationale}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
