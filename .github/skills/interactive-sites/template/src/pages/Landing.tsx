import { tx } from '@/i18n';
import { KpiCard } from '@/components/KpiCard';
import { Card } from '@/components/Card';
import { Annotation } from '@/components/Annotation';
import type { PageProps, KpiData, NavItem, I18nString } from '@/types';

/* ── Customize per project ── */

const HERO = {
  title: { en: 'Project Name', pt: 'Nome do Projeto', es: 'Nombre del Proyecto' } as I18nString,
  subtitle: { en: 'Interactive Platform Overview', pt: 'Visão Interativa da Plataforma', es: 'Visión Interactiva de la Plataforma' } as I18nString,
};

const KPIS: KpiData[] = [
  { value: '6', label: { en: 'AI Agents', pt: 'Agentes IA', es: 'Agentes IA' }, color: '#0078D4' },
  { value: '4', label: { en: 'Channels', pt: 'Canais', es: 'Canales' }, color: '#7FBA00' },
  { value: '7', label: { en: 'MCP Servers', pt: 'Servidores MCP', es: 'Servidores MCP' }, color: '#00A4EF' },
  { value: '14', label: { en: 'Agent Handoffs', pt: 'Handoffs entre Agentes', es: 'Transferencias entre Agentes' }, color: '#FFB900' },
];

const NAV_CARDS: { id: string; icon: string; label: I18nString; desc: I18nString; color: string }[] = [
  { id: 'overview', icon: '📋', label: { en: 'Overview', pt: 'Visão Geral', es: 'Visión General' }, desc: { en: 'Executive summary and current state', pt: 'Resumo executivo e estado atual', es: 'Resumen ejecutivo y estado actual' }, color: '#0078D4' },
  { id: 'architecture', icon: '🏗️', label: { en: 'Architecture', pt: 'Arquitetura', es: 'Arquitectura' }, desc: { en: 'Multi-cloud topology and 4-channel design', pt: 'Topologia multi-cloud e design 4 canais', es: 'Topología multi-cloud y diseño 4 canales' }, color: '#00A4EF' },
  { id: 'agents', icon: '🤖', label: { en: 'Agents', pt: 'Agentes', es: 'Agentes' }, desc: { en: 'All 6 agents: specs, channels, guardrails', pt: 'Todos os 6 agentes: specs, canais, guardrails', es: 'Los 6 agentes: specs, canales, guardrails' }, color: '#5C2D91' },
  { id: 'orchestration', icon: '🔄', label: { en: 'Orchestration', pt: 'Orquestração', es: 'Orquestación' }, desc: { en: '14 handoffs, SDLC flow, patterns', pt: '14 handoffs, fluxo SDLC, padrões', es: '14 transferencias, flujo SDLC, patrones' }, color: '#7FBA00' },
  { id: 'governance', icon: '🛡️', label: { en: 'Governance', pt: 'Governança', es: 'Gobernanza' }, desc: { en: 'Guardrails, RBAC, compliance, risks', pt: 'Guardrails, RBAC, compliance, riscos', es: 'Guardrails, RBAC, compliance, riesgos' }, color: '#F25022' },
  { id: 'roadmap', icon: '🗺️', label: { en: 'Roadmap', pt: 'Roadmap', es: 'Roadmap' }, desc: { en: 'Phases, ADRs, timeline', pt: 'Fases, ADRs, cronograma', es: 'Fases, ADRs, cronograma' }, color: '#FFB900' },
];

/* ── Landing Page ── */

export function Landing({ lang }: PageProps) {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="text-center py-8">
        <h1 className="text-[32px] font-bold text-ms-primary mb-3">
          {tx(HERO.title, lang)}
        </h1>
        <p className="text-[16px] text-neutral-secondary max-w-2xl mx-auto">
          {tx(HERO.subtitle, lang)}
        </p>
      </section>

      {/* KPIs */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {KPIS.map((kpi, i) => (
          <KpiCard key={i} {...kpi} lang={lang} />
        ))}
      </section>

      {/* Annotation */}
      <Annotation type="info">
        {tx({
          en: 'Click any section card below to explore the full interactive content with diagrams, tables, and deep-dive details.',
          pt: 'Clique em qualquer card abaixo para explorar o conteúdo interativo completo com diagramas, tabelas e detalhes aprofundados.',
          es: 'Haga clic en cualquier tarjeta a continuación para explorar el contenido interactivo completo con diagramas, tablas y detalles profundos.',
        }, lang)}
      </Annotation>

      {/* Navigation Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NAV_CARDS.map(card => (
          <Card
            key={card.id}
            icon={card.icon}
            title={tx(card.label, lang)}
            subtitle={tx(card.desc, lang)}
            color={card.color}
            onClick={() => { window.location.hash = `#/${card.id}`; }}
          >
            <div />
          </Card>
        ))}
      </section>
    </div>
  );
}
