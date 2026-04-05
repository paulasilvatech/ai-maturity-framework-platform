'use client';

import { Globe } from 'lucide-react';
import { useI18n, Locale } from '@/lib/i18n';

const LOCALES: { id: Locale; label: string; flag: string }[] = [
  { id: 'en', label: 'English', flag: '🇺🇸' },
  { id: 'es', label: 'Español', flag: '🇪🇸' },
  { id: 'pt-br', label: 'Português', flag: '🇧🇷' },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="relative flex items-center">
      <Globe size={16} className="text-slate-400 mr-1.5" aria-hidden="true" />
      <select
        aria-label="Select language"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="appearance-none bg-transparent text-xs font-medium text-slate-500 cursor-pointer outline-none pr-4 hover:text-slate-700 transition-colors focus:ring-2 focus:ring-blue-500"
      >
        {LOCALES.map((l) => (
          <option key={l.id} value={l.id}>
            {l.flag} {l.label}
          </option>
        ))}
      </select>
    </div>
  );
}
