import type { Post as PrismaPost } from '@prisma/client';
import type { Image, Post, Seo } from '@sandravela/contracts';

export function toPostContract(entity: PrismaPost): Post {
  return {
    id: entity.id,
    title: entity.title,
    slug: entity.slug,
    excerpt: entity.excerpt,
    content: entity.content,
    ...(entity.coverImage !== null ? { coverImage: entity.coverImage as unknown as Image } : {}),
    tags: entity.tags,
    status: entity.status,
    seo: entity.seo as unknown as Seo,
    ...(entity.publishedAt !== null ? { publishedAt: entity.publishedAt } : {}),
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
