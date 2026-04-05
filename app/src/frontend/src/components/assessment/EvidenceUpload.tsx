'use client';
import { useState } from 'react';
import { Upload, Link, FileText, X } from 'lucide-react';
import { evidence as evidenceApi } from '@/lib/api';

interface EvidenceItem {
  id: string;
  type: 'file' | 'link' | 'text';
  name: string;
  url?: string;
}

export function EvidenceUpload({
  assessmentId,
  questionId,
  existingEvidence = [],
  onUpload,
}: {
  assessmentId: string;
  questionId: string;
  existingEvidence?: EvidenceItem[];
  onUpload?: () => void;
}) {
  const [evidence, setEvidence] = useState<EvidenceItem[]>(existingEvidence);
  const [linkUrl, setLinkUrl] = useState('');
  const [textNote, setTextNote] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) { alert('File too large (max 25MB)'); return; }
    if (evidence.filter(ev => ev.type === 'file').length >= 5) { alert('Max 5 files per question'); return; }
    setUploading(true);
    try {
      await evidenceApi.uploadFile(assessmentId, questionId, file);
      setEvidence(prev => [...prev, { id: Date.now().toString(), type: 'file', name: file.name }]);
    } catch (err) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
    onUpload?.();
  };

  const handleAddLink = () => {
    if (!linkUrl.trim()) return;
    setEvidence(prev => [...prev, { id: Date.now().toString(), type: 'link', name: linkUrl, url: linkUrl }]);
    setLinkUrl('');
  };

  return (
    <div className="space-y-3 border border-slate-200 rounded-lg p-4 bg-white" role="region" aria-labelledby={`evidence-heading-${questionId}`}>
      <h4 id={`evidence-heading-${questionId}`} className="text-sm font-semibold text-slate-700 flex items-center gap-2">
        <FileText className="w-4 h-4" aria-hidden="true" /> Evidence
      </h4>

      {evidence.map(item => (
        <div key={item.id} className="flex items-center gap-2 text-sm bg-slate-50 rounded px-3 py-2">
          {item.type === 'file' ? <Upload className="w-3 h-3" aria-hidden="true" /> : <Link className="w-3 h-3" aria-hidden="true" />}
          <span className="flex-1 truncate">{item.name}</span>
          <button onClick={() => setEvidence(prev => prev.filter(ev => ev.id !== item.id))} aria-label={`Remove ${item.name}`} className="text-slate-400 hover:text-red-500 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded">
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      ))}

      <div className="flex gap-2" aria-live="assertive">
        <label className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 rounded cursor-pointer hover:bg-blue-100 focus-within:ring-2 focus-within:ring-blue-500">
          <Upload className="w-3 h-3" aria-hidden="true" /> {uploading ? 'Uploading...' : 'Upload File'}
          <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} aria-label="Upload evidence file" />
        </label>
        <div className="flex-1 flex gap-1">
          <input type="text" value={linkUrl} onChange={e => setLinkUrl(e.target.value)} placeholder="Add link URL..." aria-label="Evidence link URL"
            className="flex-1 px-2 py-1 text-xs border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none" onKeyDown={e => e.key === 'Enter' && handleAddLink()} />
          <button onClick={handleAddLink} aria-label="Add link" className="px-2 py-1 text-xs bg-slate-100 rounded hover:bg-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none">Add</button>
        </div>
      </div>
    </div>
  );
}
