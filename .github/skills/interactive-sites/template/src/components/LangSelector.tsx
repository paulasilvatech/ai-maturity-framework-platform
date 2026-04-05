import { useLang } from '@/i18n';
import type { Lang } from '@/types';

export function LangSelector() {
  const { lang, setLang } = useLang();

  return (
    <select
      value={lang}
      onChange={e => setLang(e.target.value as Lang)}
      className="px-3 py-1.5 border border-neutral-subtle rounded text-[13px]
                 font-sans bg-white text-neutral-text cursor-pointer
                 focus:outline-none focus:ring-2 focus:ring-ms-primary/40"
      aria-label="Select language"
    >
      <option value="en">EN</option>
      <option value="pt">PT-BR</option>
      <option value="es">ES</option>
    </select>
  );
}
