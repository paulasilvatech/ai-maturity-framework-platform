import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const mockNotificationsList = vi.fn().mockResolvedValue([]);

vi.mock('@/lib/api', () => ({
  notifications: { list: (...args: any[]) => mockNotificationsList(...args) },
}));

import { NotificationsPanel } from '@/components/layout/NotificationsPanel';

describe('NotificationsPanel', () => {
  beforeEach(() => {
    mockNotificationsList.mockReset().mockResolvedValue([]);
  });

  it('renders bell button', () => {
    render(<NotificationsPanel />);
    const bell = screen.getByLabelText(/Notifications/i);
    expect(bell).toBeInTheDocument();
  });

  it('opens panel on bell click', async () => {
    render(<NotificationsPanel />);
    fireEvent.click(screen.getByLabelText(/Notifications/i));
    await waitFor(() => {
      expect(screen.getByText('No notifications yet')).toBeInTheDocument();
    });
  });

  it('shows empty state when no notifications', async () => {
    render(<NotificationsPanel />);
    fireEvent.click(screen.getByLabelText(/Notifications/i));
    await waitFor(() => {
      expect(screen.getByText('No notifications yet')).toBeInTheDocument();
    });
  });

  it('displays notifications from API', async () => {
    mockNotificationsList.mockResolvedValue([
      { id: 'n1', notificationType: 'session_completed', recipientEmail: 'test@test.com', status: 'pending', createdAt: '2026-04-01T00:00:00Z' },
      { id: 'n2', notificationType: 'session_reminder_24h', recipientEmail: 'user@test.com', status: 'sent', createdAt: '2026-04-02T00:00:00Z' },
    ]);

    render(<NotificationsPanel />);
    fireEvent.click(screen.getByLabelText(/Notifications/i));

    await waitFor(() => {
      expect(screen.getByText(/session completed/i)).toBeInTheDocument();
    });
  });

  it('shows unread count badge for pending notifications', async () => {
    mockNotificationsList.mockResolvedValue([
      { id: 'n1', notificationType: 'session_completed', recipientEmail: 'test@test.com', status: 'pending', createdAt: '2026-04-01T00:00:00Z' },
    ]);

    render(<NotificationsPanel />);
    fireEvent.click(screen.getByLabelText(/Notifications/i));

    await waitFor(() => {
      const badge = screen.queryByText('1');
      expect(badge).toBeInTheDocument();
    });
  });

  it('panel is not visible before bell click', () => {
    render(<NotificationsPanel />);
    expect(screen.queryByText('No notifications yet')).not.toBeInTheDocument();
  });
});
