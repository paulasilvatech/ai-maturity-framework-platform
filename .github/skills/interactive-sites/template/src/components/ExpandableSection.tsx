import { useState, type ReactNode } from 'react';

interface ExpandableSectionProps {
  title: string;
  icon?: string;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function ExpandableSection({
  title,
  icon,
  defaultOpen = false,
  children,
  className = '',
}: ExpandableSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border border-neutral-border rounded-card overflow-hidden ${className}`}>
      <button
        className="w-full flex items-center gap-3 px-5 py-3 bg-neutral-bg
                   hover:bg-neutral-border/30 transition-default text-left"
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={isOpen}
      >
        <span className={`text-[12px] text-neutral-secondary transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
          ▶
        </span>
        {icon && <span className="text-[16px]">{icon}</span>}
        <span className="text-[14px] font-semibold text-neutral-text flex-1">{title}</span>
      </button>
      {isOpen && (
        <div className="px-5 py-4 bg-neutral-card border-t border-neutral-border animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
}
