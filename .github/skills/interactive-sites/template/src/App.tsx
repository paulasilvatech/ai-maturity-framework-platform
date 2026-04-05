import { useState } from 'react';
import { LangProvider, useLang } from '@/i18n';
import { useHash } from '@/hooks/useHash';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import { Landing } from '@/pages/Landing';
import type { NavItem, SiteMeta } from '@/types';

/* ── Site Configuration (customize per project) ── */

const SITE_META: SiteMeta = {
  projectName: 'Project Name',
  clientName: 'Client',
  version: '1.0.0',
  date: '2026-03-09',
};

const NAV_ITEMS: NavItem[] = [
  { id: 'landing', label: { en: 'Home', pt: 'Início', es: 'Inicio' }, icon: '🏠' },
  { id: 'overview', label: { en: 'Overview', pt: 'Visão Geral', es: 'Visión General' }, icon: '📋' },
  // Add more pages here per project
];

/* ── Page Router ── */

function PageRouter({ page }: { page: string }) {
  const { lang } = useLang();

  switch (page) {
    case 'landing':
      return <Landing lang={lang} />;
    // Add cases for each page:
    // case 'overview': return <Overview lang={lang} />;
    // case 'agents': return <AgentsPage lang={lang} />;
    default:
      return <Landing lang={lang} />;
  }
}

/* ── App Shell ── */

function AppShell() {
  const { page, setPage } = useHash('landing');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        meta={SITE_META}
        onToggleSidebar={() => setSidebarOpen(prev => !prev)}
      />
      <div className="ms-gradient-bar" />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          items={NAV_ITEMS}
          activePage={page}
          onNavigate={setPage}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-[1200px] mx-auto p-6">
            <PageRouter page={page} />
          </div>
          <Footer meta={SITE_META} />
        </main>
      </div>
    </div>
  );
}

/* ── App (wraps with LangProvider) ── */

export function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  );
}
