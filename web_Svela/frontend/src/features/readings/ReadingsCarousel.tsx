'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

import type { ReactElement, ReactNode } from 'react';

export interface ReadingsCarouselProps {
  children: ReactNode;
}

/** Carrusel horizontal con arrastre nativo, snap y flechas. */
export function ReadingsCarousel({ children }: ReadingsCarouselProps): ReactElement {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1): void => track.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });

  return (
    <div className="relative">
      <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
        {children}
      </div>
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" aria-label="Anterior" onClick={() => move(-1)} className="rounded-full border border-ink/10 bg-white p-3 hover:border-terracota">
          <ChevronLeft size={18} />
        </button>
        <button type="button" aria-label="Siguiente" onClick={() => move(1)} className="rounded-full border border-ink/10 bg-white p-3 hover:border-terracota">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
