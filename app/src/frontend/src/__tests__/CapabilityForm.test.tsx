import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CapabilityForm from '@/components/assessment/CapabilityForm';

describe('CapabilityForm', () => {
  const mockCapability = {
    id: 'C1',
    name: 'AI-Assisted Coding',
    weight: 3,
    questions: [
      {
        id: 'Q1',
        question: 'What percentage of developers use AI coding assistants?',
        weight: 1.0,
        unit: 'percentage',
        kpi: 'AI adoption rate',
        evidence: 'Usage analytics from IDE plugins',
        levels: {
          L0: { threshold: '0%', description: 'No AI tooling' },
          L1: { threshold: '1-25%', description: 'Experimentation phase' },
          L2: { threshold: '26-50%', description: 'Growing adoption' },
          L3: { threshold: '51-75%', description: 'Mainstream adoption' },
          L4: { threshold: '76-100%', description: 'Universal adoption' },
        },
      },
      {
        id: 'Q2',
        question: 'How often do developers accept AI suggestions?',
        weight: 0.8,
        unit: 'percentage',
        kpi: 'Acceptance rate',
        evidence: 'Copilot metrics dashboard',
        levels: {
          L0: { threshold: '0%', description: 'No usage' },
          L1: { threshold: '1-20%', description: 'Rare acceptance' },
          L2: { threshold: '21-40%', description: 'Moderate acceptance' },
          L3: { threshold: '41-60%', description: 'High acceptance' },
          L4: { threshold: '61-100%', description: 'Very high acceptance' },
        },
      },
    ],
  };

  const emptyResponses: Record<string, { value: string | number | boolean; notes: string }> = {};

  it('renders capability name and ID', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    expect(container.textContent).toContain('C1');
    expect(container.textContent).toContain('AI-Assisted Coding');
  });

  it('displays capability weight', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    expect(container.textContent).toContain('Weight: 3');
  });

  it('renders all questions', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    expect(container.textContent).toContain('What percentage of developers use AI coding assistants?');
    expect(container.textContent).toContain('How often do developers accept AI suggestions?');
  });

  it('displays question metadata', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    expect(container.textContent).toContain('Unit: percentage');
    expect(container.textContent).toContain('KPI: AI adoption rate');
  });

  it('renders Save Responses button', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    expect(container.textContent).toContain('Save Responses');
  });

  it('allows entering a value in the input field', () => {
    render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    const inputs = screen.getAllByPlaceholderText('e.g. 75');
    fireEvent.change(inputs[0], { target: { value: '65' } });
    expect((inputs[0] as HTMLInputElement).value).toBe('65');
  });

  it('allows entering notes', () => {
    render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);
    const noteInputs = screen.getAllByPlaceholderText('Notes (optional)');
    fireEvent.change(noteInputs[0], { target: { value: 'Based on Q4 data' } });
    expect((noteInputs[0] as HTMLInputElement).value).toBe('Based on Q4 data');
  });

  it('calls onSubmit with responses when Save is clicked', () => {
    const onSubmit = vi.fn();
    render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={onSubmit} />);

    const inputs = screen.getAllByPlaceholderText('e.g. 75');
    fireEvent.change(inputs[0], { target: { value: '75' } });

    const saveButton = screen.getByRole('button', { name: /Save Responses/i });
    fireEvent.click(saveButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    const responses = onSubmit.mock.calls[0][0];
    expect(responses.length).toBe(1);
    expect(responses[0].capabilityId).toBe('C1');
    expect(responses[0].questionId).toBe('Q1');
    expect(responses[0].value).toBe(75);
  });

  it('does not submit empty responses', () => {
    const onSubmit = vi.fn();
    render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={onSubmit} />);

    const saveButton = screen.getByRole('button', { name: /Save Responses/i });
    fireEvent.click(saveButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].length).toBe(0);
  });

  it('pre-fills existing responses', () => {
    const existing = {
      Q1: { value: 50, notes: 'From survey' },
    };
    render(<CapabilityForm capability={mockCapability} existingResponses={existing} onSubmit={vi.fn()} />);

    const inputs = screen.getAllByPlaceholderText('e.g. 75');
    expect((inputs[0] as HTMLInputElement).value).toBe('50');

    const noteInputs = screen.getAllByPlaceholderText('Notes (optional)');
    expect((noteInputs[0] as HTMLInputElement).value).toBe('From survey');
  });

  it('toggles criteria visibility', () => {
    const { container } = render(<CapabilityForm capability={mockCapability} existingResponses={emptyResponses} onSubmit={vi.fn()} />);

    const showButtons = screen.getAllByText('Show criteria');
    fireEvent.click(showButtons[0]);
    expect(container.textContent).toContain('Evidence: Usage analytics');
    expect(container.textContent).toContain('No AI tooling');

    fireEvent.click(screen.getByText('Hide criteria'));
    expect(container.textContent).not.toContain('No AI tooling');
  });
});
