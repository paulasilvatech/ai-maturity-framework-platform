import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CapabilityTargets } from '@/components/assessment/CapabilityTargets';

describe('CapabilityTargets', () => {
  const targets = [
    { capabilityId: 'C1', capabilityName: 'AI Coding', targetLevel: 3.0, source: 'default' },
    { capabilityId: 'C2', capabilityName: 'Testing', targetLevel: 4.0, source: 'manual' },
  ];

  it('renders capability targets', () => {
    render(<CapabilityTargets targets={targets} onUpdate={vi.fn()} />);
    expect(screen.getByText(/AI Coding/i)).toBeInTheDocument();
    expect(screen.getByText(/Testing/i)).toBeInTheDocument();
  });

  it('displays section heading', () => {
    const { container } = render(<CapabilityTargets targets={targets} onUpdate={vi.fn()} />);
    expect(container.textContent).toContain('Capability Targets');
  });

  it('shows source label for each target', () => {
    const { container } = render(<CapabilityTargets targets={targets} onUpdate={vi.fn()} />);
    expect(container.textContent).toContain('default');
    expect(container.textContent).toContain('manual');
  });

  it('renders select dropdowns with target values', () => {
    const { container } = render(<CapabilityTargets targets={targets} onUpdate={vi.fn()} />);
    const selects = container.querySelectorAll('select');
    expect(selects.length).toBe(2);
    expect((selects[0] as HTMLSelectElement).value).toBe('3');
    expect((selects[1] as HTMLSelectElement).value).toBe('4');
  });

  it('calls onUpdate when target level is changed', () => {
    const onUpdate = vi.fn();
    const { container } = render(<CapabilityTargets targets={targets} onUpdate={onUpdate} />);
    const selects = container.querySelectorAll('select');
    fireEvent.change(selects[0], { target: { value: '2' } });
    expect(onUpdate).toHaveBeenCalledWith('C1', 2);
  });

  it('renders all level options in dropdown', () => {
    const { container } = render(<CapabilityTargets targets={targets} onUpdate={vi.fn()} />);
    const firstSelect = container.querySelector('select');
    const options = firstSelect?.querySelectorAll('option');
    // 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4 = 9 options
    expect(options?.length).toBe(9);
  });

  it('renders empty list without errors', () => {
    const { container } = render(<CapabilityTargets targets={[]} onUpdate={vi.fn()} />);
    expect(container.textContent).toContain('Capability Targets');
    const selects = container.querySelectorAll('select');
    expect(selects.length).toBe(0);
  });
});
