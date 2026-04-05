import type { BadgeVariant } from '@/types';

interface BadgeProps {
  variant: BadgeVariant;
  label: string;
}

const BADGE_STYLES: Record<BadgeVariant, string> = {
  productive: 'bg-ms-dark-green/10 text-ms-dark-green border-ms-dark-green/30',
  'in-dev': 'bg-ms-orange/10 text-ms-orange border-ms-orange/30',
  draft: 'bg-neutral-secondary/10 text-neutral-secondary border-neutral-secondary/30',
  planned: 'bg-ms-blue/10 text-ms-blue border-ms-blue/30',
  deprecated: 'bg-ms-red/10 text-ms-red border-ms-red/30',
  default: 'bg-neutral-bg text-neutral-text border-neutral-border',
};

export function Badge({ variant, label }: BadgeProps) {
  return (
    <span className={`
      inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold
      uppercase tracking-wide border
      ${BADGE_STYLES[variant]}
    `}>
      {label}
    </span>
  );
}
