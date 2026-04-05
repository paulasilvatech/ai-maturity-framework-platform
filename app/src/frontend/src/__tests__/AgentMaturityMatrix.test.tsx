import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AgentMaturityMatrix } from '@/components/assessment/AgentMaturityMatrix';

vi.mock('@/lib/api', () => ({
  agentMaturity: {
    getAgent: vi.fn().mockResolvedValue(null),
    scoreAgentCapability: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('AgentMaturityMatrix', () => {
  it('renders all 6 capabilities', () => {
    render(<AgentMaturityMatrix />);
    expect(screen.getByText('Perception')).toBeInTheDocument();
    expect(screen.getByText('Decisioning')).toBeInTheDocument();
    expect(screen.getByText('Actioning')).toBeInTheDocument();
    expect(screen.getByText('Agency')).toBeInTheDocument();
    expect(screen.getByText('Adaptability')).toBeInTheDocument();
    expect(screen.getByText('Knowledge')).toBeInTheDocument();
  });

  it('renders level buttons for all capabilities (30 total)', () => {
    const { container } = render(<AgentMaturityMatrix />);
    const buttons = container.querySelectorAll('table button');
    expect(buttons.length).toBe(30);
  });

  it('calls onScoreChange when clicking a level button', () => {
    const onScoreChange = vi.fn();
    const { container } = render(<AgentMaturityMatrix onScoreChange={onScoreChange} />);
    const buttons = container.querySelectorAll('table button');
    fireEvent.click(buttons[0]);
    expect(onScoreChange).toHaveBeenCalledWith('perception', 1);
  });

  it('prevents selection in readOnly mode', () => {
    const onScoreChange = vi.fn();
    const { container } = render(<AgentMaturityMatrix readOnly onScoreChange={onScoreChange} />);
    const buttons = container.querySelectorAll('table button');
    fireEvent.click(buttons[0]);
    expect(onScoreChange).not.toHaveBeenCalled();
  });

  it('shows sweet spot result when provided', () => {
    render(<AgentMaturityMatrix sweetSpotResult="viable" />);
    expect(screen.getByText(/viable/i)).toBeInTheDocument();
  });

  it('shows average score', () => {
    render(<AgentMaturityMatrix scores={{ perception: 3, decisioning: 4, actioning: 3, agency: 2, adaptability: 3, knowledge: 4 }} />);
    expect(screen.getByText('3.2')).toBeInTheDocument();
  });

  it('displays capability descriptions', () => {
    const { container } = render(<AgentMaturityMatrix />);
    expect(container.textContent).toContain('How the agent senses its environment');
    expect(container.textContent).toContain('How the agent makes choices');
    expect(container.textContent).toContain('How the agent executes tasks');
    expect(container.textContent).toContain('Degree of autonomy');
  });

  it('renders column headers for levels', () => {
    const { container } = render(<AgentMaturityMatrix />);
    expect(container.textContent).toContain('minimal');
    expect(container.textContent).toContain('advanced');
  });

  it('marks selected button with aria-pressed', () => {
    render(<AgentMaturityMatrix scores={{ perception: 2 }} />);
    const pressedButtons = screen.getAllByRole('button', { pressed: true });
    expect(pressedButtons.length).toBeGreaterThan(0);
  });

  it('shows not_ready sweet spot result', () => {
    render(<AgentMaturityMatrix sweetSpotResult="not_ready" />);
    expect(screen.getByText(/Not Ready/i)).toBeInTheDocument();
  });

  it('shows overkill sweet spot result', () => {
    render(<AgentMaturityMatrix sweetSpotResult="overkill" />);
    expect(screen.getByText(/Overkill/i)).toBeInTheDocument();
  });

  it('renders the heading', () => {
    const { container } = render(<AgentMaturityMatrix />);
    expect(container.textContent).toContain('AI Agent Maturity Assessment');
  });

  it('does not display average when no scores are set', () => {
    const { container } = render(<AgentMaturityMatrix />);
    expect(container.textContent).not.toContain('Avg Level');
  });

  it('shows loading state when assessmentId is provided', () => {
    render(<AgentMaturityMatrix assessmentId="assess-123" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
