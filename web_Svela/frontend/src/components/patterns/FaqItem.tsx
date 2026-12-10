'use client';

import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

import { Island, Text } from '@/components/ui';

import type { Faq } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface FaqItemProps {
  faq: Faq;
}

export function FaqItem({ faq }: FaqItemProps): ReactElement {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <Island size="sm" tone="soft" interactive className="p-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        className="flex w-full items-center justify-between gap-4 text-left font-medium text-ink"
      >
        <span>{faq.question}</span>
        <ChevronDown
          size={18}
          strokeWidth={1.5}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open ? (
        <div id={panelId} className="mt-3 border-t border-ink/10 pt-3">
          <Text size="sm">{faq.answer}</Text>
        </div>
      ) : null}
    </Island>
  );
}
