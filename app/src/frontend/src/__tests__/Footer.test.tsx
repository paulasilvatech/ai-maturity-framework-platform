import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Footer from '@/components/layout/Footer';

describe('Footer', () => {
  it('renders without crashing', () => {
    const { container } = render(<Footer />);
    expect(container.querySelector('footer')).toBeTruthy();
  });

  it('displays the brand name', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain('AI Maturity Framework');
  });

  it('displays copyright notice', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain('2026 Microsoft Americas Software GBB');
  });

  it('displays Methodology Guide text', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain('Methodology Guide');
  });

  it('displays Support text', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain('Support');
  });

  it('displays Privacy Policy text', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).toContain('Privacy Policy');
  });

  it('renders footer element', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeTruthy();
    expect(footer?.className).toContain('border-t');
  });
});
