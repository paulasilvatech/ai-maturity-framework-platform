'use client';
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Shield,
  BarChart3,
  Target,
  Layers,
  Cpu,
  FileText,
  Clock,
  Users,
  CheckCircle2,
  ChevronRight,
  Rocket
} from "lucide-react";
import Footer from "@/components/layout/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
              AI
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight leading-none text-slate-900">AI Maturity</span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-semibold">Assessment Platform</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
            <a href="#pillars" className="hover:text-slate-800 transition-colors">Pillars</a>
            <a href="#maturity" className="hover:text-slate-800 transition-colors">Maturity Levels</a>
            <a href="#process" className="hover:text-slate-800 transition-colors">Process</a>
            <Link
              href="/login"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-all shadow-sm text-sm font-semibold"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-8 pt-20 pb-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-semibold mb-8">
              <Shield size={14} /> Enterprise AI Transformation
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Assess and Accelerate Your{' '}
              <span className="text-blue-600">AI Maturity</span>
            </h1>

            <p className="text-lg text-slate-500 max-w-lg leading-relaxed mb-10">
              A structured assessment across 3 pillars, 28 capabilities, and 171 questions. Get your AI maturity baseline, gap analysis, and transformation roadmap.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link href="/login" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-sm flex items-center gap-3 hover:bg-blue-700 transition-all shadow-md group">
                Start Assessment <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#process" className="text-slate-600 border border-slate-200 px-8 py-4 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-all">
                How It Works
              </a>
            </div>
          </motion.div>

          {/* Stats Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Framework at a Glance</h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Strategic Pillars", value: "3", desc: "Core assessment domains" },
                { label: "Maturity Levels", value: "5", desc: "L0 through L4" },
                { label: "Capabilities", value: "28", desc: "Detailed evaluation criteria" },
                { label: "Questions", value: "171", desc: "Evidence-based scoring" }
              ].map((stat, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-3xl font-display font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">{stat.label}</p>
                  <p className="text-[11px] text-slate-400">{stat.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section id="pillars" className="bg-slate-50 py-24 px-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-blue-600 text-xs font-semibold uppercase tracking-wider mb-3 block">The Foundation</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-slate-900 mb-4">Three Strategic Pillars</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Your organization is evaluated across three critical domains of modern software delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Developer Productivity", id: "P1", desc: "AI-assisted coding, automated testing, and intelligent knowledge management for engineering teams.", features: ["AI Coding Assistants", "Standardized Environments", "Automated Code Reviews", "Knowledge Retrieval"], icon: Cpu, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
              { title: "DevOps Lifecycle", id: "P2", desc: "AI integration into the software lifecycle — pipelines, security, incident response, and DORA metrics.", features: ["CI/CD Automation", "Security Scanning (GHAS)", "DORA Metrics", "Agentic SRE"], icon: Rocket, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
              { title: "Application Platform", id: "P3", desc: "Infrastructure and platforms for scalable, governed, cost-effective AI applications.", features: ["Platform Engineering", "MLOps & AI Safety", "RAG Systems", "Cost Optimization"], icon: Layers, color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" }
            ].map((pillar, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl ${pillar.bg} ${pillar.color} flex items-center justify-center`}>
                    <pillar.icon size={24} />
                  </div>
                  <span className="text-2xl font-display font-bold text-slate-200 group-hover:text-slate-300 transition-colors">{pillar.id}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{pillar.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{pillar.desc}</p>
                <ul className="space-y-2.5">
                  {pillar.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-600">
                      <CheckCircle2 size={14} className={pillar.color} /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maturity Levels */}
      <section id="maturity" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-xs font-semibold uppercase tracking-wider mb-3 block">The Roadmap</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-slate-900">5 Levels of AI Maturity</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mt-4 text-lg">From manual processes to autonomous agentic systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { level: "L0", name: "Traditional", desc: "Manual processes, no AI tooling, siloed teams.", color: "border-slate-200 bg-white" },
            { level: "L1", name: "AI-Assisted", desc: "Piloting AI tools, basic automation in place.", color: "border-blue-200 bg-blue-50/50" },
            { level: "L2", name: "AI-Enhanced", desc: "Significant AI adoption, comprehensive automation.", color: "border-indigo-200 bg-indigo-50/50" },
            { level: "L3", name: "AI-Optimized", desc: "AI agents for complex tasks, predictive capabilities.", color: "border-violet-200 bg-violet-50/50" },
            { level: "L4", name: "Agentic", desc: "Multi-agent systems, self-healing, autonomous.", color: "border-emerald-200 bg-emerald-50/50" }
          ].map((m, i) => (
            <div key={i} className={`p-6 rounded-2xl border ${m.color} flex flex-col h-full hover:shadow-md transition-all group cursor-default`}>
              <span className="text-3xl font-display font-bold mb-3 text-slate-900">{m.level}</span>
              <h3 className="text-base font-bold mb-2 text-slate-800">{m.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Assessment Process */}
      <section id="process" className="bg-slate-50 py-24 px-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 text-xs font-semibold uppercase tracking-wider mb-3 block">The Journey</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-slate-900 mb-6">A Structured Path to Clarity</h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-10">A deep-dive engagement designed to provide an objective baseline and a clear roadmap for your AI transformation.</p>
              <div className="space-y-5">
                {[
                  { title: "6 Structured Sessions", desc: "From executive discovery to roadmap presentation.", icon: Clock },
                  { title: "12-Hour Commitment", desc: "Focused engagement over 2-3 weeks.", icon: Users },
                  { title: "Evidence-Based Scoring", desc: "Quantitative assessment across 28 capabilities.", icon: BarChart3 },
                  { title: "Actionable Deliverables", desc: "Scorecards, gap analysis, and strategic roadmap.", icon: FileText }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm flex-shrink-0">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-lg">
              <h3 className="text-xl font-bold mb-6 text-slate-900">Key Deliverables</h3>
              <div className="space-y-3">
                {["Maturity Scorecard per Pillar", "Gap Analysis Report", "Transformation Roadmap", "Industry Benchmarking", "Strategic Alignment Matrix"].map((d, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 group hover:bg-blue-50 hover:border-blue-100 transition-all">
                    <CheckCircle2 size={16} className="text-blue-600" />
                    <span className="text-sm font-medium text-slate-700">{d}</span>
                    <ChevronRight size={14} className="ml-auto text-slate-300 group-hover:text-blue-400 transition-all" />
                  </div>
                ))}
              </div>
              <Link href="/login" className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all shadow-md block text-center">
                Begin Your Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-slate-900">Strategic Goals</h2>
          <p className="text-slate-500 mt-3">Why organizations choose the AI Maturity Assessment.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Objective Baseline", desc: "Know exactly where you stand with quantitative, evidence-based scores across all domains.", icon: Target },
            { title: "Prioritized Investments", desc: "Focus resources on the highest-impact improvement areas identified through gap analysis.", icon: BarChart3 },
            { title: "Strategic Alignment", desc: "Connect technology improvements directly to business outcomes and measurable KPIs.", icon: Shield }
          ].map((goal, i) => (
            <div key={i} className="text-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-5">
                <goal.icon size={28} />
              </div>
              <h3 className="text-lg font-bold mb-3 text-slate-900">{goal.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{goal.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
