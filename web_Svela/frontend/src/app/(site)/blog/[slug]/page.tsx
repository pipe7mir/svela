import { notFound } from 'next/navigation';

import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata } from '@/config';
import { MagazineArticleView } from '@/features/posts/MagazineArticleView';
import { getPublicPostBySlug } from '@/features/public-data';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  return buildPageMetadata({
    title: post?.seo.title ?? 'Artículo',
    description: post?.seo.description ?? 'Artículo de psicología clínica.',
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<ReactElement> {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto mt-10 max-w-4xl px-4">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          datePublished: (post.publishedAt ?? post.createdAt).toString(),
        }}
      />
      <MagazineArticleView
        title={post.title}
        excerpt={post.excerpt}
        content={post.content}
        tags={post.tags}
        coverImage={post.coverImage}
        publishedAt={post.publishedAt ?? post.createdAt}
      />
    </div>
  );
}
