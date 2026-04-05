'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, BarChart3, Loader2 } from 'lucide-react';
import { odm as odmApi } from '@/lib/api';

interface OdmMapping {
  capabilityId: string;
  metricType: string;
  metricName: string;
  businessOutcome: string;
  unit: string;
}

interface Props {
  assessmentId?: string;
  mappings?: OdmMapping[];
}

const TYPE_BADGES: Record<string, { label: string; color: string; bg: string }> = {
  operational: { label: 'Operational', color: 'text-slate-600', bg: 'bg-slate-100' },
  business: { label: 'Business', color: 'text-blue-700', bg: 'bg-blue-50' },
  leading: { label: 'Leading', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  lagging: { label: 'Lagging', color: 'text-amber-700', bg: 'bg-amber-50' },
};

export function OdmMetricsPanel({ assessmentId, mappings: initialMappings }: Props) {
  const [mappings, setMappings] = useState<OdmMapping[]>(initialMappings || []);
  const [loading, setLoading] = useState(!initialMappings && !!assessmentId);

  useEffect(() => {
    if (initialMappings || !assessmentId) return;
    odmApi.getMappings()
      .then(data => setMappings(data as unknown as OdmMapping[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [assessmentId, initialMappings]);

  if (loading) return <div className="flex items-center justify-center py-12" role="status" aria-label="Loading ODM metrics"><Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" /><span className="sr-only">Loading ODM metrics...</span></div>;

  if (!mappings || mappings.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <BarChart3 size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Outcome-Driven Metrics</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          No ODM mappings configured yet. Each capability maps operational metrics to business outcomes.
        </p>
      </div>
    );
  }

  // Group by capability
  const grouped = new Map<string, OdmMapping[]>();
  for (const m of mappings) {
    const existing = grouped.get(m.capabilityId) || [];
    existing.push(m);
    grouped.set(m.capabilityId, existing);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden" role="region" aria-labelledby="odm-metrics-heading">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <TrendingUp size={20} className="text-blue-600" aria-hidden="true" />
          <h3 id="odm-metrics-heading" className="text-[15px] font-semibold text-slate-900">Outcome-Driven Metrics (ODM)</h3>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Maps operational metrics (below the line) to business outcomes (above the line). Source: Gartner ODM Framework.
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {Array.from(grouped.entries()).map(([capId, items]) => (
          <div key={capId} className="p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">{capId}</p>
            <div className="space-y-2">
              {items.map((m, i) => {
                const badge = TYPE_BADGES[m.metricType] || TYPE_BADGES.operational;
                const isAboveLine = m.metricType === 'business' || m.metricType === 'lagging';
                return (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${badge.bg} ${badge.color}`}>
                      {badge.label}
                    </span>
                    <span className="text-slate-700 font-medium">{m.metricName}</span>
                    {m.businessOutcome && (
                      <>
                        {isAboveLine ? (
                          <ArrowUpRight size={14} className="text-blue-500 shrink-0" />
                        ) : (
                          <ArrowDownRight size={14} className="text-slate-400 shrink-0" />
                        )}
                        <span className="text-slate-500 text-xs">{m.businessOutcome}</span>
                      </>
                    )}
                    {m.unit && <span className="text-[10px] text-slate-400">({m.unit})</span>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
