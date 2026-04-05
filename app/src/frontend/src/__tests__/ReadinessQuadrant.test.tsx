import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReadinessQuadrant } from '@/components/assessment/ReadinessQuadrant';

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  ScatterChart: ({ children }: any) => <div>{children}</div>,
  Scatter: () => null, XAxis: () => null, YAxis: () => null,
  CartesianGrid: () => null, ReferenceLine: () => null,
  Tooltip: () => null, Label: () => null, Cell: () => null,
}));

describe('ReadinessQuadrant', () => {
  it('renders with ideal quadrant', () => {
    render(<ReadinessQuadrant aiReadiness={3.5} humanReadiness={3.0} quadrant="ideal" />);
    expect(screen.getByText(/AI Readiness/)).toBeInTheDocument();
    expect(screen.getByText('YOU')).toBeInTheDocument();
  });

  it('renders quadrant labels', () => {
    render(<ReadinessQuadrant aiReadiness={0.5} humanReadiness={0.5} quadrant="starting" />);
    const labels = screen.getAllByText(/Starting|Ideal|Tech-First|People-First/);
    expect(labels.length).toBeGreaterThanOrEqual(4);
  });

  it('highlights the active quadrant', () => {
    render(<ReadinessQuadrant aiReadiness={3.0} humanReadiness={1.0} quadrant="tech_first" />);
    const youLabels = screen.getAllByText('YOU');
    expect(youLabels.length).toBeGreaterThan(0);
  });

  it('shows strategy for starting quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={1.0} humanReadiness={1.0} quadrant="starting" />);
    expect(container.textContent).toContain('Begin with Defend cases');
  });

  it('shows strategy for ideal quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={3.5} humanReadiness={3.5} quadrant="ideal" />);
    expect(container.textContent).toContain('Scale AI initiatives');
  });

  it('shows strategy for tech_first quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={3.0} humanReadiness={1.0} quadrant="tech_first" />);
    expect(container.textContent).toContain('change management');
  });

  it('shows strategy for people_first quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={1.0} humanReadiness={3.0} quadrant="people_first" />);
    expect(container.textContent).toContain('Accelerate technical infrastructure');
  });

  it('displays percentages for each quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={2.0} humanReadiness={2.0} quadrant="starting" />);
    expect(container.textContent).toContain('36%');
    expect(container.textContent).toContain('29%');
    expect(container.textContent).toContain('24%');
    expect(container.textContent).toContain('11%');
  });

  it('renders Gartner Golden Path description', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={2.0} humanReadiness={2.0} quadrant="starting" />);
    expect(container.textContent).toContain('Gartner Golden Path');
  });

  it('renders without errors for unknown quadrant', () => {
    const { container } = render(<ReadinessQuadrant aiReadiness={2.0} humanReadiness={2.0} quadrant="unknown_quadrant" />);
    expect(container).toBeTruthy();
  });
});
