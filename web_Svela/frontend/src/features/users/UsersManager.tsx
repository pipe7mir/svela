'use client';

import { UserCog } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { AdminCardGrid, DataTable, StatusBadge, ViewModeToggle } from '@/components/admin';
import { Heading } from '@/components/ui';
import { MOTION_EASING } from '@/config';
import { useAdminResource } from '@/features/shared/useAdminResource';
import { formatShortDate } from '@/lib/format';

import { UserCreateForm } from './UserCreateForm';

import type { AdminViewMode, DataTableColumn } from '@/components/admin';
import type { UserResponse } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const USER_COLUMNS: DataTableColumn<UserResponse>[] = [
  { key: 'email', header: 'Correo', render: (u) => u.email },
  { key: 'role', header: 'Rol', render: (u) => <StatusBadge status={u.role} /> },
  { key: 'createdAt', header: 'Creado', render: (u) => formatShortDate(u.createdAt) },
];

export function UsersManager(): ReactElement {
  const [mode, setMode] = useState<AdminViewMode>('cards');
  const { query } = useAdminResource<UserResponse>('users', '/admin/users');
  const rows = query.data?.items ?? [];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="section">Usuarios del panel</Heading>
        <ViewModeToggle mode={mode} onChange={setMode} />
      </div>
      <UserCreateForm />
      <AnimatePresence mode="wait">
        <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: MOTION_EASING.smooth }}>
          {mode === 'cards' ? <AdminCardGrid columns={USER_COLUMNS} rows={rows} icon={<UserCog size={18} strokeWidth={1.5} />} /> : <DataTable columns={USER_COLUMNS} rows={rows} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
