import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockGetMappings = vi.fn().mockResolvedValue([]);

vi.mock('@/lib/api', () => ({
  odm: { getMappings: (...args: any[]) => mockGetMappings(...args) },
}));

import { OdmMetricsPanel } from '@/components/assessment/OdmMetricsPanel';

describe('OdmMetricsPanel', () => {
  beforeEach(() => {
    mockGetMappings.mockReset().mockResolvedValue([]);
  });

  it('renders empty state when no mappings', async () => {
    render(<OdmMetricsPanel assessmentId="test" />);
    expect(await screen.findByText(/Outcome-Driven Metrics/i)).toBeInTheDocument();
  });

  it('shows no ODM mappings message when empty', async () => {
    render(<OdmMetricsPanel assessmentId="test" />);
    expect(await screen.findByText(/No ODM mappings configured yet/)).toBeInTheDocument();
  });

  it('renders mappings passed directly via props', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'operational', metricName: 'Deploy Frequency', businessOutcome: 'Faster time to market', unit: 'count/week' },
      { capabilityId: 'C1', metricType: 'business', metricName: 'Revenue Impact', businessOutcome: 'Revenue growth', unit: 'USD' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('Deploy Frequency')).toBeInTheDocument();
    expect(screen.getByText('Revenue Impact')).toBeInTheDocument();
  });

  it('displays metric type badges', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'operational', metricName: 'Build Time', businessOutcome: '', unit: 'minutes' },
      { capabilityId: 'C1', metricType: 'business', metricName: 'Customer Satisfaction', businessOutcome: 'NPS', unit: 'score' },
      { capabilityId: 'C2', metricType: 'leading', metricName: 'Code Coverage', businessOutcome: 'Quality', unit: '%' },
      { capabilityId: 'C2', metricType: 'lagging', metricName: 'Defect Count', businessOutcome: 'Cost', unit: 'count' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('Operational')).toBeInTheDocument();
    expect(screen.getByText('Business')).toBeInTheDocument();
    expect(screen.getByText('Leading')).toBeInTheDocument();
    expect(screen.getByText('Lagging')).toBeInTheDocument();
  });

  it('groups mappings by capability', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'operational', metricName: 'Metric A', businessOutcome: '', unit: '' },
      { capabilityId: 'C2', metricType: 'business', metricName: 'Metric B', businessOutcome: '', unit: '' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('C1')).toBeInTheDocument();
    expect(screen.getByText('C2')).toBeInTheDocument();
  });

  it('displays business outcome text', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'business', metricName: 'Revenue', businessOutcome: 'Increase annual revenue by 10%', unit: 'USD' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('Increase annual revenue by 10%')).toBeInTheDocument();
  });

  it('displays unit for each metric', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'operational', metricName: 'Speed', businessOutcome: '', unit: 'ms' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('(ms)')).toBeInTheDocument();
  });

  it('renders without assessmentId when mappings are provided directly', () => {
    const mappings = [
      { capabilityId: 'C1', metricType: 'leading', metricName: 'Test Coverage', businessOutcome: 'Quality', unit: '%' },
    ];
    render(<OdmMetricsPanel mappings={mappings} />);
    expect(screen.getByText('Test Coverage')).toBeInTheDocument();
    expect(mockGetMappings).not.toHaveBeenCalled();
  });
});
