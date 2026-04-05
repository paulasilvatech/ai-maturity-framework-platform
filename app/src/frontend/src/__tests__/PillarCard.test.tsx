import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PillarCard from '@/components/assessment/PillarCard';

describe('PillarCard', () => {
  const mockPillarScore = {
    pillar: 1,
    name: 'Developer Productivity',
    score: 2.67,
    level: 'L3',
    capabilities: [
      { id: 'C1', name: 'AI Coding', weight: 3, score: 3.0, level: 'L3', completionPct: 100, questions: [] },
    ],
    completionPct: 90,
  };

  it('renders without crashing', () => {
    const { container } = render(<PillarCard pillarScore={mockPillarScore as any} />);
    expect(container.innerHTML.length).toBeGreaterThan(0);
  });

  it('displays the pillar name', () => {
    const { container } = render(<PillarCard pillarScore={mockPillarScore as any} />);
    expect(container.textContent).toContain('Developer Productivity');
  });

  it('displays the pillar number', () => {
    const { container } = render(<PillarCard pillarScore={mockPillarScore as any} />);
    expect(container.textContent).toContain('Pillar 1');
  });

  it('displays the formatted score', () => {
    const { container } = render(<PillarCard pillarScore={mockPillarScore as any} />);
    expect(container.textContent).toContain('2.67');
    expect(container.textContent).toContain('/ 4.0');
  });

  it('displays completion percentage', () => {
    const { container } = render(<PillarCard pillarScore={mockPillarScore as any} />);
    expect(container.textContent).toContain('90%');
  });

  it('renders capability list with scores', () => {
    const multiCapPillar = {
      ...mockPillarScore,
      capabilities: [
        { id: 'C1', name: 'AI Coding', weight: 3, score: 3.0, level: 'L3', completionPct: 100, questions: [] },
        { id: 'C2', name: 'Testing', weight: 2, score: 2.5, level: 'L2', completionPct: 80, questions: [] },
      ],
    };
    const { container } = render(<PillarCard pillarScore={multiCapPillar as any} />);
    expect(container.textContent).toContain('AI Coding');
    expect(container.textContent).toContain('Testing');
    expect(container.textContent).toContain('3.0');
    expect(container.textContent).toContain('2.5');
  });

  it('applies correct accent for pillar 2', () => {
    const pillar2 = { ...mockPillarScore, pillar: 2, name: 'Delivery Excellence' };
    const { container } = render(<PillarCard pillarScore={pillar2 as any} />);
    expect(container.innerHTML).toContain('border-l-ms-green');
  });

  it('applies correct accent for pillar 3', () => {
    const pillar3 = { ...mockPillarScore, pillar: 3, name: 'Org Enablement' };
    const { container } = render(<PillarCard pillarScore={pillar3 as any} />);
    expect(container.innerHTML).toContain('border-l-ms-yellow');
  });

  it('handles zero score and zero completion', () => {
    const zeroPillar = { ...mockPillarScore, score: 0, completionPct: 0, capabilities: [] };
    const { container } = render(<PillarCard pillarScore={zeroPillar as any} />);
    expect(container.textContent).toContain('0.00');
    expect(container.textContent).toContain('0%');
  });
});
