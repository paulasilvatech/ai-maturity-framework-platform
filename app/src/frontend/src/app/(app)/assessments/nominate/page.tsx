'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Send,
  Info,
  Paperclip,
  X,
  FileText,
  File as FileIcon,
  Image as ImageIcon,
  Loader2,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { customers as customersApi, engagements } from "@/lib/api";

export default function NominationFormPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    tpid: "", accountName: "", aeAlias: "", ssAlias: "",
    contactName: "", contactTitle: "", contactEmail: "",
    participantsCount: 3, language: "English", industry: "",
    whyFit: "", hasOpportunity: "No", opportunityId: "", pipelineHelp: "",
    files: [] as { name: string; type: string; size: number; url: string }[]
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setUploadError(null);
    setIsUploading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newFiles: typeof formData.files = [];
      for (const file of Array.from(files)) {
        if (file.size > 10 * 1024 * 1024) throw new Error(`File "${file.name}" is too large. Max size is 10MB.`);
        newFiles.push({ name: file.name, type: file.type, size: file.size, url: URL.createObjectURL(file) });
      }
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    } catch (error: unknown) {
      setUploadError(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const removeFile = (fileName: string) => {
    setFormData(prev => ({ ...prev, files: prev.files.filter(f => f.name !== fileName) }));
  };

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const customer = await customersApi.create({ name: formData.accountName, industry: formData.industry, region: '', contactName: formData.contactName, contactEmail: formData.contactEmail, accountTeam: [], notes: '' });
      await engagements.create({ customerId: customer.id, name: `Assessment for ${formData.accountName}`, language: formData.language });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Nomination submission failed:', err);
      setSubmitError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6"><CheckCircle2 size={40} /></motion.div>
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Nomination Submitted!</h2>
        <p className="text-slate-500 max-w-md mb-8">Thank you for nominating {formData.accountName}. Our team will review the request and get back to you within 48 hours.</p>
        <button onClick={() => router.push("/assessments")} className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">Return to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push("/assessments")} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"><ArrowLeft size={20} /></button>
          <div><h1 className="text-3xl font-display font-bold text-slate-900">Account Nomination</h1><p className="text-slate-500 mt-1">Strategic AI Maturity Assessment Engagement</p></div>
        </div>
        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Step {step} of 3</span>
      </div>

      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div initial={{ width: "33.33%" }} animate={{ width: `${(step / 3) * 100}%` }} className="h-full bg-blue-600 rounded-full" />
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-8 md:p-12">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Account Name *</label><input required name="accountName" value={formData.accountName} onChange={handleInputChange} type="text" placeholder="Enter the account name" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">TPID *</label><input required name="tpid" value={formData.tpid} onChange={handleInputChange} type="text" placeholder="Enter the account TPID" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Account Executive Alias *</label><input required name="aeAlias" value={formData.aeAlias} onChange={handleInputChange} type="text" placeholder="e.g. johndoe" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Solution Specialist Alias *</label><input required name="ssAlias" value={formData.ssAlias} onChange={handleInputChange} type="text" placeholder="e.g. janesmith" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
              </div>
              <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Account Industry / Segment *</label>
                <select required name="industry" value={formData.industry} onChange={handleInputChange} className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none cursor-pointer">
                  <option value="">Select Industry</option><option>Financial Services</option><option>Healthcare</option><option>Retail</option><option>Manufacturing</option><option>Technology</option><option>Government</option><option>Energy</option><option>Other</option>
                </select>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Primary Client Contact Name *</label><input required name="contactName" value={formData.contactName} onChange={handleInputChange} type="text" placeholder="Contact full name" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Primary Client Contact Title *</label><input required name="contactTitle" value={formData.contactTitle} onChange={handleInputChange} type="text" placeholder="e.g. CTO, VP of Engineering" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
              </div>
              <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Primary Client Contact Email *</label><input required name="contactEmail" value={formData.contactEmail} onChange={handleInputChange} type="email" placeholder="contact@company.com" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Number of Participants *</label><input required name="participantsCount" value={formData.participantsCount} onChange={handleInputChange} type="number" min="3" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></div>
                <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Preferred Language *</label>
                  <div className="flex gap-4 mt-2">
                    {["English", "Spanish", "Portuguese"].map((lang) => (
                      <label key={lang} className="flex items-center gap-2 cursor-pointer"><input type="radio" name="language" value={lang} checked={formData.language === lang} onChange={handleInputChange} className="w-4 h-4 text-blue-600 focus:ring-blue-500" /><span className="text-sm text-slate-600">{lang}</span></label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="space-y-2"><label className="text-sm font-bold text-slate-700">Why is this account a good fit? *</label><textarea required name="whyFit" value={formData.whyFit} onChange={handleInputChange} rows={4} placeholder="Describe why this account would benefit from the AI Maturity Assessment..." className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none resize-none" /></div>
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-700">Do you have an existing opportunity? *</label>
                <div className="flex gap-6">
                  {["Yes", "No"].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 cursor-pointer"><input type="radio" name="hasOpportunity" value={opt} checked={formData.hasOpportunity === opt} onChange={handleInputChange} className="w-4 h-4 text-blue-600 focus:ring-blue-500" /><span className="text-sm text-slate-600">{opt === "Yes" ? "Yes, I have an existing opportunity" : "No, this will help create new pipeline"}</span></label>
                  ))}
                </div>
              </div>
              {formData.hasOpportunity === "Yes" ? (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-2"><label className="text-sm font-bold text-slate-700">Opportunity ID *</label><input required name="opportunityId" value={formData.opportunityId} onChange={handleInputChange} type="text" placeholder="Enter the Opportunity ID from MSX/CRM" className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none" /></motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-2"><label className="text-sm font-bold text-slate-700">How will this help create pipeline? *</label><textarea required name="pipelineHelp" value={formData.pipelineHelp} onChange={handleInputChange} rows={3} placeholder="Describe the potential opportunities..." className="w-full px-4 py-3 bg-slate-50 border-slate-200 focus:bg-white focus:border-blue-500 border rounded-xl text-sm transition-all outline-none resize-none" /></motion.div>
              )}

              {/* File Upload */}
              <div className="pt-6 border-t border-slate-100">
                <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2"><Paperclip size={16} className="text-blue-600" /> Supporting Documents & Evidence</label>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {isUploading && <div className="flex items-center gap-2 text-blue-600 animate-pulse"><Loader2 size={16} className="animate-spin" /><span className="text-xs font-bold uppercase tracking-wider">Uploading...</span></div>}
                    <label className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer", isUploading ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-blue-50 text-blue-600 hover:bg-blue-100")}><Paperclip size={16} /> Attach Files<input type="file" multiple disabled={isUploading} className="hidden" onChange={handleFileUpload} accept=".md,.pdf,.docx,.xlsx,.pptx,.svg,.png,.jpg,.jpeg" /></label>
                    {!isUploading && !uploadError && <span className="text-xs text-slate-400">Accepted: MD, PDF, DOCX, XLSX, PPTX, SVG, PNG, JPG</span>}
                  </div>
                  {uploadError && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                      <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                      <div className="flex-1"><p className="text-sm font-bold text-red-600">Upload Error</p><p className="text-xs text-red-500 mt-0.5">{uploadError}</p></div>
                      <button onClick={() => setUploadError(null)} className="text-red-400 hover:text-red-600"><X size={16} /></button>
                    </motion.div>
                  )}
                  {formData.files.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {formData.files.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl group">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-400">{file.type.includes('image') ? <ImageIcon size={16} /> : file.name.endsWith('.pdf') ? <FileText size={16} /> : <FileIcon size={16} />}</div>
                            <div className="overflow-hidden"><p className="text-xs font-bold text-slate-700 truncate">{file.name}</p><p className="text-[10px] text-slate-400">{(file.size / 1024).toFixed(1)} KB</p></div>
                          </div>
                          <button type="button" onClick={() => removeFile(file.name)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><X size={14} /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4">
                <Info className="text-blue-600 shrink-0 mt-1" size={20} />
                <div className="text-sm text-blue-800 leading-relaxed"><p className="font-bold mb-1">Engagement Details</p>This is a dedicated VIP experience consisting of 6 sessions over 12 hours total.</div>
              </div>
            </motion.div>
          )}
        </div>

        {submitError && (
          <div className="px-8 py-4 bg-red-50 border-t border-red-100 flex items-center gap-3">
            <AlertCircle size={18} className="text-red-500 shrink-0" />
            <p className="text-sm text-red-600">{submitError}</p>
          </div>
        )}
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <button type="button" onClick={() => step > 1 ? setStep(step - 1) : router.push("/assessments")} className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 transition-all cursor-pointer"><ChevronLeft size={18} /> {step === 1 ? "Cancel" : "Previous"}</button>
          {step < 3 ? (
            <button type="button" onClick={() => setStep(step + 1)} className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer">Next Step <ChevronRight size={18} /></button>
          ) : (
            <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 px-10 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl cursor-pointer disabled:opacity-50">{isSubmitting ? 'Submitting...' : 'Submit Nomination'} <Send size={18} /></button>
          )}
        </div>
      </form>
    </div>
  );
}
