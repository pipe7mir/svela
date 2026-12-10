import type { ReactElement } from 'react';

export interface IsotipoProps {
  size?: number;
  className?: string;
}

const DEFAULT_SIZE = 40;

// Placeholder geometric isotipo: se reemplazará por el SVG oficial de la marca.
export function Isotipo({ size = DEFAULT_SIZE, className }: IsotipoProps): ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="14" r="5" fill="#C97B5E" />
      <path d="M32 56C20 50 14 38 18 24C26 28 31 38 32 56Z" fill="#C97B5E" />
      <path d="M32 56C28 40 30 28 32 22C36 28 37 40 32 56Z" fill="#D9A441" />
      <path d="M32 56C36 38 42 26 50 22C49 36 42 48 32 56Z" fill="#D9A441" opacity="0.88" />
      <path d="M32 56C40 50 48 44 52 34C44 36 37 44 32 56Z" fill="#7F8F5A" />
    </svg>
  );
}
