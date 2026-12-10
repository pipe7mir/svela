import Link from 'next/link';

import { cn } from '@/lib/cn';

import { buttonVariants } from './button.variants';

import type { ButtonProps } from './button.types';
import type { ReactElement } from 'react';

export function Button({
  children,
  variant,
  size,
  className,
  href,
  external,
  type = 'button',
  ...props
}: ButtonProps): ReactElement {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
