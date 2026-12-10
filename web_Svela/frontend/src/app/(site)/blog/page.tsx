import { PostRow } from '@/components/patterns';
import { Heading, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getPublicPosts } from '@/features/public-data';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog',
  description: 'Artículos y reflexiones sobre salud mental y psicología clínica.',
  path: '/blog',
});

export default async function BlogPage(): Promise<ReactElement> {
  const result = await getPublicPosts(1, 12);

  return (
    <section className="mx-auto mt-10 flex max-w-4xl flex-col gap-6 px-4">
      <Heading as="h1" size="section">
        Blog clínico
      </Heading>
      <Text tone="muted">Recursos y lecturas para tu bienestar emocional.</Text>
      <div className="flex flex-col gap-4">
        {result.items.map((post) => (
          <PostRow key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
