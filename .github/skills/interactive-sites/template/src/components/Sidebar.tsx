import { tx, useLang } from '@/i18n';
import type { NavItem } from '@/types';

interface SidebarProps {
  items: NavItem[];
  activePage: string;
  onNavigate: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ items, activePage, onNavigate, isOpen, onClose }: SidebarProps) {
  const { lang } = useLang();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50 lg:z-30
          h-screen w-[260px] bg-sidebar-bg
          flex flex-col
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-[60px]'}
          custom-scrollbar overflow-y-auto
        `}
      >
        {/* Nav items */}
        <nav className="flex-1 py-4">
          {items.map(item => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  if (window.innerWidth < 1024) onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-2.5 text-left
                  text-[13px] font-medium transition-default
                  ${isActive
                    ? 'bg-sidebar-active text-white'
                    : 'text-white/70 hover:bg-sidebar-hover hover:text-white'}
                `}
                title={tx(item.label, lang)}
              >
                <span className="text-[16px] flex-shrink-0">{item.icon}</span>
                <span className={`truncate ${!isOpen ? 'lg:hidden' : ''}`}>
                  {tx(item.label, lang)}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom: small MS+GH logo */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-2 opacity-40">
            <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
              <rect x="0" y="0" width="10" height="10" fill="#FFF" />
              <rect x="12" y="0" width="10" height="10" fill="#FFF" />
              <rect x="0" y="12" width="10" height="10" fill="#FFF" />
              <rect x="12" y="12" width="10" height="10" fill="#FFF" />
            </svg>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="#FFF">
              <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </div>
        </div>
      </aside>
    </>
  );
}
