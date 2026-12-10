import { Isotipo } from '@/components/brand';

import type { ReactElement } from 'react';

export interface MarqueeProps {
  words: readonly string[];
}

/** Franja de palabras que se desplaza sin fin. Se detiene con reduced motion. */
export function Marquee({ words }: MarqueeProps): ReactElement {
  const items = [...words, ...words];

  return (
    <div className="relative mt-16 overflow-hidden border-y border-ink/5 bg-white/60 py-5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((word, i) => (
          <span key={`${word}-${String(i)}`} className="flex items-center gap-10">
            <span className="font-serif text-3xl italic text-ink/80 md:text-4xl">{word}</span>
            <Isotipo size={22} />
          </span>
        ))}
      </div>
    </div>
  );
}
