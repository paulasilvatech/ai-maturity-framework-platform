'use client';

import { useState } from 'react';

interface Question {
  id: string;
  question: string;
  weight: number;
  unit: string;
  kpi: string;
  evidence: string;
  levels: Record<string, { threshold: string; description: string }>;
}

interface Props {
  capability: { id: string; name: string; weight: number; questions: Question[] };
  existingResponses: Record<string, { value: string | number | boolean; notes: string }>;
  onSubmit: (responses: Array<{ capabilityId: string; questionId: string; value: string | number | boolean; notes: string }>) => void;
}

export default function CapabilityForm({ capability, existingResponses, onSubmit }: Props) {
  const [values, setValues] = useState<Record<string, { value: string; notes: string }>>(() => {
    const init: Record<string, { value: string; notes: string }> = {};
    capability.questions.forEach((q) => {
      const existing = existingResponses[q.id];
      init[q.id] = { value: existing ? String(existing.value) : '', notes: existing?.notes || '' };
    });
    return init;
  });
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleSubmit = () => {
    const responses = capability.questions
      .filter((q) => values[q.id]?.value !== '')
      .map((q) => ({ capabilityId: capability.id, questionId: q.id, value: parseValue(values[q.id].value, q.unit), notes: values[q.id].notes }));
    onSubmit(responses);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-card" role="region" aria-labelledby={`capability-form-heading-${capability.id}`}>
      <div className="border-b border-slate-100 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{capability.id}</p>
            <h3 id={`capability-form-heading-${capability.id}`} className="text-[15px] font-semibold text-slate-900">{capability.name}</h3>
          </div>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[12px] font-medium text-slate-500">Weight: {capability.weight}</span>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {capability.questions.map((q) => (
          <fieldset key={q.id} className="px-6 py-4 border-none p-0 m-0">
            <div className="mb-2 flex items-start justify-between gap-3">
              <legend className="text-[13px] font-medium text-slate-800">{q.question}</legend>
              <button type="button" onClick={() => setExpanded(expanded === q.id ? null : q.id)} aria-expanded={expanded === q.id} aria-controls={`criteria-${q.id}`} className="shrink-0 text-[12px] font-medium text-primary-500 hover:text-primary-600 focus:ring-2 focus:ring-blue-500 focus:outline-none rounded">
                {expanded === q.id ? 'Hide criteria' : 'Show criteria'}
              </button>
            </div>

            <div className="mb-2.5 flex flex-wrap gap-3 text-[11px] text-slate-400">
              <span>Unit: {q.unit}</span><span>Weight: {q.weight}</span><span>KPI: {q.kpi}</span>
            </div>

            {expanded === q.id && (
              <div id={`criteria-${q.id}`} className="mb-3 rounded-lg bg-slate-50 p-4">
                <p className="mb-2 text-[12px] font-medium text-slate-500">Evidence: {q.evidence}</p>
                <div className="space-y-1">
                  {Object.entries(q.levels).map(([lvl, def]) => (
                    <div key={lvl} className="flex gap-2 text-[12px]">
                      <span className="w-7 font-mono font-semibold text-slate-600">{lvl}</span>
                      <span className="text-slate-500">{def.threshold} — {def.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <input
                type="text"
                aria-label={`Value for: ${q.question}`}
                placeholder={q.unit === 'percentage' ? 'e.g. 75' : q.unit === 'boolean' ? 'yes / no' : 'Enter value'}
                value={values[q.id]?.value || ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [q.id]: { ...prev[q.id], value: e.target.value } }))}
                className="w-40 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
              <input
                type="text"
                aria-label={`Notes for: ${q.question}`}
                placeholder="Notes (optional)"
                value={values[q.id]?.notes || ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [q.id]: { ...prev[q.id], notes: e.target.value } }))}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </fieldset>
        ))}
      </div>

      <div className="border-t border-slate-100 px-6 py-4">
        <button type="button" onClick={handleSubmit} className="rounded-lg bg-primary-500 px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm hover:bg-primary-600 focus:ring-2 focus:ring-blue-500 focus:outline-none">
          Save Responses
        </button>
      </div>
    </div>
  );
}

function parseValue(raw: string, unit: string): string | number | boolean {
  if (unit === 'boolean') return raw.toLowerCase() === 'yes' || raw.toLowerCase() === 'true';
  if (unit === 'percentage' || unit === 'count' || unit === 'scale') { const num = parseFloat(raw); return isNaN(num) ? raw : num; }
  return raw;
}
