import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { Isotipo, Wordmark } from '@/components/brand';

import type { ReactElement } from 'react';

const HIGHLIGHTS = ['Promociones en vivo', 'Métricas reales', 'Editor revista'] as const;

export function LoginBrandPanel(): ReactElement {
  return (
    <section className="sidebar-sage-gradient flex flex-col justify-between gap-8 rounded-[36px] p-8 text-white lg:col-span-5 md:p-10">
      <div className="flex items-center gap-3">
        <Isotipo size={44} />
        <Wordmark inverted />
      </div>
      <div className="flex flex-col gap-4">
        <p className="font-serif text-3xl italic leading-snug">
          Tu espacio de gestión, con la misma calma de tu consulta.
        </p>
        <div className="flex flex-wrap gap-2">
          {HIGHLIGHTS.map((item) => (
            <span key={item} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              {item}
            </span>
          ))}
        </div>
      </div>
      <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white">
        <ArrowLeft size={14} strokeWidth={1.5} />
        Volver al sitio web
      </Link>
    </section>
  );
}
