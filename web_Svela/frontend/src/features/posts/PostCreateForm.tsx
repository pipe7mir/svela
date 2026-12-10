'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreatePostSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { FormSection } from '@/components/admin';
import { Button, Field, Input, Textarea } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import type { CreatePost, Post } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const DEFAULT_POST: Partial<CreatePost> = {
  tags: ['bienestar'],
  status: 'published',
  seo: { title: 'Artículo', description: 'Artículo clínico', noIndex: false },
};

export function PostCreateForm(): ReactElement {
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreatePost) =>
      apiFetch<Post>({ path: '/admin/posts', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'posts'] }),
  });
  const { register, handleSubmit, reset, formState } = useForm<CreatePost>({
    resolver: zodResolver(CreatePostSchema),
    defaultValues: DEFAULT_POST,
  });

  const onSubmit = async (vals: CreatePost): Promise<void> => {
    await create.mutateAsync(vals);
    reset();
  };

  return (
    <FormSection title="Nuevo artículo de blog">
      <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-3">
        <Field label="Título" htmlFor="post-title" error={formState.errors.title?.message}>
          <Input id="post-title" {...register('title')} />
        </Field>
        <Field label="Slug (URL)" htmlFor="post-slug" error={formState.errors.slug?.message}>
          <Input id="post-slug" placeholder="nuevo-articulo" {...register('slug')} />
        </Field>
        <Field label="Extracto" htmlFor="post-excerpt" error={formState.errors.excerpt?.message}>
          <Input id="post-excerpt" {...register('excerpt')} />
        </Field>
        <Field label="Contenido" htmlFor="post-content" error={formState.errors.content?.message}>
          <Textarea id="post-content" {...register('content')} />
        </Field>
        <Button type="submit" disabled={create.isPending} className="w-fit">
          {create.isPending ? 'Publicando...' : 'Publicar artículo'}
        </Button>
      </form>
    </FormSection>
  );
}
