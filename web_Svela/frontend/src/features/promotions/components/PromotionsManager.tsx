'use client';

import { Tag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { AdminCardGrid, DataTable, StatusBadge, ViewModeToggle } from '@/components/admin';
import { Button, Heading } from '@/components/ui';
import { MOTION_EASING } from '@/config';
import { formatShortDate } from '@/lib/format';

import { PromotionForm } from '../forms/PromotionForm';
import { usePromotions } from '../hooks/usePromotions';

import type { AdminViewMode, DataTableColumn } from '@/components/admin';
import type { Promotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';

function buildPromotionColumns(actions: {
  onPause: (id: string) => void;
  onActivate: (id: string) => void;
  onDuplicate: (id: string) => void;
}): DataTableColumn<Promotion>[] {
  return [
    { key: 'title', header: 'Título', render: (row) => row.title },
    { key: 'type', header: 'Tipo', render: (row) => row.type },
    { key: 'endsAt', header: 'Vigencia', render: (row) => formatShortDate(row.endsAt) },
    { key: 'placements', header: 'Ubicación', render: (row) => row.placements.join(', ') },
    { key: 'status', header: 'Estado', render: (row) => <StatusBadge status={row.status} /> },
    {
      key: 'actions',
      header: 'Acciones',
      render: (row) => (
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="glass" onClick={() => { actions.onPause(row.id); }}>Pausar</Button>
            <Button variant="glass" onClick={() => { actions.onDuplicate(row.id); }}>Duplicar</Button>
          </div>
          <Button variant="primary" className="w-full" onClick={() => { actions.onActivate(row.id); }}>
            Activar promoción
          </Button>
        </div>
      ),
    },
  ];
}

export function PromotionsManager(): ReactElement {
  const [mode, setMode] = useState<AdminViewMode>('cards');
  const { query, create, pause, activate, duplicate } = usePromotions();
  const columns = buildPromotionColumns({
    onPause: (id) => { pause.mutate(id); },
    onActivate: (id) => { activate.mutate(id); },
    onDuplicate: (id) => { duplicate.mutate(id); },
  });
  const rows = query.data ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="section">Promociones</Heading>
        <ViewModeToggle mode={mode} onChange={setMode} />
      </div>
      <PromotionForm isPending={create.isPending} onSubmit={async (values) => { await create.mutateAsync(values); }} />
      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: MOTION_EASING.smooth }}>
          {mode === 'cards' ? <AdminCardGrid columns={columns} rows={rows} icon={<Tag size={18} strokeWidth={1.5} />} /> : <DataTable columns={columns} rows={rows} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
