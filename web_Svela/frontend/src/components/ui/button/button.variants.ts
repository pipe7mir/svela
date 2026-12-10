import { cva } from 'class-variance-authority';

const BASE_CLASSES = [
  'inline-flex items-center justify-center gap-2 rounded-full font-medium',
  'liquid-transition focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ocre focus-visible:ring-offset-2',
  'disabled:pointer-events-none disabled:opacity-50',
].join(' ');

export const buttonVariants = cva(BASE_CLASSES, {
  variants: {
    variant: {
      primary: 'satin bg-terracota-cta text-white hover:-translate-y-0.5 hover:brightness-105',
      glass: 'glass text-ink hover:bg-white/70',
      light: 'bg-white text-ink hover:bg-white/90',
      'outline-light': 'border border-white/40 text-white hover:bg-white/10',
    },
    size: {
      md: 'min-h-[44px] px-6 text-sm',
      lg: 'min-h-[48px] px-7 text-base',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
