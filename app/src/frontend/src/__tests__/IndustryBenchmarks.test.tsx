import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockBenchmarksList = vi.fn().mockResolvedValue([]);

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  BarChart: ({ children }: any) => <div>{children}</div>,
  Bar: () => null, XAxis: () => null, YAxis: () => null,
  CartesianGrid: () => null, Tooltip: () => null, ReferenceLine: () => null,
}));

vi.mock('@/lib/api', () => ({
  benchmarks: { list: (...args: any[]) => mockBenchmarksList(...args) },
}));

import { IndustryBenchmarks } from '@/components/assessment/IndustryBenchmarks';

describe('IndustryBenchmarks', () => {
  beforeEach(() => {
    mockBenchmarksList.mockReset().mockResolvedValue([]);
  });

  it('renders empty state', async () => {
    render(<IndustryBenchmarks />);
    expect(await screen.findByText(/Industry Benchmarks/i)).toBeInTheDocument();
  });

  it('accepts customerIndustry prop', () => {
    render(<IndustryBenchmarks customerIndustry="Technology" />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('shows no benchmark data message when empty', async () => {
    render(<IndustryBenchmarks />);
    expect(await screen.findByText(/No benchmark data available/i)).toBeInTheDocument();
  });

  it('displays benchmark data when available', async () => {
    mockBenchmarksList.mockResolvedValue([
      { id: 'b1', metricName: 'Deployment Frequency', industry: 'Technology', percentile25: 20, percentile50: 50, percentile75: 80, source: 'DORA', sourceYear: 2025 },
    ]);

    render(<IndustryBenchmarks customerIndustry="Technology" />);
    await waitFor(() => {
      expect(screen.getByText('Deployment Frequency')).toBeInTheDocument();
    });
    expect(screen.getByText('Technology')).toBeInTheDocument();
  });

  it('displays benchmark table with percentiles', async () => {
    mockBenchmarksList.mockResolvedValue([
      { id: 'b1', metricName: 'Lead Time', industry: null, percentile25: 15, percentile50: 40, percentile75: 70, source: 'Gartner', sourceYear: 2024 },
    ]);

    render(<IndustryBenchmarks />);
    await waitFor(() => {
      expect(screen.getByText('Lead Time')).toBeInTheDocument();
    });
    expect(screen.getByText('15%')).toBeInTheDocument();
    expect(screen.getByText('40%')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
  });

  it('shows source and year in the table', async () => {
    mockBenchmarksList.mockResolvedValue([
      { id: 'b1', metricName: 'MTTR', industry: null, percentile25: 10, percentile50: 30, percentile75: 60, source: 'IDC', sourceYear: 2025 },
    ]);

    render(<IndustryBenchmarks />);
    await waitFor(() => {
      expect(screen.getByText(/IDC \(2025\)/)).toBeInTheDocument();
    });
  });

  it('displays error state on API failure', async () => {
    mockBenchmarksList.mockRejectedValue(new Error('Benchmark load error'));

    render(<IndustryBenchmarks />);
    await waitFor(() => {
      expect(screen.getByText('Benchmark load error')).toBeInTheDocument();
    });
  });
});
