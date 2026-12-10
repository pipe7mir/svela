'use client';

import { AdminShell, ResourceTableView, StatusBadge } from '@/components/admin';
import { PostEditorForm } from '@/features/posts/PostEditorForm';

import type { Post } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export default function AdminBlogPage(): ReactElement {
  return (
    <AdminShell>
      <div className="flex flex-col gap-8">
        <PostEditorForm />
        <ResourceTableView<Post>
          title="Publicaciones actuales"
          resourceKey="posts"
          endpoint="/admin/posts"
          columns={[
            { key: 'title', header: 'Título', render: (r) => r.title },
            { key: 'status', header: 'Estado', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    </AdminShell>
  );
}
