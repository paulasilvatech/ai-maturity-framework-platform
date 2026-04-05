import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

vi.mock('@/lib/api', () => ({
  evidence: {
    addText: vi.fn().mockResolvedValue(undefined),
    addLink: vi.fn().mockResolvedValue(undefined),
    uploadFile: vi.fn().mockResolvedValue(undefined),
  },
}));

import { EvidenceUpload } from '@/components/assessment/EvidenceUpload';

describe('EvidenceUpload', () => {
  it('renders the evidence section', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    expect(screen.getByText(/Evidence/i)).toBeInTheDocument();
  });

  it('renders file upload button', () => {
    const { container } = render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    expect(container.textContent).toContain('Upload File');
  });

  it('renders add link input and button', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    expect(screen.getByPlaceholderText('Add link URL...')).toBeInTheDocument();
    const { container } = render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    expect(container.textContent).toContain('Add');
  });

  it('contains a hidden file input element', () => {
    const { container } = render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toBeTruthy();
  });

  it('renders existing evidence items', () => {
    const existing = [
      { id: 'e1', type: 'file' as const, name: 'report.pdf' },
      { id: 'e2', type: 'link' as const, name: 'https://example.com', url: 'https://example.com' },
    ];
    render(<EvidenceUpload assessmentId="test" questionId="Q1" existingEvidence={existing} />);
    expect(screen.getByText('report.pdf')).toBeInTheDocument();
    expect(screen.getByText('https://example.com')).toBeInTheDocument();
  });

  it('allows typing a link URL', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    const input = screen.getByPlaceholderText('Add link URL...');
    fireEvent.change(input, { target: { value: 'https://docs.example.com' } });
    expect((input as HTMLInputElement).value).toBe('https://docs.example.com');
  });

  it('adds a link when Add button is clicked', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    const input = screen.getByPlaceholderText('Add link URL...');
    fireEvent.change(input, { target: { value: 'https://github.com/test' } });
    // The Add button is a sibling of the input
    const addButton = input.parentElement?.querySelector('button');
    if (addButton) fireEvent.click(addButton);
    expect(screen.getByText('https://github.com/test')).toBeInTheDocument();
  });

  it('adds a link when Enter key is pressed', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    const input = screen.getByPlaceholderText('Add link URL...');
    fireEvent.change(input, { target: { value: 'https://enter-test.com' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('https://enter-test.com')).toBeInTheDocument();
  });

  it('clears link input after adding', () => {
    render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    const input = screen.getByPlaceholderText('Add link URL...');
    fireEvent.change(input, { target: { value: 'https://will-clear.com' } });
    const addButton = input.parentElement?.querySelector('button');
    if (addButton) fireEvent.click(addButton);
    expect((input as HTMLInputElement).value).toBe('');
  });

  it('renders without existing evidence', () => {
    const { container } = render(<EvidenceUpload assessmentId="test" questionId="Q1" />);
    // Should only have the section header and controls, no evidence items
    expect(container.textContent).toContain('Evidence');
  });
});
