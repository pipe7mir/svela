import type { ReactElement } from 'react';

export function BackgroundBlobs(): ReactElement {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="animate-breathe transform-gpu will-change-transform absolute left-1/2 top-[8%] h-[620px] w-[620px] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, var(--halo-sage) 0%, transparent 70%)' }}
      />
      <div className="bg-linen-grain absolute inset-0" />
    </div>
  );
}
