import { Island, Text } from '@/components/ui';

import type { DataTableColumn } from './DataTable';
import type { ReactElement, ReactNode } from 'react';

export interface AdminCardGridProps<T extends { id: string }> {
  columns: DataTableColumn<T>[];
  rows: T[];
  icon?: ReactNode;
  emptyMessage?: string;
}

const ACTION_KEYS = new Set(['actions', 'delete']);

export function AdminCardGrid<T extends { id: string }>({
  columns,
  rows,
  icon,
  emptyMessage = 'Sin registros aún.',
}: AdminCardGridProps<T>): ReactElement {
  if (rows.length === 0) {
    return (
      <Island size="md" tone="glass" className="rounded-[28px]">
        <Text tone="muted">{emptyMessage}</Text>
      </Island>
    );
  }
  const infoCols = columns.filter((col) => !ACTION_KEYS.has(col.key));
  const actionCol = columns.find((col) => ACTION_KEYS.has(col.key));

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {rows.map((row) => (
        <Island key={row.id} size="md" tone="glass-strong" interactive className="flex flex-col justify-between gap-4 rounded-[28px]">
          <div className="flex flex-col gap-2.5">
            {icon ? <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blob-oliva/35 text-oliva-text">{icon}</span> : null}
            {infoCols.map((col) => (
              <div key={col.key} className="flex items-baseline justify-between gap-2 text-sm">
                <span className="text-xs font-medium text-muted">{col.header}</span>
                <span className="text-right font-medium text-ink">{col.render(row)}</span>
              </div>
            ))}
          </div>
          {actionCol ? <div className="border-t border-ink/10 pt-3">{actionCol.render(row)}</div> : null}
        </Island>
      ))}
    </div>
  );
}
