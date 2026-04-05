import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

vi.mock('@/components/providers/AuthProvider', () => ({
  useAuth: () => ({
    user: { name: 'Paula Silva', role: 'facilitator' },
    logout: vi.fn(),
  }),
}));

vi.mock('@/components/layout/LanguageSwitcher', () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher">LanguageSwitcher</div>,
}));

vi.mock('@/components/layout/NotificationsPanel', () => ({
  NotificationsPanel: () => <div data-testid="notifications-panel">NotificationsPanel</div>,
}));

import Header from '@/components/layout/Header';

describe('Header', () => {
  it('renders without crashing', () => {
    const { container } = render(<Header onToggleSidebar={vi.fn()} />);
    expect(container.querySelector('header')).toBeTruthy();
  });

  it('renders with banner role', () => {
    render(<Header onToggleSidebar={vi.fn()} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('displays user name', () => {
    const { container } = render(<Header onToggleSidebar={vi.fn()} />);
    expect(container.textContent).toContain('Paula Silva');
  });

  it('displays user role', () => {
    const { container } = render(<Header onToggleSidebar={vi.fn()} />);
    expect(container.textContent).toContain('facilitator');
  });

  it('displays user initials avatar', () => {
    const { container } = render(<Header onToggleSidebar={vi.fn()} />);
    expect(container.textContent).toContain('PS');
  });

  it('calls onToggleSidebar when menu button is clicked', () => {
    const onToggle = vi.fn();
    render(<Header onToggleSidebar={onToggle} />);
    const menuButton = screen.getByLabelText('Toggle sidebar');
    fireEvent.click(menuButton);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('renders LanguageSwitcher component', () => {
    render(<Header onToggleSidebar={vi.fn()} />);
    expect(screen.getByTestId('language-switcher')).toBeInTheDocument();
  });

  it('renders NotificationsPanel component', () => {
    render(<Header onToggleSidebar={vi.fn()} />);
    expect(screen.getByTestId('notifications-panel')).toBeInTheDocument();
  });
});
