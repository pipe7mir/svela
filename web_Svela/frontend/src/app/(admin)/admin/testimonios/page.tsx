'use client';

import { AdminShell, ResourceTableView } from '@/components/admin';
import { TestimonialCreateForm } from '@/features/testimonials/TestimonialCreateForm';

import type { Testimonial } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export default function AdminTestimonialsPage(): ReactElement {
  return (
    <AdminShell>
      <div className="flex flex-col gap-8">
        <TestimonialCreateForm />
        <ResourceTableView<Testimonial>
          title="Testimonios actuales"
          resourceKey="testimonials"
          endpoint="/admin/testimonials"
          columns={[
            { key: 'author', header: 'Autor', render: (r) => r.authorName },
            { key: 'rating', header: 'Calificación', render: (r) => `${String(r.rating)}/5` },
          ]}
        />
      </div>
    </AdminShell>
  );
}
