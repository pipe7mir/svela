'use client';

import { Heading2, Heading3, ImagePlus, List, Quote } from 'lucide-react';
import { useRef } from 'react';

import type { ChangeEvent, ReactElement } from 'react';

export interface RichTextToolbarProps {
  onInsertSnippet: (snippet: string) => void;
  onUploadInlineImage: (file: File) => Promise<void>;
  uploading: boolean;
}

const SNIPPETS = [
  { label: 'H2', snippet: '\n## Subtítulo\n', icon: Heading2 },
  { label: 'H3', snippet: '\n### Sección\n', icon: Heading3 },
  { label: 'Cita', snippet: '\n> Cita destacada del artículo.\n', icon: Quote },
  { label: 'Lista', snippet: '\n- Punto clave\n', icon: List },
] as const;

export function RichTextToolbar({
  onInsertSnippet,
  onUploadInlineImage,
  uploading,
}: RichTextToolbarProps): ReactElement {
  const fileRef = useRef<HTMLInputElement>(null);
  const handleFile = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (file) {
      void onUploadInlineImage(file);
    }
    e.target.value = '';
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-ink/10 bg-white/60 p-2">
      {SNIPPETS.map(({ label, snippet, icon: Icon }) => (
        <button key={label} type="button" onClick={() => { onInsertSnippet(snippet); }} className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-ink-soft hover:bg-white">
          <Icon size={14} strokeWidth={1.5} />
          {label}
        </button>
      ))}
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      <button type="button" disabled={uploading} onClick={() => { fileRef.current?.click(); }} className="inline-flex items-center gap-1.5 rounded-xl bg-blob-oliva/35 px-3 py-1.5 text-xs font-semibold text-oliva-text">
        <ImagePlus size={14} strokeWidth={1.5} />
        {uploading ? 'Subiendo...' : 'Insertar imagen'}
      </button>
    </div>
  );
}
