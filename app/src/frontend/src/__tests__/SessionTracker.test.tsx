import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SessionTracker from '@/components/assessment/SessionTracker';

describe('SessionTracker', () => {
  const sessions = [
    { sessionId: 's1', name: 'S1: Executive', focus: 'Strategic overview', status: 'completed' as const, notes: '' },
    { sessionId: 's2', name: 'S2: DevProd', focus: 'Developer productivity', status: 'in_progress' as const, notes: '' },
    { sessionId: 's3', name: 'S3: Quality', focus: 'Quality assurance', status: 'not_started' as const, notes: '' },
  ];

  it('renders without crashing', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    expect(container.innerHTML.length).toBeGreaterThan(0);
  });

  it('displays section heading', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    expect(container.textContent).toContain('Assessment Progress');
  });

  it('renders all session names', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    expect(container.textContent).toContain('S1: Executive');
    expect(container.textContent).toContain('S2: DevProd');
    expect(container.textContent).toContain('S3: Quality');
  });

  it('displays session focus text', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    expect(container.textContent).toContain('Strategic overview');
    expect(container.textContent).toContain('Developer productivity');
    expect(container.textContent).toContain('Quality assurance');
  });

  it('shows status text for each session', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    expect(container.textContent).toContain('completed');
    expect(container.textContent).toContain('in progress');
    expect(container.textContent).toContain('not started');
  });

  it('renders correct number of session items', () => {
    const { container } = render(<SessionTracker sessions={sessions} currentSession="s2" />);
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(3);
  });

  it('renders scheduled session with date', () => {
    const scheduledSessions = [
      { sessionId: 's1', name: 'S1: Kickoff', focus: 'Intro', status: 'scheduled' as const, notes: '', scheduledDate: '2026-05-01' },
    ];
    const { container } = render(<SessionTracker sessions={scheduledSessions} currentSession="s1" />);
    expect(container.textContent).toContain('S1: Kickoff');
    expect(container.textContent).toContain('scheduled');
    expect(container.textContent).toContain('Scheduled:');
  });

  it('renders empty sessions list without errors', () => {
    const { container } = render(<SessionTracker sessions={[]} currentSession="" />);
    expect(container.textContent).toContain('Assessment Progress');
    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(0);
  });
});
