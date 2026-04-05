import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
}));

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: any) => <a href={href} {...props}>{children}</a>,
}));

vi.mock('@/components/providers/AuthProvider', () => ({
  useAuth: () => ({
    user: { name: 'Test User', role: 'admin' },
    logout: vi.fn(),
  }),
}));

import Sidebar from '@/components/layout/Sidebar';

describe('Sidebar', () => {
  it('renders without crashing', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    expect(container).toBeTruthy();
  });

  it('displays all navigation items when open', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    expect(container.textContent).toContain('Dashboard');
    expect(container.textContent).toContain('Assessments');
    expect(container.textContent).toContain('Framework');
    expect(container.textContent).toContain('Settings');
  });

  it('renders navigation links with correct hrefs', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    const links = container.querySelectorAll('a');
    const hrefs = Array.from(links).map(l => l.getAttribute('href'));
    expect(hrefs).toContain('/dashboard');
    expect(hrefs).toContain('/assessments');
    expect(hrefs).toContain('/framework');
    expect(hrefs).toContain('/settings');
  });

  it('shows app branding when sidebar is open', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    expect(container.textContent).toContain('AI Maturity');
    expect(container.textContent).toContain('Assessment Platform');
  });

  it('hides label text when sidebar is collapsed', () => {
    const { container } = render(<Sidebar isOpen={false} />);
    // Navigation labels should not be in the text when collapsed
    // (they are conditionally rendered with {isOpen && <span>...})
    const navText = container.querySelectorAll('nav span');
    expect(navText.length).toBe(0);
  });

  it('hides branding text when sidebar is collapsed', () => {
    const { container } = render(<Sidebar isOpen={false} />);
    expect(container.textContent).not.toContain('AI Maturity');
  });

  it('displays user name when open', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    expect(container.textContent).toContain('Test User');
  });

  it('renders logout button', () => {
    const { container } = render(<Sidebar isOpen={true} />);
    expect(container.textContent).toContain('Logout');
  });

  it('hides logout text when collapsed', () => {
    const { container } = render(<Sidebar isOpen={false} />);
    expect(container.textContent).not.toContain('Logout');
  });
});
