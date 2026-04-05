'use client';

interface GapItem {
  capabilityId: string;
  capabilityName: string;
  pillar: number;
  currentScore: number;
  targetLevel: number;
  gap: number;
  priorityScore: number;
  priority: string;
}

const PRIORITY_COLORS: Record<string, string> = {
  P0: 'bg-red-100 text-red-700',
  P1: 'bg-amber-100 text-amber-700',
  P2: 'bg-blue-100 text-blue-700',
  P3: 'bg-slate-100 text-slate-600',
};

export function GapPrioritization({ gaps }: { gaps: GapItem[] }) {
  if (gaps.length === 0) return <p className="text-sm text-slate-500">No gaps identified.</p>;

  return (
    <div className="overflow-x-auto" role="region" aria-labelledby="gap-prioritization-heading">
      <h3 id="gap-prioritization-heading" className="sr-only">Gap Prioritization</h3>
      <table className="w-full text-sm" role="table" aria-label="Gap prioritization matrix">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs font-medium text-slate-500 uppercase">
            <th className="py-2 pr-4">Priority</th>
            <th className="py-2 pr-4">Capability</th>
            <th className="py-2 pr-4">Pillar</th>
            <th className="py-2 pr-4">Current</th>
            <th className="py-2 pr-4">Target</th>
            <th className="py-2 pr-4">Gap</th>
            <th className="py-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {gaps.map(gap => (
            <tr key={gap.capabilityId} className="border-b border-slate-100 hover:bg-slate-50" aria-label={`${gap.capabilityName} - Priority ${gap.priority}, gap ${gap.gap.toFixed(1)}`}>
              <td className="py-2 pr-4">
                <span className={`px-2 py-0.5 rounded text-xs font-semibold ${PRIORITY_COLORS[gap.priority] || ''}`} aria-label={`Priority ${gap.priority}`}>
                  {gap.priority}
                </span>
              </td>
              <td className="py-2 pr-4 font-medium">{gap.capabilityName}</td>
              <td className="py-2 pr-4 text-slate-500">P{gap.pillar}</td>
              <td className="py-2 pr-4">{gap.currentScore.toFixed(1)}</td>
              <td className="py-2 pr-4">{gap.targetLevel.toFixed(1)}</td>
              <td className="py-2 pr-4 text-red-600">{gap.gap.toFixed(1)}</td>
              <td className="py-2 font-semibold">{gap.priorityScore.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
