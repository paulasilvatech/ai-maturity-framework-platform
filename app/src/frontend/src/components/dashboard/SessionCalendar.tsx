'use client';

interface UpcomingSession {
  assessmentId: string;
  customerName: string;
  sessionName: string;
  scheduledDate: string;
  status: string;
}

export function SessionCalendar({ sessions }: { sessions: UpcomingSession[] }) {
  if (sessions.length === 0) {
    return <p className="text-sm text-slate-500">No upcoming sessions.</p>;
  }

  return (
    <div className="space-y-2">
      {sessions.map((s, i) => (
        <div key={i} className="flex items-center gap-3 text-sm border-b border-slate-100 py-2">
          <div className="text-xs font-mono text-slate-500 w-24">
            {new Date(s.scheduledDate).toLocaleDateString()}
          </div>
          <div className="flex-1">
            <p className="font-medium text-slate-700">{s.sessionName}</p>
            <p className="text-xs text-slate-500">{s.customerName}</p>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded ${
            s.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
            s.status === 'in-progress' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
          }`}>
            {s.status}
          </span>
        </div>
      ))}
    </div>
  );
}
