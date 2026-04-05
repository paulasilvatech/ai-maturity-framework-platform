'use client';

interface AssessmentCard {
  id: string;
  customerName: string;
  status: string;
  overallScore?: number;
  updatedAt: string;
}

const STATUS_COLUMNS = ['draft', 'in_progress', 'review', 'completed'];
const STATUS_LABELS: Record<string, string> = {
  draft: 'Draft',
  in_progress: 'In Progress',
  review: 'Review',
  completed: 'Completed',
};
const STATUS_COLORS: Record<string, string> = {
  draft: 'bg-slate-100',
  in_progress: 'bg-blue-50',
  review: 'bg-amber-50',
  completed: 'bg-green-50',
};

export function PipelineKanban({ assessments }: { assessments: AssessmentCard[] }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {STATUS_COLUMNS.map(status => {
        const cards = assessments.filter(a => a.status === status);
        return (
          <div key={status} className={`rounded-lg p-3 ${STATUS_COLORS[status]}`}>
            <h3 className="text-xs font-semibold text-slate-600 uppercase mb-2">
              {STATUS_LABELS[status]} ({cards.length})
            </h3>
            <div className="space-y-2">
              {cards.map(card => (
                <div key={card.id} className="bg-white rounded-md shadow-sm p-3 text-sm">
                  <p className="font-medium text-slate-800">{card.customerName}</p>
                  {card.overallScore != null && (
                    <p className="text-xs text-slate-500 mt-1">Score: {card.overallScore.toFixed(1)}</p>
                  )}
                </div>
              ))}
              {cards.length === 0 && <p className="text-xs text-slate-400 italic">No assessments</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
