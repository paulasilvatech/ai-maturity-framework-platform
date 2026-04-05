import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockList = vi.fn().mockResolvedValue([]);

vi.mock('@/lib/api', () => ({
  businessCases: { list: (...args: any[]) => mockList(...args) },
}));

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  PieChart: ({ children }: any) => <div>{children}</div>,
  Pie: () => null, Cell: () => null, Tooltip: () => null,
}));

import { BusinessCaseCards } from '@/components/assessment/BusinessCaseCards';

describe('BusinessCaseCards', () => {
  beforeEach(() => {
    mockList.mockReset().mockResolvedValue([]);
  });

  it('renders empty state', async () => {
    render(<BusinessCaseCards assessmentId="test" />);
    expect(await screen.findByText(/Business Case Classification/i)).toBeInTheDocument();
  });

  it('shows loading initially', () => {
    render(<BusinessCaseCards assessmentId="test" />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('displays defend classification cards', async () => {
    mockList.mockResolvedValue([
      { id: 'bc1', assessmentId: 'test', strategyId: 'S1', caseType: 'defend', estimatedRoi: '500/worker', rationale: 'Cost savings', classifiedBy: 'admin', classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Defend')).toBeInTheDocument();
    });
    expect(screen.getByText(/ROE ~\$500\/worker/)).toBeInTheDocument();
  });

  it('displays extend classification cards', async () => {
    mockList.mockResolvedValue([
      { id: 'bc2', assessmentId: 'test', strategyId: 'S2', caseType: 'extend', estimatedRoi: null, rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Extend')).toBeInTheDocument();
    });
  });

  it('displays upend classification cards', async () => {
    mockList.mockResolvedValue([
      { id: 'bc3', assessmentId: 'test', strategyId: 'S3', caseType: 'upend', estimatedRoi: null, rationale: 'Strategic bet', classifiedBy: null, classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Upend')).toBeInTheDocument();
    });
    expect(screen.getByText('Strategic bet')).toBeInTheDocument();
  });

  it('shows portfolio imbalance warning when defend > 50%', async () => {
    mockList.mockResolvedValue([
      { id: 'bc1', assessmentId: 'test', strategyId: 'S1', caseType: 'defend', estimatedRoi: null, rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
      { id: 'bc2', assessmentId: 'test', strategyId: 'S2', caseType: 'defend', estimatedRoi: null, rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
      { id: 'bc3', assessmentId: 'test', strategyId: 'S3', caseType: 'extend', estimatedRoi: null, rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText(/Portfolio Imbalance Detected/i)).toBeInTheDocument();
    });
  });

  it('displays ROI when provided', async () => {
    mockList.mockResolvedValue([
      { id: 'bc1', assessmentId: 'test', strategyId: 'S1', caseType: 'extend', estimatedRoi: '134%', rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('ROI: 134%')).toBeInTheDocument();
    });
  });

  it('shows strategy name from strategies prop', async () => {
    mockList.mockResolvedValue([
      { id: 'bc1', assessmentId: 'test', strategyId: 'S1', caseType: 'defend', estimatedRoi: null, rationale: null, classifiedBy: null, classifiedAt: '2026-01-01' },
    ]);

    render(<BusinessCaseCards assessmentId="test" strategies={[{ id: 'S1', name: 'Code Velocity' }]} />);
    await waitFor(() => {
      expect(screen.getByText('Code Velocity')).toBeInTheDocument();
    });
  });

  it('displays error state when API fails', async () => {
    mockList.mockRejectedValue(new Error('Load failed'));

    render(<BusinessCaseCards assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Load failed')).toBeInTheDocument();
    });
  });
});
