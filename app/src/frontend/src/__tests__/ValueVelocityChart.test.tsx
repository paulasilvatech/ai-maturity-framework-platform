import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';

const mockVelocityGet = vi.fn().mockResolvedValue(null);

vi.mock('@/lib/api', () => ({
  velocity: { get: (...args: any[]) => mockVelocityGet(...args) },
}));

import { ValueVelocityChart } from '@/components/assessment/ValueVelocityChart';

describe('ValueVelocityChart', () => {
  beforeEach(() => {
    mockVelocityGet.mockReset().mockResolvedValue(null);
  });

  it('renders empty state when no data', async () => {
    render(<ValueVelocityChart assessmentId="test" />);
    expect(await screen.findByText(/Value Velocity/i)).toBeInTheDocument();
  });

  it('shows empty state message about re-assessment', async () => {
    render(<ValueVelocityChart assessmentId="test" />);
    expect(await screen.findByText(/Velocity is calculated when a re-assessment/i)).toBeInTheDocument();
  });

  it('displays value stream pattern when velocityPattern is value_stream', async () => {
    mockVelocityGet.mockResolvedValue({
      adoptionPhase: 'transformation',
      scoreImprovement: 1.5,
      timeElapsedMonths: 12,
      velocityScore: 0.125,
      velocityPattern: 'value_stream',
    });

    render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Value Stream')).toBeInTheDocument();
    });
    expect(screen.getByText(/Sustained, compounding returns/)).toBeInTheDocument();
  });

  it('displays value drip pattern when velocityPattern is not value_stream', async () => {
    mockVelocityGet.mockResolvedValue({
      adoptionPhase: 'experimentation',
      scoreImprovement: 0.3,
      timeElapsedMonths: 6,
      velocityScore: 0.05,
      velocityPattern: 'value_drip',
    });

    render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Value Drip')).toBeInTheDocument();
    });
    expect(screen.getByText(/Slow, incremental gains/)).toBeInTheDocument();
  });

  it('displays adoption phase timeline', async () => {
    mockVelocityGet.mockResolvedValue({
      adoptionPhase: 'integration',
      scoreImprovement: 0.8,
      timeElapsedMonths: 9,
      velocityScore: 0.089,
      velocityPattern: 'value_drip',
    });

    const { container } = render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(container.textContent).toContain('Experimentation');
      expect(container.textContent).toContain('Integration');
      expect(container.textContent).toContain('Transformation');
      expect(container.textContent).toContain('Innovation');
    });
  });

  it('displays velocity score', async () => {
    mockVelocityGet.mockResolvedValue({
      adoptionPhase: 'integration',
      scoreImprovement: 1.0,
      timeElapsedMonths: 8,
      velocityScore: 0.125,
      velocityPattern: 'value_stream',
    });

    const { container } = render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(container.textContent).toContain('0.125');
    });
  });

  it('displays score improvement and time elapsed metrics', async () => {
    mockVelocityGet.mockResolvedValue({
      adoptionPhase: 'transformation',
      scoreImprovement: 2.5,
      timeElapsedMonths: 18,
      velocityScore: 0.139,
      velocityPattern: 'value_stream',
    });

    render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('+2.50')).toBeInTheDocument();
      expect(screen.getByText(/18.0/)).toBeInTheDocument();
    });
  });

  it('displays error state on API failure', async () => {
    mockVelocityGet.mockRejectedValue(new Error('Velocity error'));

    render(<ValueVelocityChart assessmentId="test" />);
    await waitFor(() => {
      expect(screen.getByText('Velocity error')).toBeInTheDocument();
    });
  });
});
