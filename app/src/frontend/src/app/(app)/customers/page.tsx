'use client';
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Plus,
  ArrowUpRight,
  Download,
  Building2,
  Globe,
  Briefcase,
  ClipboardList,
  X,
  Paperclip,
  FileText,
  File as FileIcon,
  Image as ImageIcon,
  Loader2,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn, MATURITY_COLORS, MaturityLevel } from "@/lib/utils";
import { customers as customersApi } from "@/lib/api";

interface Customer {
  id: string;
  name: string;
  tpid: string;
  region: string;
  segment: string;
  industry: string;
  maturityLevel: MaturityLevel;
  assessmentsCount: number;
  lastActivity: string;
  logoUrl?: string;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRegion, setFilterRegion] = useState("All");

  useEffect(() => {
    customersApi.list()
      .then((data) => setCustomers(data as unknown as Customer[]))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<{ name: string; tpid: string; region: string; industry: string; files: { name: string; type: string; size: number; url: string }[] }>({ name: '', tpid: '', region: 'LATAM', industry: '', files: [] });
  const [isCreating, setIsCreating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || customer.tpid.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = filterRegion === "All" || customer.region === filterRegion;
    return matchesSearch && matchesRegion;
  });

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

  if (loading) {
    return <div className="flex items-center justify-center py-20 text-slate-500">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Organization</h1>
          <p className="text-slate-500 mt-1">Your organization's AI maturity assessment data.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => {
            const csv = ['Name,Industry,Region,Segment'].concat(customers.map(c => `${c.name},${(c as any).industry || ''},${c.region || ''},${(c as any).segment || ''}`)).join('\n');
            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href = url; a.download = 'customers.csv'; a.click(); URL.revokeObjectURL(url);
          }} className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 cursor-pointer"><Download size={18} /> Export List</button>
          <button onClick={() => setIsModalOpen(true)} className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center gap-2 cursor-pointer"><Plus size={18} /> Add Customer</button>
        </div>
      </div>

      {/* Add Customer Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-2xl font-display font-bold text-slate-900">Add New Customer</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 cursor-pointer"><X size={24} /></button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Customer Name</label>
                  <input type="text" placeholder="e.g. Acme Corp" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">TPID</label>
                    <input type="text" placeholder="TPID-000" value={formData.tpid} onChange={(e) => setFormData({...formData, tpid: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Region</label>
                    <select value={formData.region} onChange={(e) => setFormData({...formData, region: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none"><option>LATAM</option><option>North America</option><option>Europe</option><option>APAC</option></select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Industry</label>
                  <input type="text" placeholder="e.g. Banking" value={formData.industry} onChange={(e) => setFormData({...formData, industry: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm font-medium transition-all outline-none" />
                </div>
                {/* File Upload */}
                <div className="pt-4 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2"><Paperclip size={14} className="text-blue-600" /> Initial Documents & Evidence</label>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      {isUploading && <div className="flex items-center gap-2 text-blue-600 animate-pulse"><Loader2 size={14} className="animate-spin" /><span className="text-[10px] font-bold uppercase tracking-wider">Uploading...</span></div>}
                      <label className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer", isUploading ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-blue-50 text-blue-600 hover:bg-blue-100")}>
                        <Paperclip size={14} /> Attach Files
                        <input type="file" multiple disabled={isUploading} className="hidden" onChange={handleFileUpload} accept=".md,.pdf,.docx,.xlsx,.pptx,.svg,.png,.jpg,.jpeg" />
                      </label>
                      {!isUploading && !uploadError && <span className="text-[10px] text-slate-400">MD, PDF, DOCX, XLSX, PPTX, SVG, PNG, JPG</span>}
                    </div>
                    {uploadError && (
                      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                        <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <div className="flex-1"><p className="text-[10px] font-bold text-red-600">Upload Error</p><p className="text-[8px] text-red-500 mt-0.5">{uploadError}</p></div>
                        <button onClick={() => setUploadError(null)} className="text-red-400 hover:text-red-600"><X size={12} /></button>
                      </motion.div>
                    )}
                    {formData.files.length > 0 && (
                      <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto pr-2">
                        {formData.files.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-xl group">
                            <div className="flex items-center gap-2 overflow-hidden">
                              <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-slate-400">{file.type.includes('image') ? <ImageIcon size={12} /> : file.name.endsWith('.pdf') ? <FileText size={12} /> : <FileIcon size={12} />}</div>
                              <div className="overflow-hidden"><p className="text-[10px] font-bold text-slate-700 truncate">{file.name}</p><p className="text-[8px] text-slate-400">{(file.size / 1024).toFixed(1)} KB</p></div>
                            </div>
                            <button type="button" onClick={() => removeFile(file.name)} className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><X size={12} /></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-sm font-bold text-slate-600 hover:text-slate-900 cursor-pointer">Cancel</button>
                <button disabled={isCreating} onClick={async () => {
                  if (!formData.name.trim()) return;
                  setIsCreating(true);
                  try {
                    await customersApi.create({ name: formData.name, industry: formData.industry, region: formData.region, contactName: '', contactEmail: '', accountTeam: [], notes: '' });
                    const refreshed = await customersApi.list();
                    setCustomers(refreshed as unknown as Customer[]);
                    setFormData({ name: '', tpid: '', region: 'LATAM', industry: '', files: [] });
                    setIsModalOpen(false);
                  } catch (err) {
                    console.error('Failed to create customer:', err);
                  } finally {
                    setIsCreating(false);
                  }
                }} className="px-8 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 cursor-pointer disabled:opacity-50">{isCreating ? 'Creating...' : 'Create Customer'}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search by name, TPID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-blue-500 rounded-xl text-sm transition-all outline-none" />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
            <Globe size={18} className="text-slate-400" />
            <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)} className="bg-transparent text-sm font-semibold text-slate-600 outline-none cursor-pointer"><option value="All">All Regions</option><option value="LATAM">LATAM</option><option value="North America">North America</option><option value="Europe">Europe</option></select>
          </div>
          <button className="p-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 text-slate-500 transition-all cursor-pointer"><Filter size={18} /></button>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <Link key={customer.id} href={`/customers/${customer.id}`} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer block">
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden border border-slate-100">
                <img src={customer.logoUrl} alt={customer.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className={cn("px-3 py-1.5 rounded-full text-xs font-bold border", MATURITY_COLORS[customer.maturityLevel])}>{customer.maturityLevel}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{customer.name}</h3>
            <p className="text-sm text-slate-500 font-medium mb-6">{customer.tpid}</p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600"><Globe size={16} className="text-slate-400" /><span>{customer.region} &bull; {customer.segment}</span></div>
              <div className="flex items-center gap-3 text-sm text-slate-600"><Briefcase size={16} className="text-slate-400" /><span>{customer.industry}</span></div>
              <div className="flex items-center gap-3 text-sm text-slate-600"><ClipboardList size={16} className="text-slate-400" /><span>{customer.assessmentsCount} Assessments</span></div>
            </div>
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex flex-col"><span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Last Activity</span><span className="text-xs font-semibold text-slate-600">{customer.lastActivity}</span></div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all"><ArrowUpRight size={16} /></div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-4"><Building2 size={32} /></div>
          <h3 className="text-lg font-bold text-slate-900">No customers found</h3>
          <p className="text-slate-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
