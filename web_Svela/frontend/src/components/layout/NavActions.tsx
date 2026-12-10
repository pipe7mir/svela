import { Settings } from 'lucide-react';
import Link from 'next/link';

import type { ReactElement } from 'react';

export function NavActions(): ReactElement {
  return (
    <div className="hidden items-center gap-2.5 md:flex">
      <Link
        href="/agenda"
        className="liquid-cta inline-flex min-h-[42px] items-center rounded-full px-5 text-sm font-medium text-white"
      >
        Agenda tu cita
      </Link>
      <Link
        href="/admin"
        className="liquid-glass inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-ink-soft hover:text-ink"
      >
        <Settings size={14} strokeWidth={1.5} />
        Admin
      </Link>
    </div>
  );
}
