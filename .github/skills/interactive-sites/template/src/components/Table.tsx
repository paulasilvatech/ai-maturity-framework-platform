import { useState, useCallback } from 'react';
import { tx, useLang } from '@/i18n';
import type { TableColumn, TableRow, I18nString } from '@/types';

interface TableProps {
  columns: TableColumn[];
  rows: TableRow[];
  className?: string;
}

export function Table({ columns, rows, className = '' }: TableProps) {
  const { lang } = useLang();
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = useCallback((key: string) => {
    if (sortKey === key) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }, [sortKey]);

  const sortedRows = sortKey
    ? [...rows].sort((a, b) => {
        const aVal = String(typeof a[sortKey] === 'object' && a[sortKey] !== null && 'en' in (a[sortKey] as object)
          ? tx(a[sortKey] as I18nString, lang)
          : a[sortKey] ?? '');
        const bVal = String(typeof b[sortKey] === 'object' && b[sortKey] !== null && 'en' in (b[sortKey] as object)
          ? tx(b[sortKey] as I18nString, lang)
          : b[sortKey] ?? '');
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      })
    : rows;

  function renderCell(value: I18nString | React.ReactNode) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && 'en' in value) return tx(value as I18nString, lang);
    return value;
  }

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full text-body border-collapse">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                className={`
                  bg-neutral-bg px-4 py-3 text-left font-semibold border-b-2 border-neutral-border
                  text-neutral-text text-[13px] whitespace-nowrap
                  ${col.sortable ? 'cursor-pointer hover:bg-neutral-border/50 select-none' : ''}
                `}
                style={col.width ? { width: col.width } : undefined}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
              >
                {tx(col.header, lang)}
                {col.sortable && sortKey === col.key && (
                  <span className="ml-1">{sortDir === 'asc' ? '▲' : '▼'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row, i) => (
            <tr key={i} className="border-b border-neutral-border hover:bg-neutral-bg/50 transition-default">
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-body">
                  {renderCell(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
