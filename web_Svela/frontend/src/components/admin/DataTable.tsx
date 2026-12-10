import { Island, Text } from '@/components/ui';

import type { ReactElement, ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  columns: DataTableColumn<T>[];
  rows: T[];
  emptyMessage?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  emptyMessage = 'Sin registros aún.',
}: DataTableProps<T>): ReactElement {
  if (rows.length === 0) {
    return (
      <Island size="md" tone="glass" className="rounded-[28px]">
        <Text tone="muted">{emptyMessage}</Text>
      </Island>
    );
  }

  return (
    <table className="glass-strong w-full overflow-hidden rounded-[28px] text-left text-sm">
      <thead className="border-b border-ink/10 bg-white/40 text-xs uppercase tracking-wider text-muted">
        <tr>
          <th className="w-12 px-4 py-3.5 font-semibold">#</th>
          {columns.map((col) => (
            <th key={col.key} className="px-4 py-3.5 font-semibold">{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-ink/10">
        {rows.map((row, idx) => (
          <tr key={row.id} className="transition-colors hover:bg-white/50">
            <td className="px-4 py-3.5 text-xs font-semibold text-muted">{String(idx + 1).padStart(2, '0')}</td>
            {columns.map((col) => (
              <td key={col.key} className="px-4 py-3.5 text-ink">{col.render(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
