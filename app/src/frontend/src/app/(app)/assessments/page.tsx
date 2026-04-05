'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Search,
  Filter,
  ChevronRight,
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
  User,
  ArrowUpRight,
  ClipboardList,
  Code2,
  Layers,
  Inbox,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Infinity as InfinityIcon } from "lucide-react";
import { cn, MATURITY_COLORS, MaturityLevel } from "@/lib/utils";
import { assessments as assessmentsApi, customers as customersApi, framework } from "@/lib/api";
import type { Assessment as AppAssessment } from "@/types";

interface Customer {
  id: string;
  name: string;
}

interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = { Code2, Infinity: InfinityIcon, Layers };

export default function AssessmentsPage() {
  const router = useRouter();
  const [assessments, setAssessments] = useState<AppAssessment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [pillars, setPillars] = useState<Pillar[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [newAssessmentNotes, setNewAssessmentNotes] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    Promise.all([assessmentsApi.list(), customersApi.list(), framework.getPillars()])
      .then(([a, c, p]) => {
        setAssessments(a);
        setCustomers(c as unknown as Customer[]);
        setPillars(p.map((pr) => ({
          id: String(pr.pillar),
          title: pr.name,
          description: `${pr.capabilities.length} capabilities`,
          icon: pr.pillar === 1 ? "Code2" : pr.pillar === 2 ? "Infinity" : "Layers",
          color: pr.pillar === 1 ? "text-blue-600" : pr.pillar === 2 ? "text-indigo-600" : "text-purple-600",
        })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Computed stats
  const completedCount = assessments.filter(a => a.status === 'completed').length;
  const inProgressCount = assessments.filter(a => a.status === 'in_progress').length;
  const notStartedCount = assessments.filter(a => a.status === 'not_started').length;
  const scoredAssessments = assessments.filter(a => a.overallScore != null && a.overallScore > 0);
  const avgScore = scoredAssessments.length > 0
    ? (scoredAssessments.reduce((sum, a) => sum + (a.overallScore || 0), 0) / scoredAssessments.length).toFixed(1)
    : 'N/A';

  // Filtered assessments
  const displayedAssessments = assessments.filter((a) => {
    // Status filter
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    // Search filter
    if (searchTerm) {
      const customer = customers.find(c => c.id === a.customerId);
      const term = searchTerm.toLowerCase();
      const matchesCustomer = customer?.name.toLowerCase().includes(term) ?? false;
      const matchesId = a.id.toLowerCase().includes(term);
      if (!matchesCustomer && !matchesId) return false;
    }
    return true;
  });

  if (loading) {
    return <div className="flex items-center justify-center py-20 text-slate-500">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Assessments</h1>
          <p className="text-slate-500 mt-1">Your AI maturity assessments — organization-wide or by team.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => { setShowCreateModal(true); setCreateError(null); setSelectedCustomerId(customers[0]?.id || ''); setNewAssessmentNotes(''); }} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2 cursor-pointer"><Plus size={20} /> New Assessment</button>
        </div>
      </div>

      {/* Create Assessment Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !isCreating && setShowCreateModal(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div><h2 className="text-2xl font-display font-bold text-slate-900">New Assessment</h2><p className="text-slate-500 mt-1">Create a new AI maturity assessment for an organization.</p></div>
                <button onClick={() => !isCreating && setShowCreateModal(false)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-all cursor-pointer"><Plus size={24} className="rotate-45" /></button>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <label htmlFor="customer-select" className="block text-sm font-semibold text-slate-700 mb-2">Organization</label>
                  {customers.length === 0 ? (
                    <p className="text-sm text-slate-500">No organizations found. Create one first in the Organization page.</p>
                  ) : (
                    <select
                      id="customer-select"
                      value={selectedCustomerId}
                      onChange={(e) => setSelectedCustomerId(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    >
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  )}
                </div>
                <div>
                  <label htmlFor="assessment-notes" className="block text-sm font-semibold text-slate-700 mb-2">Notes <span className="text-slate-400 font-normal">(optional)</span></label>
                  <textarea
                    id="assessment-notes"
                    value={newAssessmentNotes}
                    onChange={(e) => setNewAssessmentNotes(e.target.value)}
                    placeholder="e.g., Q1 FY26 baseline assessment"
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  />
                </div>
                {createError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{createError}</span>
                  </div>
                )}
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <button onClick={() => setShowCreateModal(false)} disabled={isCreating} className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-all cursor-pointer disabled:opacity-50">Cancel</button>
                <button
                  onClick={async () => {
                    if (!selectedCustomerId) return;
                    setIsCreating(true);
                    setCreateError(null);
                    try {
                      const created = await assessmentsApi.create({ customerId: selectedCustomerId, notes: newAssessmentNotes || undefined });
                      setShowCreateModal(false);
                      router.push(`/assessments/${created.id}`);
                    } catch (err) {
                      setCreateError(err instanceof Error ? err.message : 'Failed to create assessment. Please try again.');
                    } finally {
                      setIsCreating(false);
                    }
                  }}
                  disabled={isCreating || !selectedCustomerId || customers.length === 0}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreating ? <><Loader2 size={16} className="animate-spin" /> Creating...</> : <><Plus size={16} /> Create Assessment</>}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search assessments..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm transition-all outline-none" />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
            <Filter size={18} className="text-slate-400" />
            <select
              className="bg-transparent text-sm font-semibold text-slate-600 outline-none cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in_progress">In Progress</option>
              <option value="not_started">Not Started</option>
              <option value="analysis">Analysis</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
            <Calendar size={18} className="text-slate-400" />
            <select className="bg-transparent text-sm font-semibold text-slate-600 outline-none cursor-pointer"><option>All Time</option><option>Last 30 Days</option><option>Last Quarter</option><option>Last Year</option></select>
          </div>
        </div>
      </div>

      {/* Assessments List */}
      <div className="space-y-4">
        {displayedAssessments.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
            <Inbox size={48} className="text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No assessments yet</h3>
            <p className="text-slate-500 mb-6 max-w-sm">
              {statusFilter !== 'all' ? 'No assessments match the selected filter. Try changing the filter.' : 'Create your first assessment to evaluate your organization\'s AI maturity.'}
            </p>
            {statusFilter === 'all' && (
              <button onClick={() => { setShowCreateModal(true); setCreateError(null); setSelectedCustomerId(customers[0]?.id || ''); }} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center gap-2 cursor-pointer"><Plus size={20} /> New Assessment</button>
            )}
          </div>
        )}
        {displayedAssessments.map((assessment) => {
          const customer = customers.find(c => c.id === assessment.customerId);
          const statusLabel = assessment.status === 'completed' ? 'Completed' : assessment.status === 'in_progress' ? 'In Progress' : assessment.status === 'not_started' ? 'Not Started' : 'Analysis';
          const completedSessions = assessment.sessions ? assessment.sessions.filter(s => s.status === 'completed').length : 0;
          const totalSessions = assessment.sessions ? assessment.sessions.length : 0;
          const progressPct = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : (assessment.status === 'completed' ? 100 : 0);
          return (
            <div key={assessment.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform", assessment.status === "completed" ? "bg-emerald-50 text-emerald-600" : assessment.status === "in_progress" ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-400")}>
                    {assessment.status === "completed" ? <CheckCircle2 size={28} /> : <FileText size={28} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Assessment {assessment.currentSession}</h3>
                      {assessment.overallLevel && <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold border", MATURITY_COLORS[assessment.overallLevel])}>{assessment.overallLevel}</span>}
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                      <span className="flex items-center gap-1.5"><User size={14} /> {customer?.name || 'Unknown'}</span>
                      {(assessment as any).scope && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          {(assessment as any).scope === 'organization' ? '🏢 Org-wide' : (assessment as any).scope === 'team' ? `👥 ${(assessment as any).scopeName || 'Team'}` : `🏗 ${(assessment as any).scopeName || 'Dept'}`}
                        </span>
                      )}
                      {(assessment as any).totalDevelopers > 0 && (
                        <span className="text-slate-400">{(assessment as any).totalDevelopers} devs</span>
                      )}
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> {assessment.updatedAt}</span>
                      <span className={cn("flex items-center gap-1.5 font-bold", assessment.status === "completed" ? "text-emerald-600" : assessment.status === "in_progress" ? "text-blue-600" : "text-slate-400")}>
                        {assessment.status === "in_progress" && <Clock size={14} className="animate-pulse" />}
                        {statusLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="w-48 space-y-2 hidden lg:block">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400"><span>Progress</span><span>{progressPct}%</span></div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${progressPct}%` }} transition={{ duration: 1 }} className={cn("h-full rounded-full", assessment.status === "completed" ? "bg-emerald-500" : "bg-blue-500")} />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/assessments/${assessment.id}`} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-blue-600 transition-all cursor-pointer"><ArrowUpRight size={20} /></Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {[
          { label: "Completed", value: String(completedCount), icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "In Progress", value: String(inProgressCount + notStartedCount), icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Average Score", value: avgScore, icon: ArrowUpRight, color: "text-blue-600", bg: "bg-blue-50" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}><stat.icon size={24} /></div>
            <div><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p><p className="text-2xl font-display font-bold text-slate-900">{stat.value}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
