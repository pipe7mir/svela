'use client';

import { Text } from '@/components/ui';

import type { DragEvent, ReactElement } from 'react';

export interface MediaDropZoneProps {
  fileName?: string | undefined;
  onFile: (file: File | null) => void;
  onDrop: (event: DragEvent<HTMLDivElement>) => void;
}

export function MediaDropZone({ fileName, onFile, onDrop }: MediaDropZoneProps): ReactElement {
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={onDrop}
      className="rounded-2xl border border-dashed border-ink/25 p-6 text-center text-sm"
    >
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          onFile(e.target.files?.[0] ?? null);
        }}
      />
      <Text size="sm" tone="muted" className="mt-2">
        {fileName ?? 'Arrastra una imagen aquí o selecciónala'}
      </Text>
    </div>
  );
}
