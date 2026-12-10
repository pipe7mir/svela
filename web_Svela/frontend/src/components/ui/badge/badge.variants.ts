import { cva } from 'class-variance-authority';

const BASE = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold';

export const badgeVariants = cva(BASE, {
  variants: {
    tone: {
      ocre: 'bg-ocre text-ink',
      oliva: 'bg-blob-oliva/40 text-oliva-text',
      terracota: 'bg-terracota-cta text-white',
      muted: 'bg-ink/10 text-ink-soft',
      ink: 'bg-ink text-white',
    },
  },
  defaultVariants: {
    tone: 'muted',
  },
});
