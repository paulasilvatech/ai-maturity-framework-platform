'use client';
import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Search,
  ChevronRight,
  Zap,
  Rocket,
  Layers,
  Info,
  Plus,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { cn, MATURITY_COLORS } from "@/lib/utils";
import { framework } from "@/lib/api";

interface Capability {
  id: string;
  title: string;
  description: string;
  weight: number;
  isPERelevant: boolean;
  pillarId: string;
  level?: string;
}

interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  capabilities: Capability[];
}
import { motion, AnimatePresence } from "motion/react";

const MATURITY_DETAILS = [
  { level: "L0", title: "Traditional", desc: "Manual processes, no AI tools, siloed teams.", detail: "Organizations at this level rely on manual processes and legacy tools. Data is siloed across departments, and there is no formal strategy for AI adoption.", color: "bg-white border-slate-200 hover:border-slate-300", accent: "text-slate-500", borderLeft: "border-l-slate-400", dimensions: { tooling: "Legacy / Manual", process: "Siloed / Ad-hoc", culture: "Resistant to Change", impact: "High Manual Toil" } },
  { level: "L1", title: "AI-Assisted", desc: "Basic experimentation with AI tools.", detail: "Basic AI experimentation is underway. Small teams might be piloting AI coding assistants. Adoption is typically below 20%.", color: "bg-white border-blue-100 hover:border-blue-200", accent: "text-blue-600", borderLeft: "border-l-blue-500", dimensions: { tooling: "Experimental AI", process: "Individual Pilots", culture: "Curious / Exploratory", impact: "Marginal Velocity Gains" } },
  { level: "L2", title: "AI-Enhanced", desc: "AI integrated into core workflows.", detail: "AI is integrated into core development and operational workflows. Standardized AI tools are deployed at scale, with 50%+ adoption.", color: "bg-white border-indigo-100 hover:border-indigo-200", accent: "text-indigo-600", borderLeft: "border-l-indigo-500", dimensions: { tooling: "Standardized AI Stack", process: "Integrated Workflows", culture: "AI-First Mindset", impact: "Measurable Productivity" } },
  { level: "L3", title: "AI-Optimized", desc: "Data-driven AI optimization.", detail: "AI usage is data-driven and continuously optimized. Advanced AI agents are used for complex tasks. Adoption is high (75%+).", color: "bg-white border-violet-100 hover:border-violet-200", accent: "text-violet-600", borderLeft: "border-l-violet-500", dimensions: { tooling: "Custom / RAG Systems", process: "Data-Driven Optimization", culture: "Continuous Learning", impact: "High Velocity & Quality" } },
  { level: "L4", title: "Agentic", desc: "AI-first enterprise culture.", detail: "An AI-first enterprise culture where AI agents are autonomous, collaborative, and self-healing. Multi-agent systems handle end-to-end software lifecycles.", color: "bg-white border-emerald-100 hover:border-emerald-200", accent: "text-emerald-600", borderLeft: "border-l-emerald-500", dimensions: { tooling: "Autonomous Agents", process: "Self-Healing / Orchestrated", culture: "Agent-Human Synergy", impact: "Exponential Innovation" } },
];

