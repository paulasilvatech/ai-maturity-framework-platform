'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Shield, ChevronRight, Cpu, BarChart3, FileText } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';

const isDev = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

const ROLES = [
  { id: 'admin', label: 'Admin', desc: 'Full platform access', color: 'border-red-400 bg-red-50 text-red-700' },
  { id: 'facilitator', label: 'Facilitator', desc: 'Conduct assessments, override scores', color: 'border-blue-400 bg-blue-50 text-blue-700' },
  { id: 'assessment_lead', label: 'Assessment Lead', desc: 'Customer contact, view progress', color: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { id: 'customer', label: 'Respondent', desc: 'Fill assessment forms', color: 'border-violet-400 bg-violet-50 text-violet-700' },
  { id: 'viewer', label: 'Viewer', desc: 'Read-only access', color: 'border-slate-300 bg-slate-50 text-slate-600' },
];

const FEATURES = [
  { icon: Cpu, label: '28 Capabilities', desc: '171 questions across 3 pillars' },
  { icon: BarChart3, label: 'Automated Scoring', desc: 'SUMPRODUCT + PE Readiness + Gap Analysis' },
  { icon: FileText, label: 'Report Generation', desc: 'PDF, DOCX, PPTX in 3 languages' },
];

export default function LoginPage() {
  const router = useRouter();
  const { login, setDevRole, isAuthenticated } = useAuth();
  const [selectedRole, setSelectedRole] = useState('facilitator');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  if (isAuthenticated) {
    router.push('/dashboard');
    return null;
  }

  const handleLogin = async () => {
    setIsLoggingIn(true);
    if (isDev) {
      setDevRole(selectedRole);
    }
    await login();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left — Branding Panel */}
      <div className="hidden lg:flex lg:w-[44%] flex-col justify-between p-12 bg-gradient-to-b from-slate-50 to-blue-50/40 border-r border-slate-200 relative">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-slate-800 font-display text-lg font-semibold tracking-tight">AI Maturity</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">Assessment Platform</p>
        </div>

        <div className="space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl xl:text-5xl font-display font-bold text-slate-900 leading-tight"
          >
            AI-Native Software Delivery
            <span className="block text-blue-600 mt-2">
              Maturity Assessment
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-500 text-lg max-w-md leading-relaxed"
          >
            Evaluate AI adoption across 3 Pillars, 5 Maturity Levels, and 28 Capabilities with automated scoring and actionable roadmaps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-slate-800 font-semibold text-sm">{f.label}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div>
          <p className="text-slate-300 text-xs">Microsoft Confidential</p>
        </div>
      </div>

      {/* Right — Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-slate-800 font-display text-lg font-semibold">AI Maturity Assessment</span>
          </div>

          <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Welcome back</h2>
          <p className="text-slate-500 text-sm mb-8">Sign in to continue to the assessment platform.</p>

          {isDev ? (
            /* Dev mode — role selector */
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-amber-700 text-xs font-semibold">Development Mode</p>
                <p className="text-amber-600/70 text-xs mt-0.5">Select a role to sign in with.</p>
              </div>

              <div className="space-y-2">
                {ROLES.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all text-left ${
                      selectedRole === role.id
                        ? `${role.color} border border-l-4 shadow-sm`
                        : 'bg-white border border-slate-200 border-l-4 border-l-transparent hover:border-l-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      selectedRole === role.id ? 'bg-white/70' : 'bg-slate-100'
                    }`}>
                      <span className="font-bold text-sm text-slate-600">{role.label[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-800">{role.label}</p>
                      <p className="text-slate-400 text-xs">{role.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedRole === role.id ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                    }`}>
                      {selectedRole === role.id && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-all shadow-md disabled:opacity-50 cursor-pointer"
              >
                {isLoggingIn ? 'Signing in...' : `Sign in as ${ROLES.find(r => r.id === selectedRole)?.label}`}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Production — MSAL login */
            <div className="space-y-4">
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-semibold text-sm transition-all border border-slate-200 shadow-sm disabled:opacity-50 cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 21 21" fill="none">
                  <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                  <rect x="11" y="1" width="9" height="9" fill="#7FBA00"/>
                  <rect x="1" y="11" width="9" height="9" fill="#00A4EF"/>
                  <rect x="11" y="11" width="9" height="9" fill="#FFB900"/>
                </svg>
                {isLoggingIn ? 'Redirecting to Microsoft...' : 'Sign in with Microsoft'}
              </button>
            </div>
          )}

          <p className="mt-8 text-center text-slate-400 text-xs">
            By signing in, you agree to the terms of service and privacy policy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
