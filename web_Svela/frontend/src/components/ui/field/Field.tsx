import type { ReactElement, ReactNode } from 'react';

export interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string | undefined;
  children: ReactNode;
}

export function Field({ label, htmlFor, error, children }: FieldProps): ReactElement {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <span role="alert" className="text-xs font-medium text-terracota-cta">
          {error}
        </span>
      ) : null}
    </div>
  );
}
