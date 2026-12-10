'use client';

import { AdminShell, ResourceTableView } from '@/components/admin';
import { ServiceCreateForm } from '@/features/services/ServiceCreateForm';
import { formatCopPrice } from '@/lib/format';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export default function AdminServicesPage(): ReactElement {
  return (
    <AdminShell>
      <div className="flex flex-col gap-8">
        <ServiceCreateForm />
        <ResourceTableView<Service>
          title="Servicios actuales"
          resourceKey="services"
          endpoint="/admin/services"
          columns={[
            { key: 'title', header: 'Título', render: (r) => r.title },
            { key: 'modality', header: 'Modalidad', render: (r) => r.modality },
            { key: 'price', header: 'Precio', render: (r) => formatCopPrice(r.price.amount) },
          ]}
        />
      </div>
    </AdminShell>
  );
}
