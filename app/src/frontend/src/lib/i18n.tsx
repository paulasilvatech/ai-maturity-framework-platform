'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Locale = 'en' | 'es' | 'pt-br';

const translations: Record<Locale, Record<string, string>> = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.assessments': 'Assessments',
    'nav.framework': 'Framework',
    'nav.settings': 'Settings',
    'nav.logout': 'Log out',
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Welcome back',
    'dashboard.inProgress': 'In Progress',
    'dashboard.completed': 'Completed',
    'dashboard.avgScore': 'Average Score',
    'assessments.title': 'Assessments',
    'assessments.subtitle': 'Your AI maturity assessments — organization-wide or by team.',
    'assessments.new': 'New Assessment',
    'assessments.search': 'Search assessments...',
    'assessments.noResults': 'No assessments yet',
    'assessments.createFirst': 'Create your first assessment to evaluate your organization\'s AI maturity.',
    'assessment.overview': 'Overview & Progress',
    'assessment.assessment': 'Assessment',
    'assessment.scores': 'Pillar Scores',
    'assessment.gaps': 'Gap Analysis',
    'assessment.targets': 'Targets',
    'assessment.business': 'Business Cases',
    'assessment.reports': 'Reports',
    'assessment.recalculate': 'Recalculate Scores',
    'assessment.noScores': 'No scores available yet. Submit assessment responses first.',
    'reports.title': 'Generate Report',
    'reports.generate': 'Generate & Download',
    'reports.generating': 'Generating...',
    'modal.create': 'Create Assessment',
    'modal.creating': 'Creating...',
    'modal.organization': 'Organization',
    'modal.notes': 'Notes',
    'modal.notesOptional': 'optional',
    'modal.cancel': 'Cancel',
    'filter.all': 'All Status',
    'filter.completed': 'Completed',
    'filter.inProgress': 'In Progress',
    'filter.notStarted': 'Not Started',
    'common.loading': 'Loading...',
    'common.retry': 'Retry',
    'common.error': 'Something went wrong',
    'lang.en': 'English',
    'lang.es': 'Español',
    'lang.pt-br': 'Português (BR)',
  },
  es: {
    'nav.dashboard': 'Panel',
    'nav.assessments': 'Evaluaciones',
    'nav.framework': 'Marco',
    'nav.settings': 'Configuración',
    'nav.logout': 'Cerrar sesión',
    'dashboard.title': 'Panel',
    'dashboard.welcome': 'Bienvenido',
    'dashboard.inProgress': 'En Progreso',
    'dashboard.completed': 'Completado',
    'dashboard.avgScore': 'Puntuación Promedio',
    'assessments.title': 'Evaluaciones',
    'assessments.subtitle': 'Sus evaluaciones de madurez IA — por organización o equipo.',
    'assessments.new': 'Nueva Evaluación',
    'assessments.search': 'Buscar evaluaciones...',
    'assessments.noResults': 'Sin evaluaciones aún',
    'assessments.createFirst': 'Cree su primera evaluación para evaluar la madurez IA de su organización.',
    'assessment.overview': 'Resumen y Progreso',
    'assessment.assessment': 'Evaluación',
    'assessment.scores': 'Puntuaciones por Pilar',
    'assessment.gaps': 'Análisis de Brechas',
    'assessment.targets': 'Objetivos',
    'assessment.business': 'Casos de Negocio',
    'assessment.reports': 'Informes',
    'assessment.recalculate': 'Recalcular Puntuaciones',
    'assessment.noScores': 'Sin puntuaciones disponibles. Envíe respuestas primero.',
    'reports.title': 'Generar Informe',
    'reports.generate': 'Generar y Descargar',
    'reports.generating': 'Generando...',
    'modal.create': 'Crear Evaluación',
    'modal.creating': 'Creando...',
    'modal.organization': 'Organización',
    'modal.notes': 'Notas',
    'modal.notesOptional': 'opcional',
    'modal.cancel': 'Cancelar',
    'filter.all': 'Todos los Estados',
    'filter.completed': 'Completado',
    'filter.inProgress': 'En Progreso',
    'filter.notStarted': 'No Iniciado',
    'common.loading': 'Cargando...',
    'common.retry': 'Reintentar',
    'common.error': 'Algo salió mal',
    'lang.en': 'English',
    'lang.es': 'Español',
    'lang.pt-br': 'Português (BR)',
  },
  'pt-br': {
    'nav.dashboard': 'Painel',
    'nav.assessments': 'Avaliações',
    'nav.framework': 'Framework',
    'nav.settings': 'Configurações',
    'nav.logout': 'Sair',
    'dashboard.title': 'Painel',
    'dashboard.welcome': 'Bem-vindo',
    'dashboard.inProgress': 'Em Progresso',
    'dashboard.completed': 'Concluído',
    'dashboard.avgScore': 'Pontuação Média',
    'assessments.title': 'Avaliações',
    'assessments.subtitle': 'Suas avaliações de maturidade IA — por organização ou equipe.',
    'assessments.new': 'Nova Avaliação',
    'assessments.search': 'Buscar avaliações...',
    'assessments.noResults': 'Nenhuma avaliação ainda',
    'assessments.createFirst': 'Crie sua primeira avaliação para avaliar a maturidade IA da sua organização.',
    'assessment.overview': 'Visão Geral e Progresso',
    'assessment.assessment': 'Avaliação',
    'assessment.scores': 'Pontuações por Pilar',
    'assessment.gaps': 'Análise de Lacunas',
    'assessment.targets': 'Metas',
    'assessment.business': 'Casos de Negócio',
    'assessment.reports': 'Relatórios',
    'assessment.recalculate': 'Recalcular Pontuações',
    'assessment.noScores': 'Nenhuma pontuação disponível. Envie respostas primeiro.',
    'reports.title': 'Gerar Relatório',
    'reports.generate': 'Gerar e Baixar',
    'reports.generating': 'Gerando...',
    'modal.create': 'Criar Avaliação',
    'modal.creating': 'Criando...',
    'modal.organization': 'Organização',
    'modal.notes': 'Notas',
    'modal.notesOptional': 'opcional',
    'modal.cancel': 'Cancelar',
    'filter.all': 'Todos os Status',
    'filter.completed': 'Concluído',
    'filter.inProgress': 'Em Progresso',
    'filter.notStarted': 'Não Iniciado',
    'common.loading': 'Carregando...',
    'common.retry': 'Tentar novamente',
    'common.error': 'Algo deu errado',
    'lang.en': 'English',
    'lang.es': 'Español',
    'lang.pt-br': 'Português (BR)',
  },
};

interface I18nContext {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nCtx = createContext<I18nContext>({
  locale: 'en',
  setLocale: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('locale') as Locale) || 'en';
    }
    return 'en';
  });

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    if (typeof window !== 'undefined') {
      localStorage.setItem('locale', l);
    }
  }, []);

  const t = useCallback((key: string) => {
    return translations[locale]?.[key] || translations.en[key] || key;
  }, [locale]);

  return (
    <I18nCtx.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  return useContext(I18nCtx);
}
