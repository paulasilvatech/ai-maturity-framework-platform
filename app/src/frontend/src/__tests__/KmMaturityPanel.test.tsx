import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { KmMaturityPanel } from '@/components/assessment/KmMaturityPanel';

vi.mock('@/lib/api', () => ({
  km: { getAssessment: vi.fn().mockResolvedValue(null), getPillarScores: vi.fn().mockResolvedValue([]) },
  agentMaturity: { getReadinessScores: vi.fn().mockResolvedValue(null) },
}));

describe('KmMaturityPanel', () => {
  it('renders all 6 KM pillars', () => {
    render(<KmMaturityPanel />);
    expect(screen.getByText('Strategy')).toBeInTheDocument();
    expect(screen.getByText('Culture')).toBeInTheDocument();
    expect(screen.getByText('People')).toBeInTheDocument();
    expect(screen.getByText('Process')).toBeInTheDocument();
    expect(screen.getByText('Governance')).toBeInTheDocument();
    expect(screen.getByText('Technology')).toBeInTheDocument();
  });

  it('shows completion message when all pillars scored', () => {
    const scores = { strategy: 3, culture: 2, people: 4, process: 3, governance: 2, technology: 4 };
    render(<KmMaturityPanel scores={scores} />);
    expect(screen.getByText(/All 6 KM pillars scored/i)).toBeInTheDocument();
  });

  it('shows misalignment warning', () => {
    const scores = { governance: 1 };
    render(<KmMaturityPanel scores={scores} aiReadinessScore={3.5} />);
    expect(screen.getByText(/Misalignment Detected/i)).toBeInTheDocument();
  });

  it('does not show misalignment when governance is adequate', () => {
    const scores = { governance: 4 };
    const { container } = render(<KmMaturityPanel scores={scores} aiReadinessScore={3.5} />);
    expect(container.textContent).not.toContain('KM-AI Misalignment Detected');
  });

  it('displays pillar descriptions', () => {
    const { container } = render(<KmMaturityPanel />);
    expect(container.textContent).toContain('KM vision, objectives');
    expect(container.textContent).toContain('Knowledge-sharing behavior');
    expect(container.textContent).toContain('Skills, roles, and competencies');
  });

  it('renders 30 level buttons (6 pillars x 5 levels)', () => {
    const { container } = render(<KmMaturityPanel />);
    const buttons = container.querySelectorAll('table button');
    expect(buttons.length).toBe(30);
  });

  it('calls onScoreChange when a level button is clicked', () => {
    const onScoreChange = vi.fn();
    const { container } = render(<KmMaturityPanel onScoreChange={onScoreChange} />);
    const buttons = container.querySelectorAll('table button');
    fireEvent.click(buttons[0]);
    expect(onScoreChange).toHaveBeenCalledWith('strategy', 1);
  });

  it('prevents selection in readOnly mode', () => {
    const onScoreChange = vi.fn();
    const { container } = render(<KmMaturityPanel readOnly onScoreChange={onScoreChange} />);
    const buttons = container.querySelectorAll('table button');
    fireEvent.click(buttons[0]);
    expect(onScoreChange).not.toHaveBeenCalled();
  });

  it('displays KM Score when pillars are scored', () => {
    const scores = { strategy: 3, culture: 4 };
    const { container } = render(<KmMaturityPanel scores={scores} />);
    expect(container.textContent).toContain('3.5');
    expect(container.textContent).toContain('KM Score');
  });

  it('does not display KM Score when no pillars are scored', () => {
    const { container } = render(<KmMaturityPanel />);
    expect(container.textContent).not.toContain('KM Score');
  });

  it('does not show completion message when not all pillars scored', () => {
    const scores = { strategy: 3, culture: 2 };
    const { container } = render(<KmMaturityPanel scores={scores} />);
    expect(container.textContent).not.toContain('All 6 KM pillars scored');
  });

  it('renders heading', () => {
    const { container } = render(<KmMaturityPanel />);
    expect(container.textContent).toContain('Knowledge Management Maturity');
  });

  it('shows level column headers', () => {
    const { container } = render(<KmMaturityPanel />);
    expect(container.textContent).toContain('Initial');
    expect(container.textContent).toContain('Developing');
    expect(container.textContent).toContain('Defined');
    expect(container.textContent).toContain('Managed');
    expect(container.textContent).toContain('Advanced');
  });
});
