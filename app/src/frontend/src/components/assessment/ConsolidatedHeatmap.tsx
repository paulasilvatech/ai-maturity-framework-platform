'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, Users, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { consolidated } from '@/lib/api';

interface Area {
  id: string;
  scopeName: string;
  totalDevelopers: number;
  overallScore: number;
  overallLevel: string;
}

interface CapScore {
  id: string;
  name: string;
  score: number;
  level: string;
}

const LEVEL_COLORS: Record<string, string> = {
  L0: 'bg-slate-100 text-slate-600',
  L1: 'bg-blue-50 text-blue-700',
  L2: 'bg-indigo-50 text-indigo-700',
  L3: 'bg-purple-50 text-purple-700',
  L4: 'bg-emerald-50 text-emerald-700',
};

export function ConsolidatedHeatmap({ engagementId }: { engagementId: string }) {
  const [areas, setAreas] = useState<Area[]>([]);
  const [capRows, setCapRows] = useState<CapScore[]>([]);
  const [overallScore, setOverallScore] = useState<number>(0);
  const [overallLevel, setOverallLevel] = useState<string>('L0');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [areasData, scoresData] = await Promise.all([
          consolidated.getAreas(engagementId),
          consolidated.getScores(engagementId),
        ]);
        setAreas(areasData);
        setOverallScore(scoresData.overallScore);
        setOverallLevel(scoresData.overallLevel);

        const caps: CapScore[] = [];
        for (const pillar of scoresData.pillarScores) {
          for (const cap of pillar.capabilities) {
            caps.push({ id: cap.id, name: cap.name, score: cap.score, level: cap.level });
          }
        }
        setCapRows(caps);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load consolidated data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [engagementId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16" role="status" aria-label="Loading consolidated view">
        <Loader2 size={24} className="animate-spin text-blue-500" aria-hidden="true" />
        <span className="ml-2 text-sm text-slate-500">Loading consolidated view...</span>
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

  if (areas.length < 2) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
        <Users size={48} className="text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Multi-Area View</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Consolidated view requires 2+ area assessments within the same engagement.
          Currently there {areas.length === 1 ? 'is 1 area' : 'are no areas'}.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" role="region" aria-labelledby="heatmap-heading">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 id="heatmap-heading" className="text-lg font-bold text-slate-900">Cross-Area Heatmap</h3>
            <p className="text-sm text-slate-500 mt-1">
              Consolidated scores across {areas.length} areas. Overall: {overallLevel} ({overallScore.toFixed(2)})
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm" role="table" aria-labelledby="heatmap-heading">
          <thead>
            <tr className="bg-slate-50">
              <th scope="col" className="text-left px-4 py-3 font-semibold text-slate-600 sticky left-0 bg-slate-50 min-w-[200px]">Capability</th>
              {areas.map((area) => (
                <th scope="col" key={area.id} className="text-center px-4 py-3 font-semibold text-slate-600 min-w-[120px]">
                  <div>{area.scopeName || 'Area'}</div>
                  <div className="text-[10px] font-normal text-slate-400">{area.totalDevelopers} devs</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {capRows.map((cap) => (
              <tr key={cap.id} className="hover:bg-slate-50/50">
                <td className="px-4 py-3 font-medium text-slate-800 sticky left-0 bg-white">
                  <span className="text-[10px] text-slate-400 mr-1.5">{cap.id}</span>
                  {cap.name}
                </td>
                {areas.map((area) => (
                  <td key={area.id} className="text-center px-4 py-3">
                    <span className={cn('inline-block px-2.5 py-1 rounded-lg text-xs font-bold', LEVEL_COLORS[cap.level] || LEVEL_COLORS.L0)}>
                      {cap.level} ({cap.score.toFixed(1)})
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-50 font-semibold">
              <td className="px-4 py-3 text-slate-700 sticky left-0 bg-slate-50">Weighted Average</td>
              {areas.map((area) => (
                <td key={area.id} className="text-center px-4 py-3">
                  <span className={cn('inline-block px-2.5 py-1 rounded-lg text-xs font-bold', LEVEL_COLORS[area.overallLevel] || LEVEL_COLORS.L0)}>
                    {area.overallLevel} ({area.overallScore?.toFixed(1) || '—'})
                  </span>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
