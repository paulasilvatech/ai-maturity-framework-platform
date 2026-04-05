'use client';
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Send,
  HelpCircle,
  Info,
  AlertCircle,
  TrendingUp,
  Paperclip,
  X,
  FileText,
  File as FileIcon,
  Image as ImageIcon,
  Loader2,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import { framework, assessments as assessmentsApi } from '@/lib/api';

interface DynamicSection {
  id: string;
  title: string;
  description?: string;
  questions: Array<{
    id: string;
    text: string;
    type: "maturity" | "radio" | "checkbox" | "text" | "textarea" | "select" | "number";
    unit?: string;
    levels?: { id: string; name: string; desc: string }[];
    weight: number;
    scoreMapping?: Record<string, number>;
    mandatory?: boolean;
    options?: string[];
    placeholder?: string;
    optionTooltips?: Record<string, string>;
  }>;
  capabilityId?: string;
}

export default function PillarAssessmentFormPage() {
  const params = useParams();
  const router = useRouter();
  const pillarId = params.pillarId as string;

  const [dynamicSections, setDynamicSections] = useState<DynamicSection[] | null>(null);
  const [pillarTitle, setPillarTitle] = useState('Loading...');

  // Sections come from API — no static fallback
  const sections = dynamicSections || [];

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, { value: string; evidence: string }>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const assessmentId = params.id as string;

  useEffect(() => {
    const load = async () => {
      try {
        const pillarNum = parseInt(pillarId.replace('p', ''));
        const pillarInfo = await framework.getPillar(pillarNum);
        if (pillarInfo) {
          setPillarTitle(pillarInfo.name);

          // Build dynamic sections from ALL capabilities in this pillar
          const apiSections: DynamicSection[] = [];
          for (const cap of pillarInfo.capabilities) {
            const questions = await framework.getQuestions(pillarNum, cap.id);
            apiSections.push({
              id: cap.id,
              title: cap.name,
              description: `${questions.length} questions • Weight: ${cap.weight}`,
              capabilityId: cap.id,
              questions: questions.map((q: any) => ({
                id: q.id,
                text: q.question || q.id,
                type: 'maturity' as const,
                unit: q.unit,
                weight: q.weight,
                levels: (q.levels || []).map((l: any) => ({
                  id: l.level,
                  name: l.level,
                  desc: `${l.threshold} — ${l.description}`,
                })),
              })),
            });
          }
          if (apiSections.length > 0) {
            setDynamicSections(apiSections);
          }

          // Load existing responses
          const existingResponses = await assessmentsApi.getResponses(assessmentId);
          const mapped: Record<string, { value: string; evidence: string }> = {};
          for (const r of existingResponses) {
            mapped[r.questionId] = {
              value: String(r.selectedLevel),
              evidence: r.evidence || '',
            };
          }
          setResponses(prev => ({ ...prev, ...mapped }));
        }
      } catch (e) {
        console.error('Failed to load pillar data:', e);
      }
    };
    load();
  }, [assessmentId, pillarId]);

  const currentSection = sections[currentSectionIndex];
  const progress = ((currentSectionIndex + 1) / sections.length) * 100;

  useEffect(() => { setSearchQuery(""); }, [currentSectionIndex]);

  const filteredQuestions = currentSection.questions.filter(q =>
    !searchQuery || q.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleResponseChange = (questionId: string, value: string) => {
    setResponses(prev => ({ ...prev, [questionId]: { ...prev[questionId], value, evidence: prev[questionId]?.evidence || "" } }));
  };

  const handleEvidenceChange = (questionId: string, evidence: string) => {
    setResponses(prev => ({ ...prev, [questionId]: { ...prev[questionId], value: prev[questionId]?.value || "", evidence } }));
  };

  const calculateScore = () => {
    let totalWeight = 0;
    let weightedSum = 0;
    sections.forEach(section => {
      section.questions.forEach(q => {
        const response = responses[q.id];
        if (response?.value) {
          let score = 0;
          if (q.type === "maturity" && q.levels) {
            const levelIndex = q.levels.findIndex(l => l.id === response.value);
            score = levelIndex >= 0 ? levelIndex : 0;
          } else if (q.scoreMapping) {
            score = q.scoreMapping[response.value] ?? 0;
          }
          weightedSum += score * q.weight;
          totalWeight += q.weight;
        }
      });
    });
    return totalWeight > 0 ? weightedSum / totalWeight : 0;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const score = calculateScore();
      setCalculatedScore(score);

      // Convert local responses to API format and submit
      const pillarNum = parseInt(pillarId.replace('p', ''));
      const currentCapabilityId = sections[currentSectionIndex]?.id || '';
      const apiResponses = Object.entries(responses)
        .filter(([, v]) => v.value !== undefined && v.value !== '')
        .map(([questionId, v]) => ({
          questionId,
          pillar: pillarNum,
          capability: currentCapabilityId,
          selectedLevel: typeof v.value === 'number' ? v.value : parseFloat(v.value) || 0,
          evidence: v.evidence || undefined,
        }));

      if (apiResponses.length > 0) {
        await assessmentsApi.submitResponses(assessmentId, apiResponses);
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error('Failed to submit assessment:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    const levelName = calculatedScore !== null && calculatedScore >= 3.5 ? "L4 - Agentic" : calculatedScore !== null && calculatedScore >= 2.5 ? "L3 - AI-Optimized" : calculatedScore !== null && calculatedScore >= 1.5 ? "L2 - AI-Enhanced" : calculatedScore !== null && calculatedScore >= 0.5 ? "L1 - AI-Assisted" : "L0 - Traditional";
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"><CheckCircle2 size={48} /></motion.div>
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Assessment Complete!</h2>
        <p className="text-slate-500 text-lg mb-8">{pillarTitle} pillar assessment has been submitted.</p>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl mb-8">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Overall Pillar Score</p>
          <p className="text-6xl font-display font-bold text-slate-900 mb-2">{calculatedScore?.toFixed(1)}</p>
          <p className="text-lg font-bold text-blue-600">{levelName}</p>
        </div>
        <button onClick={() => router.push("/assessments")} className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">Return to Assessments</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push("/assessments")} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"><ArrowLeft size={20} /></button>
          <div><h1 className="text-3xl font-display font-bold text-slate-900">{pillarTitle}</h1><p className="text-slate-500 mt-1">Section {currentSectionIndex + 1} of {sections.length}</p></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search questions..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm w-48 outline-none focus:border-blue-500 transition-all" />
          </div>
          <span className="text-sm font-bold text-slate-400">{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Progress */}
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div animate={{ width: `${progress}%` }} className="h-full bg-blue-600 rounded-full" />
      </div>

      {/* Section Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {sections.map((section, i) => (
          <button key={section.id} onClick={() => setCurrentSectionIndex(i)} className={cn("px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer", i === currentSectionIndex ? "bg-blue-600 text-white shadow-md" : "bg-white border border-slate-200 text-slate-500 hover:border-blue-200")}>{section.title.split("—")[0].trim()}</button>
        ))}
      </div>

      {/* Current Section */}
      <AnimatePresence mode="wait">
        <motion.div key={currentSection.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-xl font-bold text-slate-900">{currentSection.title}</h2>
            {currentSection.description && <p className="text-sm text-slate-500 mt-2">{currentSection.description}</p>}
          </div>

          <div className="p-8 space-y-10">
            {filteredQuestions.map((question, qi) => (
              <div key={question.id} className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg mt-0.5">Q{qi + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">{question.text}</p>
                    {question.mandatory && <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Required</span>}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400"><TrendingUp size={12} /> w:{question.weight}</div>
                </div>

                {/* Radio Options */}
                {question.type === "radio" && question.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 ml-8">
                    {question.options.map((option) => (
                      <label key={option} className={cn("flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer", responses[question.id]?.value === option ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-100 bg-slate-50 hover:border-slate-200 text-slate-600")}>
                        <input type="radio" name={question.id} value={option} checked={responses[question.id]?.value === option} onChange={() => handleResponseChange(question.id, option)} className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium">{option}</span>
                        {question.optionTooltips?.[option] && (
                          <div className="relative group/tip ml-auto">
                            <HelpCircle size={14} className="text-slate-300 group-hover/tip:text-blue-500" />
                            <div className="absolute bottom-full right-0 mb-2 w-56 p-3 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 group-hover/tip:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl leading-relaxed">
                              {question.optionTooltips[option]}
                            </div>
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                )}

                {/* Maturity Level Selection */}
                {question.type === "maturity" && question.levels && (
                  <div className="space-y-3 ml-8">
                    {question.levels.map((level) => (
                      <label key={level.id} className={cn("flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer", responses[question.id]?.value === level.id ? "border-blue-500 bg-blue-50" : "border-slate-100 bg-slate-50 hover:border-slate-200")}>
                        <input type="radio" name={question.id} value={level.id} checked={responses[question.id]?.value === level.id} onChange={() => handleResponseChange(question.id, level.id)} className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div><p className="text-sm font-bold text-slate-900">{level.id} — {level.name}</p><p className="text-xs text-slate-500 mt-1">{level.desc}</p></div>
                      </label>
                    ))}
                  </div>
                )}

                {/* Number Input */}
                {question.type === "number" && (
                  <div className="ml-8">
                    <div className="flex items-center gap-3">
                      <input type="number" placeholder={question.placeholder} value={responses[question.id]?.value || ""} onChange={(e) => handleResponseChange(question.id, e.target.value)} className="w-40 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition-all" />
                      {question.unit && <span className="text-sm text-slate-400 font-medium">{question.unit}</span>}
                    </div>
                  </div>
                )}

                {/* Text/Textarea */}
                {(question.type === "text" || question.type === "textarea") && (
                  <div className="ml-8">
                    <textarea rows={question.type === "textarea" ? 4 : 2} placeholder={question.placeholder || "Enter your response..."} value={responses[question.id]?.value || ""} onChange={(e) => handleResponseChange(question.id, e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition-all resize-none" />
                  </div>
                )}

                {/* Evidence / Notes */}
                <div className="ml-8">
                  <details className="group">
                    <summary className="text-xs font-bold text-slate-400 cursor-pointer hover:text-blue-600 transition-colors flex items-center gap-1"><Info size={12} /> Add Evidence / Notes</summary>
                    <textarea rows={2} placeholder="Add supporting evidence or notes..." value={responses[question.id]?.evidence || ""} onChange={(e) => handleEvidenceChange(question.id, e.target.value)} className="w-full mt-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition-all resize-none" />
                  </details>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button onClick={() => currentSectionIndex > 0 ? setCurrentSectionIndex(currentSectionIndex - 1) : router.push("/assessments")} className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 transition-all cursor-pointer"><ChevronLeft size={18} /> {currentSectionIndex === 0 ? "Back" : "Previous Section"}</button>
        {currentSectionIndex < sections.length - 1 ? (
          <button onClick={() => setCurrentSectionIndex(currentSectionIndex + 1)} className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">Next Section <ChevronRight size={18} /></button>
        ) : (
          <button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2 px-10 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl cursor-pointer disabled:opacity-50">{isSubmitting ? 'Submitting...' : 'Submit Assessment'} <Send size={18} /></button>
        )}
      </div>
    </div>
  );
}
