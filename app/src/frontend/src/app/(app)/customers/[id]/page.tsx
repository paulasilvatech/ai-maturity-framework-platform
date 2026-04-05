'use client';
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ChevronRight,
  Download,
  Share2,
  TrendingUp,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Code2,
  Layers,
  ArrowUpRight
} from "lucide-react";
import { Infinity as InfinityIcon } from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { cn, MATURITY_COLORS, MaturityLevel } from "@/lib/utils";
import { customers as customersApi, assessments as assessmentsApi, engagements, framework, reports } from '@/lib/api';
import type { Assessment as AppAssessment, PillarReference, Engagement } from '@/types';

interface Customer {
  id: string;
  name: string;
  tpid: string;
  industry: string;
  region: string;
  segment: string;
  maturityLevel: MaturityLevel;
  assessmentsCount: number;
  lastActivity: string;
  logoUrl?: string;
}

interface IndustryBenchmark {
  pillar: string;
  industryAvg: number;
  topPerformers: number;
}

export default function CustomerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const customerId = params.id as string;

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerAssessments, setCustomerAssessments] = useState<AppAssessment[]>([]);
  const [pillars, setPillars] = useState<PillarReference[]>([]);
  const [customerEngagements, setCustomerEngagements] = useState<Engagement[]>([]);
  const [industryBenchmarks, setIndustryBenchmarks] = useState<IndustryBenchmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [c, engs, allAssessments, pillarData] = await Promise.all([
          customersApi.get(customerId),
          engagements.list(customerId),
          assessmentsApi.list(),
          framework.getPillars(),
        ]);

        const filtered = allAssessments.filter(a => a.customerId === customerId);
        setCustomerAssessments(filtered);
        setPillars(pillarData);
        setCustomerEngagements(engs);

        const completedAssessments = filtered.filter(a => a.status === 'completed');
        const bestLevel = completedAssessments.length > 0 && completedAssessments[0].overallLevel
          ? completedAssessments[0].overallLevel as MaturityLevel
          : 'L0' as MaturityLevel;

        if (c) {
          setCustomer({
            id: c.id,
            name: c.name,
            tpid: c.id,
            industry: c.industry || '',
            region: c.region || '',
            segment: '',
            maturityLevel: bestLevel,
            assessmentsCount: filtered.length,
            lastActivity: c.updatedAt || '',
          });
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load customer data.');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [customerId]);

  const latestCompleted = customerAssessments.find(a => a.status === 'completed');

  // Compute real key metrics from assessments
  const totalAssessments = customerAssessments.length;
  const completedCount = customerAssessments.filter(a => a.status === 'completed').length;
  const scoredAssessments = customerAssessments.filter(a => a.overallScore != null && a.overallScore > 0);
  const avgScore = scoredAssessments.length > 0
    ? (scoredAssessments.reduce((sum, a) => sum + (a.overallScore || 0), 0) / scoredAssessments.length).toFixed(1)
    : '0';

  const handleExportReport = async (assessmentId: string) => {
    try {
      const result = await reports.generate(assessmentId, 'executive_summary');
      const byteCharacters = atob(result.dataB64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = result.filename;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Report generation failed. Is the report service running?');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2000);
    });
  };

  if (isLoading) return <div className="text-center py-20"><p className="text-slate-500">Loading...</p></div>;
  if (error) return (
    <div className="text-center py-20">
      <AlertCircle size={48} className="text-red-400 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">Error loading customer</h2>
      <p className="text-slate-500 mb-4">{error}</p>
      <button onClick={() => window.location.reload()} className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all cursor-pointer">Retry</button>
    </div>
  );
  if (!customer) return <div className="text-center py-20"><h2 className="text-2xl font-bold text-slate-900">Customer not found</h2></div>;

  const radarData = industryBenchmarks.map(benchmark => {
    let current = 0;
    if (latestCompleted && latestCompleted.scores) {
      const pillar = pillars.find(p => p.name.toLowerCase().includes(benchmark.pillar.toLowerCase().split(' ')[0]));
      if (pillar) {
        const ps = latestCompleted.scores.find(s => s.pillar === pillar.pillar);
        if (ps) current = ps.score;
      }
    }
    if (current === 0) {
      const baseScore = customer.maturityLevel === "L3" ? 3.5 : customer.maturityLevel === "L2" ? 2.5 : 1.5;
      current = Math.min(5, baseScore + 0.2);
    }
    const target = Math.min(5, current + 1.5);
    return { subject: benchmark.pillar, current: Number(current.toFixed(1)), target: Number(target.toFixed(1)), industry: benchmark.industryAvg, top: benchmark.topPerformers, fullMark: 5 };
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Share toast */}
      {shareToast && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg animate-in fade-in">
          Link copied to clipboard
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button onClick={() => router.push("/customers")} className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all cursor-pointer"><ArrowLeft size={20} /></button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 p-2 overflow-hidden shadow-sm">
              <img src={customer.logoUrl} alt={customer.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-display font-bold text-slate-900">{customer.name}</h1>
                <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", MATURITY_COLORS[customer.maturityLevel])}>{customer.maturityLevel}</span>
              </div>
              <p className="text-slate-500 font-medium">{customer.tpid} &bull; {customer.industry} &bull; {customer.region}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleShare} className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 transition-all cursor-pointer"><Share2 size={20} /></button>
          <button
            onClick={() => {
              if (latestCompleted) {
                handleExportReport(latestCompleted.id);
              } else if (customerAssessments.length > 0) {
                handleExportReport(customerAssessments[0].id);
              } else {
                alert('No assessments available to generate a report.');
              }
            }}
            className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download size={20} /> Export Report
          </button>
          <Link href="/assessments" className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">New Assessment</Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Maturity Radar */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Maturity Benchmarking</h3>
              <p className="text-sm text-slate-500">Comparison against industry averages and top performers.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-full"></div><span className="text-slate-500">Current</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-300 rounded-full"></div><span className="text-slate-500">Industry Avg</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-400 rounded-full"></div><span className="text-slate-500">Top Performers</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 border-2 border-indigo-500 rounded-full"></div><span className="text-slate-500">Target</span></div>
            </div>
          </div>
          <div className="h-[450px] w-full">
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                  <Radar name="Industry Avg" dataKey="industry" stroke="#cbd5e1" fill="#f1f5f9" fillOpacity={0.5} />
                  <Radar name="Top Performers" dataKey="top" stroke="#34d399" fill="#34d399" fillOpacity={0.1} />
                  <Radar name="Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                  <Radar name="Target" dataKey="target" stroke="#6366f1" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 text-sm italic">No benchmark data available yet.</div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Benchmark Insights */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2"><AlertCircle size={20} className="text-amber-500" /> Benchmark Insights</h3>
            <div className="space-y-6">
              {radarData.slice(0, 3).map((item, i) => {
                const gap = (item.top - item.current).toFixed(1);
                const isAboveAvg = item.current > item.industry;
                return (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <div><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.subject}</p><p className="text-sm font-bold text-slate-900 mt-1">{isAboveAvg ? "Above Industry Average" : "Below Industry Average"}</p></div>
                      <div className="text-right"><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gap to Top</p><p className="text-sm font-bold text-amber-600 mt-1">-{gap}</p></div>
                    </div>
                    <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-10" style={{ left: `${(item.industry / 5) * 100}%` }}></div>
                      <div className="absolute top-0 bottom-0 w-0.5 bg-emerald-400 z-10" style={{ left: `${(item.top / 5) * 100}%` }}></div>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${(item.current / 5) * 100}%` }} className="h-full bg-blue-600 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400"><span>0.0</span><span>5.0</span></div>
                  </div>
                );
              })}
              {radarData.length === 0 && <p className="text-sm text-slate-400 text-center italic">No benchmark data available.</p>}
            </div>
          </div>

          {/* Key Metrics — computed from real data */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold mb-5 flex items-center gap-2 text-slate-900"><TrendingUp size={18} className="text-blue-600" /> Key Metrics</h3>
            <div className="space-y-5">
              {[
                { label: "Total Assessments", value: String(totalAssessments), target: "-", progress: 100 },
                { label: "Completed", value: String(completedCount), target: String(totalAssessments), progress: totalAssessments > 0 ? Math.round((completedCount / totalAssessments) * 100) : 0 },
                { label: "Average Score", value: avgScore, target: "4.0", progress: Math.min(100, Math.round((parseFloat(avgScore) / 4.0) * 100)) },
              ].map((metric, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">{metric.label}</span><span className="font-bold text-slate-900">{metric.value} {metric.target !== '-' && <span className="text-slate-400 text-xs">/ {metric.target}</span>}</span></div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${metric.progress}%` }} transition={{ duration: 1, delay: i * 0.2 }} className="h-full bg-blue-600 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Assessments */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2"><CheckCircle2 size={20} className="text-emerald-500" /> Recent Assessments</h3>
            <div className="space-y-4">
              {customerAssessments.map((assessment) => (
                <div key={assessment.id} className="p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all group cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{assessment.updatedAt}</span>
                    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border", assessment.status === "completed" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-blue-50 text-blue-600 border-blue-100")}>{assessment.status}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Assessment {assessment.currentSession}</p>
                  {assessment.status === "completed" && assessment.overallScore != null && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="text-xs font-bold text-slate-600">Score: {assessment.overallScore.toFixed(1)}</div>
                      {assessment.overallLevel && <div className={cn("px-1.5 py-0.5 rounded text-[10px] font-bold", MATURITY_COLORS[assessment.overallLevel])}>{assessment.overallLevel}</div>}
                    </div>
                  )}
                </div>
              ))}
              {customerAssessments.length === 0 && <p className="text-sm text-slate-500 text-center py-4 italic">No assessments found.</p>}
            </div>
          </div>

          {/* Upcoming Milestones */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2"><Calendar size={20} className="text-blue-600" /> Upcoming Milestones</h3>
            <div className="space-y-4">
              {customerEngagements.filter(e => e.status === 'active').slice(0, 3).map((eng) => (
                <div key={eng.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-110 transition-transform"><Clock size={20} /></div>
                  <div><p className="text-sm font-bold text-slate-900">{eng.name}</p><p className="text-xs text-slate-500 font-medium">{eng.targetCompletion ? `Target: ${eng.targetCompletion}` : 'No target date'} &bull; {eng.status}</p></div>
                </div>
              ))}
              {customerEngagements.filter(e => e.status === 'active').length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4 italic">No active engagements.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Pillars Detail */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar) => {
          const Icon = pillar.pillar === 1 ? Code2 : pillar.pillar === 2 ? InfinityIcon : Layers;
          return (
            <div key={pillar.pillar} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="p-8 border-b border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6"><Icon size={24} /></div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{pillar.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{pillar.capabilities.length} capabilities</p>
              </div>
              <div className="p-6 space-y-4 flex-1">
                {pillar.capabilities.slice(0, 4).map((cap) => (
                  <div key={cap.id} className="p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all group cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cap.id}</span>
                      <span className="text-xs text-slate-400">{cap.questionCount} questions</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{cap.name}</p>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <button className="w-full py-3 text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2 cursor-pointer">View Strategy <ArrowUpRight size={16} /></button>
              </div>
            </div>
          );
        })}
        {pillars.length === 0 && (
          <div className="col-span-3 text-center py-8 text-slate-400 italic">No framework pillars available.</div>
        )}
      </div>

      {/* Engagement Roadmap */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-12">
          <div><h3 className="text-xl font-bold text-slate-900">Engagement Roadmap</h3><p className="text-sm text-slate-500 mt-1">Active engagements and their progress.</p></div>
        </div>
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2"></div>
          <div className={cn("grid gap-4 relative", customerEngagements.length > 0 ? `grid-cols-${Math.min(customerEngagements.length, 4)}` : 'grid-cols-4')}>
            {customerEngagements.length > 0 ? customerEngagements.slice(0, 4).map((eng, i) => {
              const statusColor = eng.status === 'completed' ? 'bg-emerald-500' : eng.status === 'active' ? 'bg-blue-500' : 'bg-slate-200';
              const statusLabel = eng.status === 'completed' ? 'Completed' : eng.status === 'active' ? 'In Progress' : 'Cancelled';
              return (
                <div key={eng.id} className="flex flex-col items-center text-center">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-bold z-10 mb-4 shadow-md", statusColor)}>
                    {eng.status === 'completed' ? <CheckCircle2 size={20} /> : i + 1}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{eng.startedAt ? new Date(eng.startedAt).toLocaleDateString() : 'No date'}</p>
                  <p className="text-sm font-bold text-slate-900">{eng.name}</p>
                  <p className={cn("text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full", eng.status === 'completed' ? "bg-emerald-50 text-emerald-600" : eng.status === 'active' ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500")}>{statusLabel}</p>
                </div>
              );
            }) : (
              [
                { phase: "Phase 1", title: "Foundation", status: "Planned", color: "bg-slate-200" },
                { phase: "Phase 2", title: "Scaling", status: "Planned", color: "bg-slate-200" },
                { phase: "Phase 3", title: "Optimization", status: "Planned", color: "bg-slate-200" },
                { phase: "Phase 4", title: "Innovation", status: "Planned", color: "bg-slate-200" },
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-bold z-10 mb-4 shadow-md", step.color)}>
                    {i + 1}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{step.phase}</p>
                  <p className="text-sm font-bold text-slate-900">{step.title}</p>
                  <p className="text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">{step.status}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
