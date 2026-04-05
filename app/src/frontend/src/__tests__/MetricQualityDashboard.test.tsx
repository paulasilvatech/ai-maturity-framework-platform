import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockQualityList = vi.fn().mockResolvedValue([
  { id: '1', metricId: 'M1', metricName: 'Deployment Frequency', measurability: 5, correlation: 4, actionability: 5, cadence: 4, overallQuality: 4.5, flagged: false, recommendation: null },
  { id: '2', metricId: 'M2', metricName: 'Defect Rate', measurability: 2, correlation: 2, actionability: 1, cadence: 3, overallQuality: 2.0, flagged: true, recommendation: 'Replace with defect escape rate' },
]);

vi.mock('@/lib/api', () => ({
  metricQuality: { list: (...args: any[]) => mockQualityList(...args) },
}));

import { MetricQualityDashboard } from '@/components/assessment/MetricQualityDashboard';

describe('MetricQualityDashboard', () => {
  beforeEach(() => {
    mockQualityList.mockReset().mockResolvedValue([
      { id: '1', metricId: 'M1', metricName: 'Deployment Frequency', measurability: 5, correlation: 4, actionability: 5, cadence: 4, overallQuality: 4.5, flagged: false, recommendation: null },
      { id: '2', metricId: 'M2', metricName: 'Defect Rate', measurability: 2, correlation: 2, actionability: 1, cadence: 3, overallQuality: 2.0, flagged: true, recommendation: 'Replace with defect escape rate' },
    ]);
  });

  it('renders metrics after loading', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      const freq = screen.queryAllByText(/Deployment Frequency/);
      expect(freq.length).toBeGreaterThan(0);
    }, { timeout: 3000 });
  });

  it('shows flagged metrics section', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText(/Flagged Metrics/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('shows metric count', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      const totalMetrics = screen.getAllByText('2');
      expect(totalMetrics.length).toBeGreaterThan(0);
    }, { timeout: 3000 });
  });

  it('displays recommendation for flagged metrics', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText('Replace with defect escape rate')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('displays quality dimension scores', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      const scores = screen.getAllByText(/\/5/);
      expect(scores.length).toBeGreaterThan(0);
    }, { timeout: 3000 });
  });

  it('shows passing and flagged counts in summary cards', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText('Passing')).toBeInTheDocument();
      expect(screen.getByText('Flagged')).toBeInTheDocument();
      expect(screen.getByText('Avg Quality')).toBeInTheDocument();
      expect(screen.getByText('Total Metrics')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('shows sweet spot warning when below 10 metrics', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      // 2 metrics is below the 10-18 sweet spot
      expect(screen.getByText(/Gartner recommends 10-18 metrics/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('renders empty state when no metrics exist', async () => {
    mockQualityList.mockResolvedValue([]);

    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText('Metric Quality Scoring')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('displays All Metric Scores table', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText('All Metric Scores')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('shows column headers in metrics table', async () => {
    render(<MetricQualityDashboard assessmentId="test-1" />);
    await waitFor(() => {
      expect(screen.getByText('Measurability')).toBeInTheDocument();
      expect(screen.getByText('Correlation')).toBeInTheDocument();
      expect(screen.getByText('Actionability')).toBeInTheDocument();
      expect(screen.getByText('Cadence')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
