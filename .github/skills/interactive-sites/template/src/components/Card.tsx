import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  color?: string;
  icon?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}

export function Card({ title, subtitle, color, icon, onClick, children, className = '' }: CardProps) {
  const isClickable = !!onClick;

  return (
    <div
      className={`
        bg-neutral-card border border-neutral-border rounded-card p-5
        shadow-card transition-default
        ${isClickable ? 'cursor-pointer hover:shadow-card-hover hover:-translate-y-0.5' : ''}
        ${className}
      `}
      style={color ? { borderTopColor: color, borderTopWidth: '3px' } : undefined}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={isClickable ? e => { if (e.key === 'Enter') onClick?.(); } : undefined}
    >
      {(title || icon) && (
        <div className="flex items-start gap-3 mb-3">
          {icon && <span className="text-[20px] flex-shrink-0">{icon}</span>}
          <div>
            {title && <h3 className="text-h3 text-neutral-text">{title}</h3>}
            {subtitle && <p className="text-meta text-neutral-secondary mt-0.5">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
