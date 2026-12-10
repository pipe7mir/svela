'use client';

import { FormSection } from '@/components/admin';
import { Button, Field, Heading, Input, Island, Text } from '@/components/ui';

import { MediaDropZone } from './MediaDropZone';
import { useMediaUpload } from './useMediaUpload';

import type { ReactElement } from 'react';

export function MediaUploader(): ReactElement {
  const { alt, setAlt, file, setFile, uploaded, error, handleDrop, handleUpload } =
    useMediaUpload();

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="section">
        Medios
      </Heading>
      <FormSection title="Subir imagen" description="Máximo 5 MB. Genera variantes WebP.">
        <MediaDropZone fileName={file?.name} onFile={setFile} onDrop={handleDrop} />
        <Field label="Texto alternativo (obligatorio)" htmlFor="media-alt">
          <Input id="media-alt" value={alt} onChange={(e) => { setAlt(e.target.value); }} />
        </Field>
        {error ? <span className="text-xs text-terracota-cta">{error}</span> : null}
        <Button onClick={() => { void handleUpload(); }} className="w-fit">
          Subir imagen
        </Button>
      </FormSection>
      {uploaded ? (
        <Island size="md" tone="glass">
          <Text size="sm">Subida correcta: {uploaded.url}</Text>
        </Island>
      ) : null}
    </div>
  );
}
