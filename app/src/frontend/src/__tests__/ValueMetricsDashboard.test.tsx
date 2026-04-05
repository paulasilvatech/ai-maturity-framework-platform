import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockValueMetricsList = vi.fn().mockResolvedValue([]);

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  BarChart: ({ children }: any) => <div>{children}</div>,
  Bar: () => null, XAxis: () => null, YAxis: () => null,
  CartesianGrid: () => null, Tooltip: () => null, Cell: () => null,
}));

vi.mock('@/lib/api', () => ({
  valueMetrics: { list: (...args: any[]) => mockValueMetricsList(...args) },
}));

import { ValueMetricsDashboard } from '@/components/assessment/ValueMetricsDashboard';

describe('ValueMetricsDashboard', () => {
  beforeEach(() => {
    mockValueMetricsList.mockReset().mockResolvedValue([]);
  });

  it('renders empty state when no metrics', async () => {
    render(<ValueMetricsDashboard assessmentId="test" />);
    expect(await screen.findByText(/C-Suite Value Metrics/i)).toBeInTheDocument();
  });

  it('shows loading initially', () => {
    render(<ValueMetricsDashboard assessmentId="test" />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it('displays reduce cost and grow revenue categories', async () => {
    mockValueMetricsList.mockResolvedValue([
      { id: 'v1', metricCategory: 'reduce_cost', metricName: 'Bug Fix Time', metricValue: 30, metricUnit: '%', timeSavedHoursWeekly: 5, valueCreatedHoursWeekly: 3 },
      { id: 'v2', metricCategory: 'grow_revenue', metricName: 'Feature Velocity', metricValue: 50, metricUnit: '%', timeSavedHoursWeekly: null, valueCreatedHoursWeekly: null },
    ]);

    render(<ValueMetricsDashboard assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Reduce Cost')).toBeInTheDocument();
      expect(screen.getByText('Grow Revenue')).toBeInTheDocument();
    });
  });

  it('shows productivity paradox warning when ratio is low', async () => {
    mockValueMetricsList.mockResolvedValue([
      { id: 'v1', metricCategory: 'reduce_cost', metricName: 'Deploy Speed', metricValue: 20, metricUnit: '%', timeSavedHoursWeekly: 10, valueCreatedHoursWeekly: 2 },
    ]);

    render(<ValueMetricsDashboard assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText(/Productivity Paradox Detected/i)).toBeInTheDocument();
    });
  });

  it('displays metric count per category', async () => {
    mockValueMetricsList.mockResolvedValue([
      { id: 'v1', metricCategory: 'reduce_cost', metricName: 'M1', metricValue: 10, metricUnit: '%', timeSavedHoursWeekly: null, valueCreatedHoursWeekly: null },
      { id: 'v2', metricCategory: 'reduce_cost', metricName: 'M2', metricValue: 20, metricUnit: '%', timeSavedHoursWeekly: null, valueCreatedHoursWeekly: null },
      { id: 'v3', metricCategory: 'grow_revenue', metricName: 'M3', metricValue: 30, metricUnit: '%', timeSavedHoursWeekly: null, valueCreatedHoursWeekly: null },
    ]);

    render(<ValueMetricsDashboard assessmentId="test" />);
    await waitFor(() => {
      // 2 reduce_cost, 1 grow_revenue
      const twos = screen.getAllByText('2');
      expect(twos.length).toBeGreaterThan(0);
    });
  });

  it('shows time saved and value created bar when data exists', async () => {
    mockValueMetricsList.mockResolvedValue([
      { id: 'v1', metricCategory: 'reduce_cost', metricName: 'Speed', metricValue: 40, metricUnit: '%', timeSavedHoursWeekly: 8, valueCreatedHoursWeekly: 6 },
    ]);

    render(<ValueMetricsDashboard assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText(/Time Saved vs Value Created/i)).toBeInTheDocument();
      expect(screen.getByText(/8.0 hrs saved/)).toBeInTheDocument();
    });
  });

  it('handles error state', async () => {
    mockValueMetricsList.mockRejectedValue(new Error('Metrics error'));

    render(<ValueMetricsDashboard assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Metrics error')).toBeInTheDocument();
    });
  });
});
