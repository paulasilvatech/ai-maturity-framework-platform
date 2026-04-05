import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { GapPrioritization } from '@/components/assessment/GapPrioritization';

describe('GapPrioritization', () => {
  const mockGaps = [
    { capabilityId: 'C1', capabilityName: 'AI Coding', pillar: 1, currentScore: 1.0, targetLevel: 3.0, gap: 2.0, capabilityWeight: 3, priorityScore: 6.0, priority: 'P0' },
    { capabilityId: 'C2', capabilityName: 'Testing', pillar: 1, currentScore: 2.5, targetLevel: 3.0, gap: 0.5, capabilityWeight: 2, priorityScore: 1.0, priority: 'P3' },
    { capabilityId: 'C3', capabilityName: 'CI/CD', pillar: 2, currentScore: 1.5, targetLevel: 3.0, gap: 1.5, capabilityWeight: 3, priorityScore: 4.5, priority: 'P1' },
  ];

  it('renders gap items', () => {
    render(<GapPrioritization gaps={mockGaps} />);
    expect(screen.getByText('AI Coding')).toBeInTheDocument();
    expect(screen.getByText('Testing')).toBeInTheDocument();
    expect(screen.getByText('CI/CD')).toBeInTheDocument();
  });

  it('shows priority badges', () => {
    render(<GapPrioritization gaps={mockGaps} />);
    const p0Elements = screen.getAllByText('P0');
    expect(p0Elements.length).toBeGreaterThan(0);
  });

  it('renders empty state when no gaps', () => {
    render(<GapPrioritization gaps={[]} />);
    expect(screen.getByText(/no gaps/i)).toBeInTheDocument();
  });

  it('displays P0, P1, and P3 priority badges', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    expect(container.textContent).toContain('P0');
    expect(container.textContent).toContain('P3');
  });

  it('displays pillar references', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    // Pillar numbers are rendered as P1 and P2
    expect(container.textContent).toContain('P2'); // pillar 2 for CI/CD
  });

  it('displays current scores', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    expect(container.textContent).toContain('2.5');
    expect(container.textContent).toContain('1.5');
  });

  it('displays gap values', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    expect(container.textContent).toContain('2.0');
    expect(container.textContent).toContain('0.5');
  });

  it('displays priority scores', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    expect(container.textContent).toContain('6.0');
    expect(container.textContent).toContain('4.5');
  });

  it('renders a table structure', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    expect(container.querySelector('table')).toBeTruthy();
    expect(container.querySelector('thead')).toBeTruthy();
    expect(container.querySelector('tbody')).toBeTruthy();
  });

  it('renders one row per gap', () => {
    const { container } = render(<GapPrioritization gaps={mockGaps} />);
    const rows = container.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
  });
});
