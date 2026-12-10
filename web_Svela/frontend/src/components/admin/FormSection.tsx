'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { Heading, Island, Text } from '@/components/ui';
import { MOTION_EASING } from '@/config';

import type { ReactElement, ReactNode } from 'react';

export interface FormSectionProps {
  title: string;
  description?: string;
  className?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function FormSection({
  title,
  description,
  className,
  defaultOpen = true,
  children,
}: FormSectionProps): ReactElement {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Island size="md" tone="glass-strong" className={className}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => { setOpen((prev) => !prev); }}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <div>
          <Heading as="h2" size="sub">{title}</Heading>
          {description ? <Text size="sm" tone="muted">{description}</Text> : null}
        </div>
        <ChevronDown size={18} strokeWidth={1.5} className={`shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASING.smooth }}
            className="mt-4 overflow-hidden"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Island>
  );
}
