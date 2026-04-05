import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const mockSetLocale = vi.fn();

vi.mock('@/lib/i18n', () => ({
  useI18n: () => ({
    locale: 'en',
    setLocale: mockSetLocale,
  }),
}));

import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    mockSetLocale.mockReset();
  });

  it('renders without crashing', () => {
    const { container } = render(<LanguageSwitcher />);
    expect(container).toBeTruthy();
  });

  it('renders the language select element', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByLabelText('Select language')).toBeInTheDocument();
  });

  it('displays all 3 language options', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByLabelText('Select language');
    const options = select.querySelectorAll('option');
    expect(options.length).toBe(3);
  });

  it('has English as default selected', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByLabelText('Select language') as HTMLSelectElement;
    expect(select.value).toBe('en');
  });

  it('includes English option', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText(/English/)).toBeInTheDocument();
  });

  it('includes Spanish option', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText(/Espa/)).toBeInTheDocument();
  });

  it('includes Portuguese option', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText(/Portugu/)).toBeInTheDocument();
  });

  it('calls setLocale when language is changed', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByLabelText('Select language');
    fireEvent.change(select, { target: { value: 'pt-br' } });
    expect(mockSetLocale).toHaveBeenCalledWith('pt-br');
  });

  it('calls setLocale with es when Spanish is selected', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByLabelText('Select language');
    fireEvent.change(select, { target: { value: 'es' } });
    expect(mockSetLocale).toHaveBeenCalledWith('es');
  });
});
