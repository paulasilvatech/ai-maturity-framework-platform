import clsx from 'clsx';
import type { MaturityLevelId } from '@/types';

const LEVEL_CONFIG: Record<MaturityLevelId, { label: string; color: string }> = {
  L0: { label: 'L0 Traditional', color: 'bg-slate-100 text-slate-600' },
  L1: { label: 'L1 AI-Assisted', color: 'bg-ms-yellow/10 text-ms-yellow' },
  L2: { label: 'L2 AI-Enhanced', color: 'bg-ms-blue/10 text-ms-blue' },
  L3: { label: 'L3 AI-Optimized', color: 'bg-purple-50 text-purple-700' },
  L4: { label: 'L4 Agentic', color: 'bg-ms-green/10 text-ms-green' },
};

interface Props {
  level: MaturityLevelId;
  size?: 'sm' | 'md' | 'lg';
}

export default function MaturityBadge({ level, size = 'md' }: Props) {
  const cfg = LEVEL_CONFIG[level] ?? LEVEL_CONFIG.L0;
  return (
    <span
      role="status"
      aria-label={`Maturity level: ${cfg.label}`}
      className={clsx(
        'inline-flex items-center rounded-md font-semibold', cfg.color,
        size === 'sm' && 'px-2 py-0.5 text-[11px]',
        size === 'md' && 'px-2.5 py-1 text-[12px]',
        size === 'lg' && 'px-3 py-1.5 text-[13px]',
      )}
    >
      {cfg.label}
    </span>
  );
}
