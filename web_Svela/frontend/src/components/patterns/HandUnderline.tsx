import type { ReactElement, ReactNode } from 'react';

export interface HandUnderlineProps {
  children: ReactNode;
}

/** Subrayado orgánico dibujado a mano bajo una palabra. Se anima al cargar. */
export function HandUnderline({ children }: HandUnderlineProps): ReactElement {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        preserveAspectRatio="none"
        className="absolute -bottom-2 left-0 h-3 w-full text-ocre"
      >
        <path
          d="M3 12C40 5 90 3 130 6s62 6 86 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="hand-underline"
        />
      </svg>
    </span>
  );
}
