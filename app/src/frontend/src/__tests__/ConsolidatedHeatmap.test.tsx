import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockGetAreas = vi.fn().mockResolvedValue([]);
const mockGetScores = vi.fn().mockResolvedValue({ pillarScores: [], overallScore: 0, overallLevel: 'L0' });

vi.mock('@/lib/api', () => ({
  consolidated: {
    getAreas: (...args: any[]) => mockGetAreas(...args),
    getScores: (...args: any[]) => mockGetScores(...args),
  },
}));

import { ConsolidatedHeatmap } from '@/components/assessment/ConsolidatedHeatmap';

describe('ConsolidatedHeatmap', () => {
  beforeEach(() => {
    mockGetAreas.mockReset().mockResolvedValue([]);
    mockGetScores.mockReset().mockResolvedValue({ pillarScores: [], overallScore: 0, overallLevel: 'L0' });
  });

  it('renders multi-area message when less than 2 areas', async () => {
    render(<ConsolidatedHeatmap engagementId="test" />);
    expect(await screen.findByText(/Multi-Area View/i)).toBeInTheDocument();
  });

  it('shows message about needing 2+ areas with 0 areas', async () => {
    render(<ConsolidatedHeatmap engagementId="test" />);
    expect(await screen.findByText(/are no areas/i)).toBeInTheDocument();
  });

  it('shows message about 1 area when exactly one area exists', async () => {
    mockGetAreas.mockResolvedValue([{ id: 'a1', scopeName: 'Area 1', totalDevelopers: 10, overallScore: 2.5, overallLevel: 'L2' }]);
    render(<ConsolidatedHeatmap engagementId="test" />);
    expect(await screen.findByText(/is 1 area/i)).toBeInTheDocument();
  });

  it('renders the heatmap table when 2+ areas exist', async () => {
    mockGetAreas.mockResolvedValue([
      { id: 'a1', scopeName: 'Backend Team', totalDevelopers: 15, overallScore: 2.5, overallLevel: 'L2' },
      { id: 'a2', scopeName: 'Frontend Team', totalDevelopers: 10, overallScore: 3.0, overallLevel: 'L3' },
    ]);
    mockGetScores.mockResolvedValue({
      pillarScores: [
        { pillar: 1, name: 'P1', score: 2.5, level: 'L2', capabilities: [{ id: 'C1', name: 'AI Coding', score: 2.5, level: 'L2' }] },
      ],
      overallScore: 2.75,
      overallLevel: 'L2',
    });

    render(<ConsolidatedHeatmap engagementId="eng-1" />);
    expect(await screen.findByText('Cross-Area Heatmap')).toBeInTheDocument();
    expect(screen.getByText('Backend Team')).toBeInTheDocument();
    expect(screen.getByText('Frontend Team')).toBeInTheDocument();
  });

  it('displays developer count per area', async () => {
    mockGetAreas.mockResolvedValue([
      { id: 'a1', scopeName: 'Team A', totalDevelopers: 15, overallScore: 2.0, overallLevel: 'L2' },
      { id: 'a2', scopeName: 'Team B', totalDevelopers: 20, overallScore: 3.0, overallLevel: 'L3' },
    ]);
    mockGetScores.mockResolvedValue({ pillarScores: [], overallScore: 2.5, overallLevel: 'L2' });

    render(<ConsolidatedHeatmap engagementId="eng-1" />);
    expect(await screen.findByText('15 devs')).toBeInTheDocument();
    expect(screen.getByText('20 devs')).toBeInTheDocument();
  });

  it('shows loading state initially', () => {
    render(<ConsolidatedHeatmap engagementId="test" />);
    expect(screen.getByText(/Loading consolidated view/i)).toBeInTheDocument();
  });

  it('displays error state when API fails', async () => {
    mockGetAreas.mockRejectedValue(new Error('Network error'));

    render(<ConsolidatedHeatmap engagementId="test" />);
    expect(await screen.findByText('Network error')).toBeInTheDocument();
  });
});
