import clsx from 'clsx';
import type { SessionProgress } from '@/types';
import { IconCheck } from '@/components/ui/Icons';

const STATUS_STYLE: Record<string, { dot: string; text: string }> = {
  not_started: { dot: 'border-2 border-slate-300 bg-white', text: 'text-slate-400' },
  scheduled: { dot: 'border-2 border-ms-blue bg-ms-blue/10', text: 'text-ms-blue' },
  in_progress: { dot: 'border-2 border-ms-yellow bg-ms-yellow/10', text: 'text-ms-yellow' },
  completed: { dot: 'bg-ms-green text-white', text: 'text-ms-green' },
};

export default function SessionTracker({ sessions, currentSession }: { sessions: SessionProgress[]; currentSession: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card" role="region" aria-labelledby="session-tracker-heading">
      <h3 id="session-tracker-heading" className="mb-5 text-[15px] font-semibold text-slate-900">Assessment Progress</h3>
      <ol className="space-y-1" aria-label="Assessment session progress">
        {sessions.map((s, idx) => {
          const active = s.sessionId === currentSession;
          const style = STATUS_STYLE[s.status] || STATUS_STYLE.not_started;
          return (
            <li key={s.sessionId} className={clsx('flex items-start gap-4 rounded-lg px-4 py-3 transition-colors', active && 'bg-primary-50/50')}>
              <div className="flex flex-col items-center pt-0.5">
                <div className={clsx('flex h-6 w-6 items-center justify-center rounded-full', style.dot)}>
                  {s.status === 'completed' && <IconCheck className="h-3.5 w-3.5" />}
                </div>
                {idx < sessions.length - 1 && <div className="mt-1 h-5 w-px bg-slate-200" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className={clsx('text-[13px] font-medium', active ? 'text-primary-700' : 'text-slate-900')}>{s.name}</p>
                <p className="text-[12px] text-slate-400">{s.focus}</p>
                {s.scheduledDate && <p className="mt-0.5 text-[11px] text-slate-400">Scheduled: {new Date(s.scheduledDate).toLocaleDateString()}</p>}
              </div>
              <span className={clsx('whitespace-nowrap text-[12px] font-semibold capitalize', style.text)} aria-live="polite">
                {s.status.replace('_', ' ')}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
