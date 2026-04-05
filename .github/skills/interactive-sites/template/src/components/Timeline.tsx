import { tx } from '@/i18n';
import type { TimelinePhase, Lang } from '@/types';

interface TimelineProps {
  phases: TimelinePhase[];
  lang: Lang;
}

export function Timeline({ phases, lang }: TimelineProps) {
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${phases.length}, 1fr)` }}>
      {phases.map(phase => (
        <div key={phase.id} className="relative">
          {/* Color bar */}
          <div className="h-1 rounded-full mb-3" style={{ backgroundColor: phase.color }} />

          <div className="bg-neutral-card border border-neutral-border rounded-card p-4">
            <h4 className="text-[13px] font-bold text-neutral-text">{tx(phase.title, lang)}</h4>
            <p className="text-meta text-neutral-secondary mt-1">{phase.period}</p>

            {phase.items && phase.items.length > 0 && (
              <ul className="mt-3 space-y-1">
                {phase.items.map((item, i) => (
                  <li key={i} className="text-meta text-neutral-secondary flex items-start gap-1.5">
                    <span className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: phase.color }} />
                    {tx(item, lang)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
