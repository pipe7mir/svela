'use client';

import { Sparkles, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { Button, Heading } from '@/components/ui';
import { MOTION_EASING } from '@/config';
import { useAdminResource } from '@/features/shared/useAdminResource';

import { AdminCardGrid } from './AdminCardGrid';
import { DataTable } from './DataTable';
import { ViewModeToggle } from './ViewModeToggle';

import type { DataTableColumn } from './DataTable';
import type { AdminViewMode } from './ViewModeToggle';
import type { ReactElement } from 'react';

export interface ResourceTableViewProps<T extends { id: string }> {
  title: string;
  resourceKey: string;
  endpoint: string;
  columns: DataTableColumn<T>[];
}

export function ResourceTableView<T extends { id: string }>({
  title,
  resourceKey,
  endpoint,
  columns,
}: ResourceTableViewProps<T>): ReactElement {
  const [mode, setMode] = useState<AdminViewMode>('cards');
  const { query, remove } = useAdminResource<T>(resourceKey, endpoint);
  const allColumns: DataTableColumn<T>[] = [
    ...columns,
    {
      key: 'delete',
      header: 'Acciones',
      render: (row) => (
        <Button variant="glass" onClick={() => { remove.mutate(row.id); }}>
          <Trash2 size={14} strokeWidth={1.5} /> Eliminar
        </Button>
      ),
    },
  ];
  const rows = query.data?.items ?? [];

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="section">{title}</Heading>
        <ViewModeToggle mode={mode} onChange={setMode} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: MOTION_EASING.smooth }}>
          {mode === 'cards' ? <AdminCardGrid columns={allColumns} rows={rows} icon={<Sparkles size={18} strokeWidth={1.5} />} /> : <DataTable columns={allColumns} rows={rows} />}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
