import { AdminShell } from '@/components/admin';
import { SettingsForm } from '@/features/settings/SettingsForm';

import type { ReactElement } from 'react';

export default function AdminSettingsPage(): ReactElement {
  return (
    <AdminShell>
      <SettingsForm />
    </AdminShell>
  );
}
