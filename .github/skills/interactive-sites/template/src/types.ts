/* ── Shared TypeScript interfaces for Interactive Sites ── */

/** A string that can be localized, or a plain string (tech terms stay plain). */
export type I18nString = string | { en: string; pt: string; es: string };

/** Supported languages */
export type Lang = 'en' | 'pt' | 'es';

/** Navigation item for sidebar */
export interface NavItem {
  id: string;
  label: I18nString;
  icon: string;
  children?: NavItem[];
}

/** Site metadata displayed in header/footer */
export interface SiteMeta {
  projectName: string;
  clientName: string;
  version: string;
  date: string;
}

/** KPI card data */
export interface KpiData {
  value: string;
  label: I18nString;
  trend?: 'up' | 'down' | 'stable';
  color?: string;
}

/** Table column definition */
export interface TableColumn {
  key: string;
  header: I18nString;
  sortable?: boolean;
  width?: string;
}

/** Table row — key-value pairs where values can be I18nString */
export type TableRow = Record<string, I18nString | React.ReactNode>;

/** Annotation type */
export type AnnotationType = 'info' | 'success' | 'warning' | 'critical';

/** Badge variant */
export type BadgeVariant =
  | 'productive'
  | 'in-dev'
  | 'draft'
  | 'planned'
  | 'deprecated'
  | 'default';

/** Flow diagram node */
export interface FlowNode {
  id: string;
  label: I18nString;
  icon?: string;
  color: string;
  x: number;
  y: number;
}

/** Flow diagram connection */
export interface FlowConnection {
  from: string;
  to: string;
  label?: I18nString;
  color?: string;
}

/** Timeline phase */
export interface TimelinePhase {
  id: string;
  title: I18nString;
  period: string;
  color: string;
  items?: I18nString[];
}

/** Page component props — every page receives lang */
export interface PageProps {
  lang: Lang;
}
