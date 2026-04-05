import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MaturityBadge from '@/components/assessment/MaturityBadge';

describe('MaturityBadge', () => {
  it('renders level text', () => {
    render(<MaturityBadge level="L3" />);
    const badges = screen.getAllByText(/L3/);
    expect(badges.length).toBeGreaterThan(0);
  });

  it('renders L0 Traditional level', () => {
    render(<MaturityBadge level="L0" />);
    expect(screen.getByText('L0 Traditional')).toBeInTheDocument();
  });

  it('renders L1 AI-Assisted level', () => {
    render(<MaturityBadge level="L1" />);
    expect(screen.getByText('L1 AI-Assisted')).toBeInTheDocument();
  });

  it('renders L2 AI-Enhanced level', () => {
    render(<MaturityBadge level="L2" />);
    expect(screen.getByText('L2 AI-Enhanced')).toBeInTheDocument();
  });

  it('renders L3 AI-Optimized level', () => {
    render(<MaturityBadge level="L3" />);
    expect(screen.getByText('L3 AI-Optimized')).toBeInTheDocument();
  });

  it('renders L4 Agentic level', () => {
    render(<MaturityBadge level="L4" />);
    expect(screen.getByText('L4 Agentic')).toBeInTheDocument();
  });

  it('falls back to L0 for unknown level', () => {
    render(<MaturityBadge level={'LX' as any} />);
    expect(screen.getByText('L0 Traditional')).toBeInTheDocument();
  });

  it('renders as an inline span element', () => {
    const { container } = render(<MaturityBadge level="L2" />);
    const span = container.querySelector('span');
    expect(span).toBeTruthy();
    expect(span?.textContent).toBe('L2 AI-Enhanced');
  });

  it('renders with different size props without crashing', () => {
    const { unmount: u1 } = render(<MaturityBadge level="L2" size="sm" />);
    u1();
    const { unmount: u2 } = render(<MaturityBadge level="L2" size="md" />);
    u2();
    const { container } = render(<MaturityBadge level="L2" size="lg" />);
    expect(container.querySelector('span')).toBeTruthy();
  });

  it('applies color styling based on level', () => {
    const { container: c0 } = render(<MaturityBadge level="L0" />);
    expect(c0.querySelector('span')?.className).toContain('bg-slate');

    const { container: c4 } = render(<MaturityBadge level="L4" />);
    expect(c4.querySelector('span')?.className).toContain('bg-ms-green');
  });
});
