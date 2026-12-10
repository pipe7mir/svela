import { cva } from 'class-variance-authority';

export const textVariants = cva('leading-[1.6]', {
  variants: {
    size: {
      sm: 'text-[15px]',
      md: 'text-base',
      lg: 'text-lg',
    },
    tone: {
      default: 'text-ink-soft',
      ink: 'text-ink',
      muted: 'text-muted',
      inverted: 'text-white/85',
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'default',
  },
});
