'use client';
import { useState } from 'react';
import { Target } from 'lucide-react';

interface CapabilityTarget {
  capabilityId: string;
  capabilityName: string;
  targetLevel: number;
  source: string;
}

export function CapabilityTargets({
  targets,
  onUpdate,
}: {
  targets: CapabilityTarget[];
  onUpdate?: (capabilityId: string, level: number) => void;
}) {
  return (
    <div className="space-y-2" role="region" aria-labelledby="capability-targets-heading">
      <h3 id="capability-targets-heading" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
        <Target className="w-4 h-4" aria-hidden="true" /> Capability Targets
      </h3>
      {targets.map(t => (
        <div key={t.capabilityId} className="flex items-center gap-3 text-sm">
          <span className="flex-1 text-slate-700" id={`target-label-${t.capabilityId}`}>{t.capabilityName}</span>
          <select
            value={t.targetLevel}
            onChange={e => onUpdate?.(t.capabilityId, parseFloat(e.target.value))}
            aria-labelledby={`target-label-${t.capabilityId}`}
            className="px-2 py-1 border rounded text-xs bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            {[0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map(v => (
              <option key={v} value={v}>L{Math.floor(v)} ({v})</option>
            ))}
          </select>
          <span className="text-xs text-slate-400 w-16">{t.source}</span>
        </div>
      ))}
    </div>
  );
}
