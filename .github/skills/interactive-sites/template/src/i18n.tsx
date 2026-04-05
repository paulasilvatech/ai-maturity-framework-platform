import React, { createContext, useContext, useState, useCallback } from 'react';
import type { I18nString, Lang } from '@/types';

/* ── Translation helper ── */

/**
 * Resolve a localizable value. If `obj` is a plain string (technical term),
 * return it as-is. If it's an i18n object, return the value for `lang`.
 */
export function tx(obj: I18nString, lang: Lang): string {
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en;
}

/* ── Language Context ── */

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const handleSetLang = useCallback((newLang: Lang) => {
    setLang(newLang);
    document.documentElement.lang = newLang === 'pt' ? 'pt-BR' : newLang;
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang: handleSetLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/* ── UI Chrome Translations ── */

export const T: Record<Lang, Record<string, string>> = {
  en: {
    landing: 'Home',
    overview: 'Overview',
    architecture: 'Architecture',
    agents: 'Agents',
    intelligence: 'Intelligence',
    maturity: 'Maturity',
    orchestration: 'Orchestration',
    backstage: 'Backstage',
    governance: 'Governance',
    roadmap: 'Roadmap',
    roi: 'Value & ROI',
    program: 'Program',
    sow: 'SoW & Partner',
    integration: 'Integration',
    confidential: 'Confidential',
    version: 'Version',
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    details: 'Details',
    clickToExplore: 'Click to explore',
    viewMore: 'View More',
    viewLess: 'View Less',
    status: 'Status',
    phase: 'Phase',
    owner: 'Owner',
    channel: 'Channel',
    trigger: 'Trigger',
    from: 'From',
    to: 'To',
    risk: 'Risk',
    impact: 'Impact',
    probability: 'Probability',
    mitigation: 'Mitigation',
    references: 'References',
    noData: 'No data available',
  },
  pt: {
    landing: 'Início',
    overview: 'Visão Geral',
    architecture: 'Arquitetura',
    agents: 'Agentes',
    intelligence: 'Inteligência',
    maturity: 'Maturidade',
    orchestration: 'Orquestração',
    backstage: 'Backstage',
    governance: 'Governança',
    roadmap: 'Roadmap',
    roi: 'Valor & ROI',
    program: 'Programa',
    sow: 'SoW & Parceiro',
    integration: 'Integração',
    confidential: 'Confidencial',
    version: 'Versão',
    expandAll: 'Expandir Tudo',
    collapseAll: 'Recolher Tudo',
    details: 'Detalhes',
    clickToExplore: 'Clique para explorar',
    viewMore: 'Ver Mais',
    viewLess: 'Ver Menos',
    status: 'Status',
    phase: 'Fase',
    owner: 'Responsável',
    channel: 'Canal',
    trigger: 'Gatilho',
    from: 'De',
    to: 'Para',
    risk: 'Risco',
    impact: 'Impacto',
    probability: 'Probabilidade',
    mitigation: 'Mitigação',
    references: 'Referências',
    noData: 'Nenhum dado disponível',
  },
  es: {
    landing: 'Inicio',
    overview: 'Visión General',
    architecture: 'Arquitectura',
    agents: 'Agentes',
    intelligence: 'Inteligencia',
    maturity: 'Madurez',
    orchestration: 'Orquestación',
    backstage: 'Backstage',
    governance: 'Gobernanza',
    roadmap: 'Roadmap',
    roi: 'Valor & ROI',
    program: 'Programa',
    sow: 'SoW & Socio',
    integration: 'Integración',
    confidential: 'Confidencial',
    version: 'Versión',
    expandAll: 'Expandir Todo',
    collapseAll: 'Contraer Todo',
    details: 'Detalles',
    clickToExplore: 'Haga clic para explorar',
    viewMore: 'Ver Más',
    viewLess: 'Ver Menos',
    status: 'Estado',
    phase: 'Fase',
    owner: 'Responsable',
    channel: 'Canal',
    trigger: 'Disparador',
    from: 'De',
    to: 'Hacia',
    risk: 'Riesgo',
    impact: 'Impacto',
    probability: 'Probabilidad',
    mitigation: 'Mitigación',
    references: 'Referencias',
    noData: 'No hay datos disponibles',
  },
};
