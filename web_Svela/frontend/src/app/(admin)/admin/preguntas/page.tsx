'use client';

import { AdminShell, ResourceTableView } from '@/components/admin';
import { FaqCreateForm } from '@/features/faqs/FaqCreateForm';

import type { Faq } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export default function AdminFaqsPage(): ReactElement {
  return (
    <AdminShell>
      <div className="flex flex-col gap-8">
        <FaqCreateForm />
        <ResourceTableView<Faq>
          title="Preguntas actuales"
          resourceKey="faqs"
          endpoint="/admin/faqs"
          columns={[{ key: 'question', header: 'Pregunta', render: (r) => r.question }]}
        />
      </div>
    </AdminShell>
  );
}
