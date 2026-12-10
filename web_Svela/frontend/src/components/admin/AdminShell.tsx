import { BackgroundBlobs } from '@/components/layout';

import { AdminPageTransition } from './AdminPageTransition';
import { AdminTopBar } from './AdminTopBar';
import { Sidebar } from './Sidebar';

import type { ReactElement, ReactNode } from 'react';

export function AdminShell({ children }: { children: ReactNode }): ReactElement {
  return (
    <div className="relative flex min-h-screen items-start">
      <BackgroundBlobs />
      <Sidebar />
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <AdminTopBar />
        <AdminPageTransition>{children}</AdminPageTransition>
      </main>
    </div>
  );
}
