'use client';
import React from "react";
import { Menu } from "lucide-react";
import { useAuth } from '@/components/providers/AuthProvider';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { NotificationsPanel } from '@/components/layout/NotificationsPanel';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header className="h-14 bg-white border-b border-slate-200 z-10" role="banner">
      <div className="h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 cursor-pointer transition-colors focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <div className="h-5 w-px bg-slate-200" />
          <NotificationsPanel />
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-800 leading-none">{user?.name || 'User'}</p>
              <p className="text-[11px] text-slate-400 capitalize mt-0.5">{user?.role?.replace('_', ' ') || 'Guest'}</p>
            </div>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold" aria-hidden="true">
              {initials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