export default function FrameworkPage() {
  const [pillars, setPillars] = useState<Pillar[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedLevel, setExpandedLevel] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  useEffect(() => {
    framework.getPillars()
      .then((data) => {
        const PILLAR_ICONS = ["Code2", "Infinity", "Layers"];
        const PILLAR_COLORS = ["text-blue-600", "text-indigo-600", "text-purple-600"];
        setPillars(data.map((pr, i) => ({
          id: String(pr.pillar),
          title: pr.name,
          description: `Pillar ${pr.pillar} — ${pr.capabilities.length} capabilities`,
          icon: PILLAR_ICONS[i] || "Layers",
          color: PILLAR_COLORS[i] || "text-slate-600",
          capabilities: pr.capabilities.map((cap) => ({
            id: cap.id,
            title: cap.name,
            description: `Weight: ${cap.weight} | ${cap.questionCount} questions`,
            weight: cap.weight,
            isPERelevant: false,
            pillarId: String(pr.pillar),
          })),
        })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredPillars = pillars.map(pillar => ({
    ...pillar,
    capabilities: pillar.capabilities.filter(cap => {
      const matchesSearch = cap.title.toLowerCase().includes(searchTerm.toLowerCase()) || cap.description.toLowerCase().includes(searchTerm.toLowerCase()) || cap.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLevel = !selectedLevel || cap.level === selectedLevel;
      return matchesSearch && matchesLevel;
    })
  })).filter(pillar => pillar.capabilities.length > 0);

  if (loading) {
    return <div className="flex items-center justify-center py-20 text-slate-500">Loading...</div>;
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Framework Reference</h1>
          <p className="text-slate-500 mt-1">Explore the pillars, strategies, and capabilities of the AI Maturity Framework.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {["All", "L0", "L1", "L2", "L3", "L4"].map((level) => (
              <button key={level} onClick={() => setSelectedLevel(level === "All" ? null : level)} className={cn("px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer", (selectedLevel === level || (level === "All" && !selectedLevel)) ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700")}>{level}</button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search capabilities..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-blue-500 rounded-xl text-sm w-64 transition-all outline-none shadow-sm" />
          </div>
          <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 cursor-pointer"><BookOpen size={20} /> Methodology Guide</button>
        </div>
      </div>

      {/* Maturity Levels Overview */}
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="text-base font-bold mb-6 flex items-center gap-2 text-slate-900"><Zap size={20} className="text-blue-600" /> Maturity Levels</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {MATURITY_DETAILS.map((item, i) => (
            <motion.div key={i} layout onClick={() => setExpandedLevel(expandedLevel === item.level ? null : item.level)} className={cn("p-5 rounded-xl border border-l-4 transition-all cursor-pointer group", item.color, item.borderLeft, expandedLevel === item.level ? "ring-2 ring-blue-200 shadow-sm" : "hover:shadow-sm")}>
              <div className="flex justify-between items-start mb-2">
                <p className={cn("text-xl font-display font-bold", item.accent)}>{item.level}</p>
                {expandedLevel === item.level ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
              </div>
              <p className="text-sm font-bold text-slate-800 mb-1">{item.title}</p>
              <AnimatePresence mode="wait">
                {expandedLevel === item.level ? (
                  <motion.div key="detail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="text-xs text-slate-500 leading-relaxed">
                    {item.detail}
                    <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                      {Object.entries(item.dimensions).map(([key, val]) => (
                        <div key={key}><p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{key}</p><p className="text-[10px] text-slate-600">{val}</p></div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.p key="desc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-slate-400 leading-relaxed">{item.desc}</motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Maturity Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900">Maturity Matrix Comparison</h3>
          <p className="text-sm text-slate-500">A side-by-side comparison of AI maturity dimensions.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Dimension</th>
                {MATURITY_DETAILS.map(m => (
                  <th key={m.level} className="p-4 text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100">
                    <div className="flex items-center gap-2"><span className={cn("w-2 h-2 rounded-full", m.level === "L0" ? "bg-slate-400" : m.level === "L1" ? "bg-blue-400" : m.level === "L2" ? "bg-indigo-400" : m.level === "L3" ? "bg-purple-400" : "bg-emerald-400")}></span>{m.level}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {["Tooling", "Process", "Culture", "Impact"].map((dim) => (
                <tr key={dim} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 text-sm font-bold text-slate-700 border-b border-slate-50">{dim}</td>
                  {MATURITY_DETAILS.map(m => (
                    <td key={m.level} className="p-4 text-xs text-slate-500 border-b border-slate-50">{m.dimensions[dim.toLowerCase() as keyof typeof m.dimensions]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pillars & Capabilities */}
      <div className="space-y-12">
        {filteredPillars.length > 0 ? (
          filteredPillars.map((pillar) => {
            const Icon = pillar.icon === "Code2" ? Zap : pillar.icon === "Infinity" ? Rocket : Layers;
            return (
              <div key={pillar.id} className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm"><Icon size={24} /></div>
                  <div><h3 className="text-2xl font-bold text-slate-900">{pillar.title}</h3><p className="text-slate-500">{pillar.description}</p></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pillar.capabilities.map((cap) => (
                    <div key={cap.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer relative">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{cap.id}</span>
                        <div className="flex items-center gap-2 relative">
                          <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border", MATURITY_COLORS[cap.level as keyof typeof MATURITY_COLORS])}>{cap.level}</span>
                          <div className="relative group/tooltip">
                            <button className="p-1 hover:bg-slate-50 rounded-lg text-slate-300 hover:text-blue-600 transition-all"><Info size={14} /></button>
                          </div>
                        </div>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">{cap.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed mb-6">{cap.description}</p>
                      <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scoring Criteria</span>
                        <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                  {!searchTerm && (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-white hover:border-blue-300 transition-all">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-300 group-hover:text-blue-500 shadow-sm mb-3"><Plus size={20} /></div>
                      <p className="text-sm font-bold text-slate-400 group-hover:text-blue-600">Add Capability</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm"><Search size={32} /></div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No capabilities found</h3>
            <p className="text-slate-500">Try adjusting your search terms or maturity level filter.</p>
            <button onClick={() => { setSearchTerm(""); setSelectedLevel(null); }} className="mt-6 text-blue-600 font-bold hover:underline cursor-pointer">Clear all filters</button>
          </div>
        )}
      </div>

      {/* Methodology Section */}
      <div className="bg-blue-50 p-10 rounded-xl border border-blue-100">
        <div className="max-w-2xl">
          <h3 className="text-xl font-display font-bold mb-3 text-slate-900">Expert-Led Methodology</h3>
          <p className="text-slate-500 text-base leading-relaxed mb-6">Built on years of experience leading AI transformations at top technology companies.</p>
          <div className="flex flex-wrap gap-3">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-all shadow-sm cursor-pointer">Download Full Guide</button>
            <button className="px-6 py-3 bg-white text-slate-700 rounded-lg font-semibold text-sm hover:bg-slate-50 transition-all border border-slate-200 cursor-pointer">Watch Overview</button>
          </div>
        </div>
      </div>
    </div>
  );
}
