import { cn } from '@/lib/cn';

import type { ReactElement, TextareaHTMLAttributes } from 'react';

const TEXTAREA_BASE =
  'w-full rounded-2xl border border-ink/15 bg-white/80 px-4 py-3 text-sm text-ink ' +
  'placeholder:text-muted focus:border-terracota-cta focus:outline-none focus:ring-2 ' +
  'focus:ring-ocre/60 min-h-[110px]';

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>): ReactElement {
  return <textarea className={cn(TEXTAREA_BASE, className)} {...props} />;
}
