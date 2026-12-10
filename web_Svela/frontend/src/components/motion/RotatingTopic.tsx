'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { useReducedMotion } from '@/hooks';

import type { ReactElement } from 'react';

export interface RotatingTopicProps {
  topics: readonly string[];
  intervalMs?: number;
}

/** Cambia la palabra destacada cada pocos segundos con un deslizamiento suave. */
export function RotatingTopic({ topics, intervalMs = 2600 }: RotatingTopicProps): ReactElement {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % topics.length), intervalMs);
    return () => clearInterval(id);
  }, [reduced, topics.length, intervalMs]);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={topics[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className="whitespace-nowrap font-serif italic text-terracota-cta"
        >
          {topics[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
