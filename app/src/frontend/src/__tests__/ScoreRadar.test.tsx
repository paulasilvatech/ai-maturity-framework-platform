import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  RadarChart: ({ children }: any) => <div>{children}</div>,
  Radar: () => null, PolarGrid: () => null, PolarAngleAxis: () => null,
  PolarRadiusAxis: () => null, Tooltip: () => null,
}));

import ScoreRadar from '@/components/assessment/ScoreRadar';

describe('ScoreRadar', () => {
  it('renders without crashing', () => {
    const scores = [
      { pillar: 1, name: 'P1', score: 3.0, level: 'L3', capabilities: [], completionPct: 100 },
    ];
    const { container } = render(<ScoreRadar pillarScores={scores as any} />);
    expect(container).toBeTruthy();
  });

  it('displays empty state when no capabilities exist', () => {
    const scores = [
      { pillar: 1, name: 'P1', score: 0, level: 'L0', capabilities: [], completionPct: 0 },
    ];
    render(<ScoreRadar pillarScores={scores as any} />);
    expect(screen.getByText('No scores available yet')).toBeInTheDocument();
  });

  it('renders chart title when capabilities have scores', () => {
    const scores = [
      {
        pillar: 1, name: 'Developer Productivity', score: 3.0, level: 'L3',
        capabilities: [
          { id: 'C1', name: 'AI Coding', weight: 3, score: 3.0, level: 'L3', completionPct: 100, questions: [] },
          { id: 'C2', name: 'Testing', weight: 2, score: 2.5, level: 'L2', completionPct: 80, questions: [] },
        ],
        completionPct: 90,
      },
    ];
    render(<ScoreRadar pillarScores={scores as any} />);
    expect(screen.getByText('Capability Score Radar')).toBeInTheDocument();
  });

  it('handles multiple pillars with capabilities', () => {
    const scores = [
      {
        pillar: 1, name: 'P1', score: 3.0, level: 'L3',
        capabilities: [{ id: 'C1', name: 'AI Coding', weight: 3, score: 3.0, level: 'L3', completionPct: 100, questions: [] }],
        completionPct: 100,
      },
      {
        pillar: 2, name: 'P2', score: 2.0, level: 'L2',
        capabilities: [{ id: 'C4', name: 'AI Quality', weight: 2, score: 2.0, level: 'L2', completionPct: 80, questions: [] }],
        completionPct: 80,
      },
    ];
    render(<ScoreRadar pillarScores={scores as any} />);
    expect(screen.getByText('Capability Score Radar')).toBeInTheDocument();
  });

  it('renders empty state with an empty pillarScores array', () => {
    render(<ScoreRadar pillarScores={[]} />);
    expect(screen.getByText('No scores available yet')).toBeInTheDocument();
  });
});
