'use client';

import { AdminShell, ResourceTableView } from '@/components/admin';
import { PlanCreateForm } from '@/features/plans/PlanCreateForm';
import { formatCopPrice } from '@/lib/format';

import type { Plan } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export default function AdminPlansPage(): ReactElement {
  return (
    <AdminShell>
      <div className="flex flex-col gap-8">
        <PlanCreateForm />
        <ResourceTableView<Plan>
          title="Planes actuales"
          resourceKey="plans"
          endpoint="/admin/plans"
          columns={[
            { key: 'name', header: 'Nombre', render: (r) => r.name },
            { key: 'sessions', header: 'Sesiones', render: (r) => String(r.sessionsCount) },
            { key: 'price', header: 'Precio', render: (r) => formatCopPrice(r.price.amount) },
          ]}
        />
      </div>
    </AdminShell>
  );
}
