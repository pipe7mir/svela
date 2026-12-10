'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { CreatePostSchema } from '@sandravela/contracts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { apiFetch } from '@/lib/api-client';

import type { CreatePost, Image as ImageContract, Post } from '@sandravela/contracts';

const DEFAULT_POST: Partial<CreatePost> = {
  tags: ['bienestar'],
  status: 'published',
  seo: { title: 'Artículo', description: 'Artículo clínico', noIndex: false },
};

async function uploadMediaFile(file: File, alt: string): Promise<ImageContract> {
  const body = new FormData();
  body.append('file', file);
  body.append('alt', alt);
  const res = await apiFetch<{ url: string; width: number; height: number; alt: string }>({
    path: '/admin/media',
    method: 'POST',
    body,
    auth: true,
  });
  return { url: res.url, alt: res.alt, width: res.width, height: res.height };
}

export function usePostEditor(): {
  form: ReturnType<typeof useForm<CreatePost>>;
  isPending: boolean;
  uploading: boolean;
  uploadImage: (file: File, target: 'cover' | 'inline') => Promise<void>;
  insertSnippet: (snippet: string) => void;
  submitPost: (vals: CreatePost) => Promise<void>;
} {
  const [uploading, setUploading] = useState(false);
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: (body: CreatePost) =>
      apiFetch<Post>({ path: '/admin/posts', method: 'POST', body, auth: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'posts'] }),
  });
  const form = useForm<CreatePost>({ resolver: zodResolver(CreatePostSchema), defaultValues: DEFAULT_POST });
  const insertSnippet = (snippet: string): void => {
    form.setValue('content', `${form.getValues('content')}${snippet}`, { shouldDirty: true });
  };
  const uploadImage = async (file: File, target: 'cover' | 'inline'): Promise<void> => {
    setUploading(true);
    try {
      const img = await uploadMediaFile(file, form.getValues('title') || file.name);
      if (target === 'cover') {
        form.setValue('coverImage', img, { shouldDirty: true });
      } else {
        insertSnippet(`\n![${img.alt}](${img.url})\n`);
      }
    } finally {
      setUploading(false);
    }
  };
  const submitPost = async (vals: CreatePost): Promise<void> => {
    await create.mutateAsync(vals);
    form.reset(DEFAULT_POST);
  };
  return { form, isPending: create.isPending, uploading, uploadImage, insertSnippet, submitPost };
}
