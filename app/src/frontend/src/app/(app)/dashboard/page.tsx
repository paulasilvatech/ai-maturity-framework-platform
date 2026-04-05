'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Download,
  AlertTriangle,
  Inbox,
  BarChart3,
  FileText,
  Layers
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { cn, MATURITY_COLORS, MaturityLevel } from "@/lib/utils";
import { assessments as assessmentsApi, reports } from "@/lib/api";
import type { Assessment } from "@/types";

const COLORS = ["#94a3b8", "#3b82f6", "#6366f1", "#a855f7", "#10b981"];

export default function DashboardPage() {
  const [allAssessments, setAllAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    assessmentsApi.list()
      .then((a) => setAllAssessments(a))
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Failed to load data. Please try again.');
      })
      .finally(() => setLoading(false));
  }, []);

  const inProgressAssessments = allAssessments.filter(a => a.status === 'in_progress');
  const completedAssessments = allAssessments.filter(a => a.status === 'completed');
  const activeAssessment = inProgressAssessments[0] || completedAssessments[0] || allAssessments[0];

  const scoredAssessments = allAssessments.filter(a => a.overallScore != null && a.overallScore > 0);
  const avgScore = scoredAssessments.length > 0
    ? (scoredAssessments.reduce((sum, a) => sum + (a.overallScore || 0), 0) / scoredAssessments.length).toFixed(1)
    : null;

  // Progress calculation
  const totalSessions = activeAssessment?.sessions?.length || 6;
  const completedSessions = activeAssessment?.sessions?.filter(s => s.status === 'completed').length || 0;
  const progressPct = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

  // Pillar scores from latest completed assessment
  const latestCompleted = completedAssessments[0];
  const pillarScores = latestCompleted?.scores || [];

  const handleDownloadReport = async (assessmentId: string, reportType: string) => {
    try {
      const result = await reports.generate(assessmentId, reportType);
      const byteChars = atob(result.dataB64);
      const byteNums = new Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNums[i] = byteChars.charCodeAt(i);
      const blob = new Blob([new Uint8Array(byteNums)], {
        type: result.format === 'pdf' ? 'application/pdf' : 'application/octet-stream'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Report generation failed. Ensure the report service is running.');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-20 text-slate-500">Loading...</div>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertTriangle size={48} className="text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h2>
        <p className="text-slate-500 mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all cursor-pointer">Retry</button>
      </div>
    );
  }

  if (allAssessments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Inbox size={48} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Welcome to AI Maturity Assessment</h2>
        <p className="text-slate-500 mb-6 max-w-md">Your assessment journey starts here. Begin your first assessment to evaluate AI maturity across your organization.</p>
        <Link href="/assessments" className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-sm">Start Assessment</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Your AI maturity assessment progress and results.</p>
        </div>
        {latestCompleted && (
          <button
            onClick={() => handleDownloadReport(latestCompleted.id, 'executive_summary')}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-2"
          >
            <Download size={16} /> Download Report
          </button>
        )}
      </div>

      {/* Progress + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main progress card */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900">Assessment Progress</h3>
            {activeAssessment?.overallLevel && (
              <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", MATURITY_COLORS[activeAssessment.overallLevel as MaturityLevel])}>
                {activeAssessment.overallLevel}
              </span>
            )}
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-500">Sessions completed</span>
              <span className="font-bold text-slate-900">{completedSessions} / {totalSessions}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-500", progressPct === 100 ? "bg-emerald-500" : "bg-blue-600")}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {progressPct === 100
                ? 'All sessions completed. View your scores and download reports.'
                : `${100 - progressPct}% remaining — continue your assessment to get your maturity scores.`
              }
            </p>
          </div>

          {/* Sessions grid */}
          {activeAssessment?.sessions && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {activeAssessment.sessions.map((session, i) => (
                <div
                  key={session.sessionId}
                  className={cn(
                    "p-3 rounded-lg border text-center",
                    session.status === 'completed'
                      ? "bg-emerald-50 border-emerald-200"
                      : session.status === 'in_progress'
                      ? "bg-blue-50 border-blue-200"
                      : "bg-slate-50 border-slate-200"
                  )}
                >
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">S{i + 1}</p>
                  <p className="text-xs font-bold mt-0.5 text-slate-700 truncate">{session.name || `Session ${i + 1}`}</p>
                  <div className="mt-1">
                    {session.status === 'completed' ? (
                      <CheckCircle2 size={14} className="text-emerald-500 mx-auto" />
                    ) : session.status === 'in_progress' ? (
                      <Clock size={14} className="text-blue-500 mx-auto animate-pulse" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 mx-auto" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          {activeAssessment && activeAssessment.status !== 'completed' && (
            <Link
              href={`/assessments/${activeAssessment.id}`}
              className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all"
            >
              Continue Assessment <ArrowUpRight size={16} />
            </Link>
          )}
        </div>

        {/* Stats column */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600"><ClipboardList size={20} /></div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase">Assessments</p>
                <p className="text-2xl font-display font-bold text-slate-900">{allAssessments.length}</p>
              </div>
            </div>
            <div className="flex gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Clock size={12} className="text-amber-500" /> {inProgressAssessments.length} active</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-emerald-500" /> {completedAssessments.length} done</span>
            </div>
          </div>

          {avgScore && (
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600"><TrendingUp size={20} /></div>
                <div>
                  <p className="text-xs text-slate-400 font-semibold uppercase">Overall Score</p>
                  <p className="text-2xl font-display font-bold text-slate-900">{avgScore}</p>
                </div>
              </div>
              <p className="text-xs text-slate-400">Average across completed assessments</p>
            </div>
          )}

          {latestCompleted && (
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h4 className="text-xs text-slate-400 font-semibold uppercase mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <button
                  onClick={() => handleDownloadReport(latestCompleted.id, 'score_justification')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all text-left cursor-pointer"
                >
                  <FileText size={16} className="text-blue-600" /> Score Justification
                </button>
                <button
                  onClick={() => handleDownloadReport(latestCompleted.id, 'gap_analysis')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all text-left cursor-pointer"
                >
                  <BarChart3 size={16} className="text-indigo-600" /> Gap Analysis
                </button>
                <button
                  onClick={() => handleDownloadReport(latestCompleted.id, 'executive_summary')}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all text-left cursor-pointer"
                >
                  <Layers size={16} className="text-violet-600" /> Executive Summary
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pillar Scores (only when completed) */}
      {pillarScores.length > 0 && (
        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 mb-6">Pillar Scores</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pillarScores.map((ps) => (
              <div key={ps.pillar} className="p-5 rounded-xl border border-slate-100 bg-slate-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase">P{ps.pillar}</span>
                  {ps.level && (
                    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border", MATURITY_COLORS[ps.level as MaturityLevel])}>
                      {ps.level}
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-slate-800 mb-2">{ps.name || `Pillar ${ps.pillar}`}</p>
                <p className="text-2xl font-display font-bold text-slate-900">{ps.score?.toFixed(1) || '—'}</p>
                <div className="mt-2 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${((ps.score || 0) / 4) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Assessments List */}
      {allAssessments.length > 1 && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">All Assessments</h3>
            <Link href="/assessments" className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</Link>
          </div>
          <div className="divide-y divide-slate-100">
            {allAssessments.slice(0, 5).map((assessment) => {
              const sessions = assessment.sessions || [];
              const done = sessions.filter(s => s.status === 'completed').length;
              const total = sessions.length || 6;
              const pct = Math.round((done / total) * 100);

              return (
                <Link
                  key={assessment.id}
                  href={`/assessments/${assessment.id}`}
                  className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      assessment.status === 'completed' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                    )}>
                      {assessment.status === 'completed' ? <CheckCircle2 size={20} /> : <ClipboardList size={20} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Assessment {assessment.currentSession}</p>
                      <p className="text-xs text-slate-400">{assessment.updatedAt} · {done}/{total} sessions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {assessment.overallScore != null && assessment.overallScore > 0 && (
                      <span className="text-sm font-bold text-slate-700">{assessment.overallScore.toFixed(1)}</span>
                    )}
                    {assessment.overallLevel && (
                      <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold border", MATURITY_COLORS[assessment.overallLevel as MaturityLevel])}>
                        {assessment.overallLevel}
                      </span>
                    )}
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                      <div className={cn("h-full rounded-full", assessment.status === 'completed' ? "bg-emerald-500" : "bg-blue-500")} style={{ width: `${pct}%` }} />
                    </div>
                    <ArrowUpRight size={16} className="text-slate-300" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
