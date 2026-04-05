import { type ReactNode } from 'react';

interface Tab {
  id: string;
  label: string;
  icon?: string;
}

interface TabGroupProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  children: ReactNode;
}

export function TabGroup({ tabs, activeTab, onChange, children }: TabGroupProps) {
  return (
    <div>
      <div className="flex gap-0.5 border-b border-neutral-border overflow-x-auto">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                px-4 py-2.5 text-[12px] font-semibold whitespace-nowrap
                border-b-[3px] transition-default
                ${isActive
                  ? 'text-ms-primary border-b-ms-primary'
                  : 'text-neutral-secondary border-b-transparent hover:text-ms-primary hover:bg-neutral-bg'}
              `}
            >
              {tab.icon && <span className="mr-1.5">{tab.icon}</span>}
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="pt-4">
        {children}
      </div>
    </div>
  );
}
