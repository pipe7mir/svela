import { cn } from '@/lib/cn';

import type { InputHTMLAttributes, ReactElement } from 'react';

const INPUT_BASE =
  'w-full rounded-2xl border border-ink/15 bg-white/80 px-4 py-3 text-sm text-ink ' +
  'placeholder:text-muted focus:border-terracota-cta focus:outline-none focus:ring-2 ' +
  'focus:ring-ocre/60';

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>): ReactElement {
  return <input className={cn(INPUT_BASE, className)} {...props} />;
}
