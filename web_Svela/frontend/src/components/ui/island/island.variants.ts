import { cva } from 'class-variance-authority';

export const islandVariants = cva('relative overflow-hidden', {
  variants: {
    size: {
      sm: 'rounded-[24px] p-5',
      md: 'rounded-[30px] p-7',
      lg: 'rounded-[36px] p-8 md:p-10',
    },
    tone: {
      glass: 'glass text-ink',
      'glass-strong': 'glass-strong text-ink',
      'solid-ink': 'bg-ink text-white shadow-xl',
      soft: 'card-base card-neutral text-ink',
      'tint-terracota': 'card-base card-terracota text-ink',
      'tint-ocre': 'card-base card-ocre text-ink',
      'tint-oliva': 'card-base card-oliva text-ink',
    },
    interactive: {
      true: 'card-lift cursor-pointer',
      false: '',
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'glass',
    interactive: false,
  },
});
