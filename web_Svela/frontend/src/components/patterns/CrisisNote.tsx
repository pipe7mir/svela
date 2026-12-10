import { Phone } from 'lucide-react';

import { CRISIS_LINE } from '@/config';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface CrisisNoteProps {
  className?: string;
}

/** Nota serena con la Línea 106. Visible en el footer, la agenda y el contacto. */
export function CrisisNote({ className }: CrisisNoteProps): ReactElement {
  return (
    <aside
      aria-label="Ayuda en caso de crisis"
      className={cn(
        'card-base card-oliva flex items-start gap-3 rounded-2xl p-4',
        className,
      )}
    >
      <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-oliva-text" />
      <p className="text-sm leading-relaxed text-ink-soft">
        {CRISIS_LINE.text}{' '}
        <a href={`tel:${CRISIS_LINE.number}`} className="font-semibold text-ink underline">
          Llamar a la Línea {CRISIS_LINE.number}
        </a>
      </p>
    </aside>
  );
}
