import { Reveal } from '@/components/motion';
import { Button, Heading, Text } from '@/components/ui';
import { RECOMMENDED_READINGS } from '@/config';
import { ArticleCard } from '@/features/readings/ArticleCard';
import { ExternalCard } from '@/features/readings/ExternalCard';
import { ReadingsCarousel } from '@/features/readings/ReadingsCarousel';

import type { Post } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface ReadingsSectionProps {
  posts: Post[];
}

export function ReadingsSection({ posts }: ReadingsSectionProps): ReactElement {
  return (
    <section id="lecturas" className="mx-auto mt-24 max-w-6xl px-4">
      <Reveal className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-3">
            <Heading size="section">Para leer con calma</Heading>
            <Text tone="muted">
              Lo que escribo para acompañarte entre sesiones y las lecturas que recomiendo a mis
              pacientes.
            </Text>
          </div>
          <Button href="/blog" variant="glass">
            Ver todas las lecturas
          </Button>
        </div>
        <ReadingsCarousel>
          {posts.map((post, i) => (
            <ArticleCard key={post.id} post={post} index={i} />
          ))}
          {RECOMMENDED_READINGS.map((reading) => (
            <ExternalCard key={reading.url} reading={reading} />
          ))}
        </ReadingsCarousel>
      </Reveal>
    </section>
  );
}
