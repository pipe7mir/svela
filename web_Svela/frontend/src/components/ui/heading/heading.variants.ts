import { cva } from 'class-variance-authority';

export const headingVariants = cva('font-serif font-normal tracking-[-0.02em] text-ink', {
  variants: {
    size: {
      hero: 'text-[40px] leading-[1.08] md:text-[60px]',
      section: 'text-[32px] leading-[1.15] md:text-[44px]',
      card: 'text-[24px] leading-[1.2] md:text-[28px]',
      sub: 'text-[20px] leading-[1.3]',
    },
    inverted: {
      true: 'text-white',
      false: 'text-ink',
    },
  },
  defaultVariants: {
    size: 'section',
    inverted: false,
  },
});
