'use client';

import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { PillarScore } from '@/types';

export default function ScoreRadar({ pillarScores }: { pillarScores: PillarScore[] }) {
  const data = pillarScores.flatMap((p) =>
    p.capabilities.map((cap) => ({ subject: cap.id, score: cap.score, fullMark: 4 }))
  );

  if (data.length === 0) {
    return <div className="flex h-64 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-400 shadow-card">No scores available yet</div>;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card" role="region" aria-labelledby="score-radar-heading">
      <h3 id="score-radar-heading" className="mb-4 text-[15px] font-semibold text-slate-900">Capability Score Radar</h3>
      <div role="img" aria-label={`Capability score radar chart showing ${data.length} capabilities with scores ranging from 0 to 4`}>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="#EDEBE9" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#605E5C' }} />
          <PolarRadiusAxis angle={90} domain={[0, 4]} tick={{ fontSize: 9, fill: '#A19F9D' }} />
          <Radar name="Score" dataKey="score" stroke="#0078D4" fill="#0078D4" fillOpacity={0.15} strokeWidth={2} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #EDEBE9' }} />
        </RadarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}
