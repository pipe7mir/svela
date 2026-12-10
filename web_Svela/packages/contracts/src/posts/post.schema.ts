import { z } from 'zod';

import { ImageSchema, SeoSchema, SlugSchema } from '../common';

export const PostStatusSchema = z.enum(['draft', 'published', 'archived']);

export const PostSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(160),
  slug: SlugSchema,
  excerpt: z.string().min(1).max(320),
  content: z.string().min(1),
  coverImage: ImageSchema.optional(),
  tags: z.array(z.string().min(1)).default([]),
  status: PostStatusSchema.default('draft'),
  seo: SeoSchema,
  publishedAt: z.coerce.date().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const CreatePostSchema = PostSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const UpdatePostSchema = CreatePostSchema.partial();

export type PostStatus = z.infer<typeof PostStatusSchema>;
export type Post = z.infer<typeof PostSchema>;
export type CreatePost = z.infer<typeof CreatePostSchema>;
export type UpdatePost = z.infer<typeof UpdatePostSchema>;
