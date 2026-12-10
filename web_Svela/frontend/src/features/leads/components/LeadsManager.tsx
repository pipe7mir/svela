'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { AdminCardGrid, DataTable, StatusBadge, ViewModeToggle } from '@/components/admin';
import { Button, Heading } from '@/components/ui';
import { MOTION_EASING } from '@/config';
import { useAdminResource } from '@/features/shared/useAdminResource';
import { apiFetch } from '@/lib/api-client';
import { formatShortDate } from '@/lib/format';

import { exportLeadsCsv } from '../api';

import type { AdminViewMode, DataTableColumn } from '@/components/admin';
import type { Lead, LeadStatus } from '@sandravela/contracts';
import type { ReactElement } from 'react';

function buildLeadColumns(onStatus: (id: string, status: LeadStatus) => void): DataTableColumn<Lead>[] {
  return [
    { key: 'name', header: 'Nombre', render: (r) => r.name },
    { key: 'contact', header: 'Contacto', render: (r) => r.contact },
    { key: 'status', header: 'Estado', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'createdAt', header: 'Fecha', render: (r) => formatShortDate(r.createdAt) },
    {
      key: 'actions',
      header: 'Seguimiento',
      render: (r) => (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="glass" onClick={() => { onStatus(r.id, 'archived'); }}>Archivar</Button>
          <Button variant="primary" onClick={() => { onStatus(r.id, 'contacted'); }}>Contactado</Button>
        </div>
      ),
    },
  ];
}

export function LeadsManager(): ReactElement {
  const [mode, setMode] = useState<AdminViewMode>('cards');
  const [statusFilter, setStatusFilter] = useState('');
  const queryClient = useQueryClient();
  const { query } = useAdminResource<Lead>('leads', statusFilter ? `/admin/leads?status=${statusFilter}` : '/admin/leads');
  const updateStatus = useMutation({
    mutationFn: (vars: { id: string; status: LeadStatus }) =>
      apiFetch<Lead>({ path: `/admin/leads/${vars.id}`, method: 'PATCH', body: { status: vars.status }, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'leads'] }),
  });
  const columns = buildLeadColumns((id, status) => { updateStatus.mutate({ id, status }); });
  const rows = query.data?.items ?? [];

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="section">Contactos</Heading>
        <div className="flex flex-wrap items-center gap-3">
          <ViewModeToggle mode={mode} onChange={setMode} />
          <Button variant="glass" onClick={() => { void exportLeadsCsv(); }}>Exportar CSV</Button>
        </div>
      </div>
      <select aria-label="Filtrar por estado" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); }} className="mb-6 w-fit rounded-full border border-ink/15 bg-white/80 px-4 py-2 text-sm">
        <option value="">Todos</option>
        <option value="new">Nuevos</option>
        <option value="contacted">Contactados</option>
        <option value="archived">Archivados</option>
      </select>
      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: MOTION_EASING.smooth }}>
          {mode === 'cards' ? <AdminCardGrid columns={columns} rows={rows} icon={<Mail size={18} strokeWidth={1.5} />} /> : <DataTable columns={columns} rows={rows} />}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
