'use client';

import { useState } from 'react';

import { apiFetch } from '@/lib/api-client';

import type { DragEvent } from 'react';

export interface UploadedMedia {
  id: string;
  url: string;
  alt: string;
  variants: Record<string, { width: number; url: string }>;
}

export function useMediaUpload(): {
  alt: string;
  setAlt: (v: string) => void;
  file: File | null;
  setFile: (f: File | null) => void;
  uploaded: UploadedMedia | null;
  error: string | null;
  handleDrop: (event: DragEvent<HTMLDivElement>) => void;
  handleUpload: () => Promise<void>;
} {
  const [alt, setAlt] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploaded, setUploaded] = useState<UploadedMedia | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrop = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    const dropped = event.dataTransfer.files[0];
    if (dropped) {
      setFile(dropped);
    }
  };

  const handleUpload = async (): Promise<void> => {
    if (!file || !alt.trim()) {
      setError('Selecciona una imagen y escribe el texto alternativo.');
      return;
    }
    setError(null);
    const body = new FormData();
    body.append('file', file);
    body.append('alt', alt.trim());
    const result = await apiFetch<UploadedMedia>({
      path: '/admin/media',
      method: 'POST',
      body,
      auth: true,
    });
    setUploaded(result);
  };

  return { alt, setAlt, file, setFile, uploaded, error, handleDrop, handleUpload };
}
