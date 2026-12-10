'use client';

import { Eye, PenLine } from 'lucide-react';
import { useState } from 'react';

import { FormSection } from '@/components/admin';
import { Button } from '@/components/ui';

import { MagazineArticleView } from './MagazineArticleView';
import { PostFormFields } from './PostFormFields';
import { usePostEditor } from './usePostEditor';

import type { ReactElement } from 'react';

export function PostEditorForm(): ReactElement {
  const [mode, setMode] = useState<'write' | 'preview'>('write');
  const { form, isPending, uploading, uploadImage, insertSnippet, submitPost } = usePostEditor();
  const [title, excerpt, content, coverImage, tags] = form.watch([
    'title',
    'excerpt',
    'content',
    'coverImage',
    'tags',
  ]);

  return (
    <FormSection title="Editor editorial de revista" description="Escribe, inserta imágenes y previsualiza.">
      <div className="mb-4 flex gap-2">
        <Button variant={mode === 'write' ? 'primary' : 'glass'} onClick={() => { setMode('write'); }}>
          <PenLine size={15} strokeWidth={1.5} /> Escribir
        </Button>
        <Button variant={mode === 'preview' ? 'primary' : 'glass'} onClick={() => { setMode('preview'); }}>
          <Eye size={15} strokeWidth={1.5} /> Vista previa revista
        </Button>
      </div>
      {mode === 'preview' ? (
        <MagazineArticleView title={title} excerpt={excerpt} content={content} tags={tags} coverImage={coverImage} />
      ) : (
        <form onSubmit={(e) => void form.handleSubmit(submitPost)(e)}>
          <PostFormFields
            register={form.register}
            errors={form.formState.errors}
            isPending={isPending}
            uploading={uploading}
            onUploadCover={(f) => uploadImage(f, 'cover')}
            onUploadInline={(f) => uploadImage(f, 'inline')}
            onInsertSnippet={insertSnippet}
          />
        </form>
      )}
    </FormSection>
  );
}
