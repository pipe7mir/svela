import { cva } from 'class-variance-authority';

const BASE = 'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium';

export const pillVariants = cva(BASE, {
  variants: {
    tone: {
      glass: 'glass text-ink',
      ocre: 'bg-ocre/20 text-ink border border-ocre/40',
      oliva: 'bg-blob-oliva/30 text-oliva-text border border-oliva/30',
      terracota: 'bg-blob-terracota/35 text-terracota-cta border border-terracota/30',
      ink: 'bg-ink text-white',
    },
  },
  defaultVariants: {
    tone: 'glass',
  },
});
