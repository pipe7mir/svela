'use client';

import { Button, Field, Input, Textarea } from '@/components/ui';

import { RichTextToolbar } from './RichTextToolbar';

import type { CreatePost } from '@sandravela/contracts';
import type { ReactElement } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

export interface PostFormFieldsProps {
  register: UseFormRegister<CreatePost>;
  errors: FieldErrors<CreatePost>;
  isPending: boolean;
  uploading: boolean;
  onUploadCover: (file: File) => Promise<void>;
  onUploadInline: (file: File) => Promise<void>;
  onInsertSnippet: (snippet: string) => void;
}

export function PostFormFields({
  register,
  errors,
  isPending,
  uploading,
  onUploadCover,
  onUploadInline,
  onInsertSnippet,
}: PostFormFieldsProps): ReactElement {
  return (
    <div className="flex flex-col gap-3">
      <Field label="Imagen de portada" htmlFor="post-cover">
        <input id="post-cover" type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onUploadCover(f); }} className="text-xs" />
      </Field>
      <Field label="Título" htmlFor="post-title" error={errors.title?.message}>
        <Input id="post-title" {...register('title')} />
      </Field>
      <Field label="Slug (URL)" htmlFor="post-slug" error={errors.slug?.message}>
        <Input id="post-slug" placeholder="nuevo-articulo" {...register('slug')} />
      </Field>
      <Field label="Entradilla / Extracto" htmlFor="post-excerpt" error={errors.excerpt?.message}>
        <Input id="post-excerpt" {...register('excerpt')} />
      </Field>
      <RichTextToolbar onInsertSnippet={onInsertSnippet} onUploadInlineImage={onUploadInline} uploading={uploading} />
      <Field label="Cuerpo del artículo" htmlFor="post-content" error={errors.content?.message}>
        <Textarea id="post-content" className="min-h-[220px]" {...register('content')} />
      </Field>
      <Button type="submit" disabled={isPending} className="w-fit">
        {isPending ? 'Publicando...' : 'Publicar artículo'}
      </Button>
    </div>
  );
}
