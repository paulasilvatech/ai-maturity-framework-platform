import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  RadarChart: ({ children }: any) => <div>{children}</div>,
  Radar: () => null, PolarGrid: () => null, PolarAngleAxis: () => null,
  PolarRadiusAxis: () => null, Legend: () => null, Tooltip: () => null,
}));

const mockGet = vi.fn().mockResolvedValue([]);

vi.mock('@/lib/api', () => ({
  comparison: { get: (...args: any[]) => mockGet(...args) },
}));

import { AssessmentComparison } from '@/components/assessment/AssessmentComparison';

describe('AssessmentComparison', () => {
  beforeEach(() => {
    mockGet.mockReset().mockResolvedValue([]);
  });

  it('renders empty state', async () => {
    render(<AssessmentComparison baselineId="b1" retestId="r1" />);
    expect(await screen.findByText(/No Comparison Data/i)).toBeInTheDocument();
  });

  it('shows loading state initially', () => {
    render(<AssessmentComparison baselineId="b1" retestId="r1" />);
    expect(screen.getByText(/Loading comparison/i)).toBeInTheDocument();
  });

  it('displays comparison data with improved capabilities', async () => {
    mockGet.mockResolvedValue([
      { capabilityId: 'C1', baselineScore: 1.5, retestScore: 3.0, delta: 1.5, timeElapsedMonths: 6, improvementRate: 0.25, regressed: false },
      { capabilityId: 'C2', baselineScore: 2.0, retestScore: 2.5, delta: 0.5, timeElapsedMonths: 6, improvementRate: 0.08, regressed: false },
      { capabilityId: 'C3', baselineScore: 3.0, retestScore: 2.0, delta: -1.0, timeElapsedMonths: 6, improvementRate: -0.16, regressed: true },
    ]);

    render(<AssessmentComparison baselineId="b1" retestId="r1" />);

    await waitFor(() => {
      expect(screen.getByText('Capability Deltas')).toBeInTheDocument();
    });

    // Summary cards
    expect(screen.getByText('Improved')).toBeInTheDocument();
    expect(screen.getByText('Regressed')).toBeInTheDocument();
    expect(screen.getByText('Unchanged')).toBeInTheDocument();
    expect(screen.getByText('Avg Delta')).toBeInTheDocument();
  });

  it('shows correct improved/regressed/unchanged counts', async () => {
    mockGet.mockResolvedValue([
      { capabilityId: 'C1', baselineScore: 1.0, retestScore: 3.0, delta: 2.0, timeElapsedMonths: 3, improvementRate: 0.66, regressed: false },
      { capabilityId: 'C2', baselineScore: 2.0, retestScore: 2.0, delta: 0, timeElapsedMonths: 3, improvementRate: 0, regressed: false },
    ]);

    render(<AssessmentComparison baselineId="b1" retestId="r1" />);

    await waitFor(() => {
      expect(screen.getByText('Capability Deltas')).toBeInTheDocument();
    });

    // 1 improved, 0 regressed, 1 unchanged
    const summaryCards = screen.getAllByText('1');
    expect(summaryCards.length).toBeGreaterThanOrEqual(2);
  });

  it('displays error state on API failure', async () => {
    mockGet.mockRejectedValue(new Error('API failure'));

    render(<AssessmentComparison baselineId="b1" retestId="r1" />);
    expect(await screen.findByText('API failure')).toBeInTheDocument();
  });

  it('renders empty state message for missing scores', async () => {
    render(<AssessmentComparison baselineId="b1" retestId="r1" />);
    expect(await screen.findByText(/Both baseline and re-assessment must have scores/i)).toBeInTheDocument();
  });
});
