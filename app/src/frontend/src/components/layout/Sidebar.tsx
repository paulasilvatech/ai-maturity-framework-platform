'use client';
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  Settings,
  LogOut,
  Shield
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from '@/components/providers/AuthProvider';

interface SidebarProps {
  isOpen: boolean;
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/assessments", label: "Assessments", icon: ClipboardList },
  { href: "/framework", label: "Framework", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside
      role="navigation"
      aria-label="Main navigation"
      className={cn(
        "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col",
        isOpen ? "w-60" : "w-[72px]"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 border-b border-slate-100", isOpen ? "px-5 py-5" : "px-4 py-5 justify-center")}>
        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
          <Shield size={18} className="text-white" />
        </div>
        {isOpen && (
          <div className="flex flex-col min-w-0">
            <span className="font-display font-bold text-sm tracking-tight text-slate-900 leading-none">AI Maturity</span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">Assessment Platform</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              title={!isOpen ? item.label : undefined}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                "flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg transition-all text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              )}
            >
              <item.icon size={20} className="shrink-0" />
              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-slate-100 p-3 space-y-1">
        {isOpen && user && (
          <div className="px-3 py-2">
            <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
            <p className="text-xs text-slate-400 truncate capitalize">{user.role?.replace('_', ' ')}</p>
          </div>
        )}
        <button
          onClick={() => { logout(); window.location.href = '/login'; }}
          aria-label="Logout"
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none",
            !isOpen && "justify-center"
          )}
        >
          <LogOut size={18} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
