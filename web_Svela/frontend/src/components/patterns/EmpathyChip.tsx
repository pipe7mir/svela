import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import type { ReactElement } from 'react';

export interface EmpathyChipProps {
  text: string;
  href: string;
}

export function EmpathyChip({ text, href }: EmpathyChipProps): ReactElement {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/5 bg-white/85 px-5 py-4 transition-colors hover:border-terracota/40"
    >
      <span className="font-serif text-xl leading-snug text-ink">“{text}”</span>
      <ArrowRight
        size={18}
        strokeWidth={1.5}
        className="shrink-0 text-terracota-cta transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
