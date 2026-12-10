import { AdminShell } from '@/components/admin';
import { MediaUploader } from '@/features/media/MediaUploader';

import type { ReactElement } from 'react';

export default function AdminMediaPage(): ReactElement {
  return (
    <AdminShell>
      <MediaUploader />
    </AdminShell>
  );
}
