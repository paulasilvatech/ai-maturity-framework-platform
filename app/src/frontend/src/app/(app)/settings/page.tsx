'use client';
import React, { useState } from "react";
import {
  User,
  Shield,
  Database,
  Bell,
  CreditCard,
  ChevronRight,
  Plus,
  Rocket,
  AlertCircle,
  Settings as SettingsIcon,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from '@/components/providers/AuthProvider';

interface SectionItem {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export default function SettingsPage() {
  const { user } = useAuth();
  const [displayName, setDisplayName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [role] = useState(user?.role || '');
  const [region, setRegion] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('user_settings');
      if (stored) {
        try { return JSON.parse(stored).region || 'LATAM'; } catch { return 'LATAM'; }
      }
    }
    return 'LATAM';
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('user_settings', JSON.stringify({ displayName, region }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = displayName
    ? displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  const sections: SectionItem[] = [
    { id: "profile", label: "Profile", icon: User, color: "text-blue-600", bg: "bg-blue-50" },
    { id: "security", label: "Security", icon: Shield, color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: "data", label: "Data Sources", icon: Database, color: "text-emerald-600", bg: "bg-emerald-50" },
    { id: "notifications", label: "Notifications", icon: Bell, color: "text-amber-600", bg: "bg-amber-50" },
    { id: "billing", label: "Billing", icon: CreditCard, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-display font-bold text-slate-900">Settings</h1><p className="text-slate-500 mt-1">Manage your account, data sources, and system preferences.</p></div>

      {saved && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm font-medium text-emerald-700">
          Settings saved!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {sections.map((section) => (
            <button key={section.id} className={cn("w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all group cursor-pointer", section.id === "profile" ? "bg-white border border-slate-200 shadow-sm text-slate-900" : "text-slate-500 hover:bg-slate-100")}>
              <div className="flex items-center gap-4"><div className={cn("p-2 rounded-lg", section.bg, section.color)}><section.icon size={18} /></div><span className="font-bold text-sm">{section.label}</span></div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500 transition-all" />
            </button>
          ))}
        </div>
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-8">Personal Information</h3>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="relative group">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl">{initials}</div>
                <button className="absolute bottom-0 right-0 p-2 bg-white border border-slate-200 rounded-full text-slate-500 hover:text-blue-600 shadow-sm hover:shadow-md transition-all cursor-pointer"><Plus size={16} /></button>
              </div>
              <div className="flex-1 space-y-4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label><input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none" /></div>
                  <div className="space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label><input type="email" value={email} readOnly className="w-full px-4 py-3 bg-slate-100 border-transparent rounded-xl text-sm font-medium text-slate-500 outline-none cursor-not-allowed" /></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Role</label><input type="text" value={role} readOnly className="w-full px-4 py-3 bg-slate-100 border-transparent rounded-xl text-sm font-medium text-slate-500 outline-none cursor-not-allowed" /></div>
                  <div className="space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Region</label><input type="text" value={region} onChange={e => setRegion(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none" /></div>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-100 flex justify-end">
              <button onClick={handleSave} className="px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">Save Changes</button>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900">Connected Data Sources</h3>
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Read-only</span>
            </div>
            <div className="space-y-4">
              {[
                { name: "GitHub Enterprise", status: "Connected", icon: Rocket, color: "text-slate-900", bg: "bg-slate-100" },
                { name: "Azure DevOps", status: "Connected", icon: Rocket, color: "text-blue-600", bg: "bg-blue-50" },
                { name: "Jira Software", status: "Error", icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
              ].map((source, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-transparent">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shadow-sm", source.bg, source.color)}><source.icon size={20} /></div>
                    <div><p className="text-sm font-bold text-slate-900">{source.name}</p><p className={cn("text-xs font-bold", source.status === "Connected" ? "text-emerald-600" : "text-red-600")}>{source.status}</p></div>
                  </div>
                  <SettingsIcon size={18} className="text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
