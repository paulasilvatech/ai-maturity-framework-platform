import type { KpiData, Lang } from '@/types';
import { tx } from '@/i18n';

interface KpiCardProps extends KpiData {
  lang: Lang;
}

const TREND_ICONS: Record<string, { icon: string; color: string }> = {
  up: { icon: '▲', color: 'text-ms-dark-green' },
  down: { icon: '▼', color: 'text-ms-red' },
  stable: { icon: '─', color: 'text-neutral-secondary' },
};

export function KpiCard({ value, label, trend, color, lang }: KpiCardProps) {
  const trendInfo = trend ? TREND_ICONS[trend] : null;

  return (
    <div className="bg-neutral-card border border-neutral-border rounded-card p-4 shadow-card">
      <div className="flex items-baseline gap-2">
        <span
          className="text-[28px] font-extrabold leading-none"
          style={{ color: color || '#0078D4' }}
        >
          {value}
        </span>
        {trendInfo && (
          <span className={`text-[12px] font-bold ${trendInfo.color}`}>
            {trendInfo.icon}
          </span>
        )}
      </div>
      <p className="text-meta text-neutral-secondary mt-2">{tx(label, lang)}</p>
    </div>
  );
}
