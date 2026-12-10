import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

import { SERVICE_SUBMENU } from '@/config';

import type { ReactElement } from 'react';

/** "Servicios" con submenú flotante de vidrio que cae en cascada al pasar el cursor o con el teclado. */
export function ServicesMenu(): ReactElement {
  return (
    <div className="group relative">
      <Link
        href="/#agenda"
        aria-haspopup="true"
        className="liquid-transition flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-ink-soft hover:bg-white/50 hover:text-ink"
      >
        Servicios
        <ChevronDown size={14} className="liquid-transition group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className="invisible absolute left-1/2 top-full z-40 -translate-x-1/2 pt-3 opacity-0 liquid-transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="glass-strong flex w-56 flex-col gap-1 rounded-3xl p-2">
          {SERVICE_SUBMENU.map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: `${String(i * 60)}ms` }}
              className="liquid-transition -translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
            >
              <Link href={item.href} className="block rounded-2xl px-4 py-3 text-sm text-ink hover:bg-white/70">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
