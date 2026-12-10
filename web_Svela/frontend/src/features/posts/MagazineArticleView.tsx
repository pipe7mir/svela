import Image from 'next/image';

import { Heading, Island, Pill } from '@/components/ui';
import { formatShortDate } from '@/lib/format';

import { estimateReadingMinutes, parseArticleBlocks } from './markdown-blocks';

import type { ArticleBlock } from './markdown-blocks';
import type { Image as ImageContract } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface MagazineArticleViewProps {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImage?: ImageContract | undefined;
  publishedAt?: Date | string | undefined;
}

function renderBlock(block: ArticleBlock, index: number): ReactElement {
  if (block.kind === 'h2') {
    return <h2 key={index} className="mt-4 font-serif text-3xl text-ink">{block.text}</h2>;
  }
  if (block.kind === 'h3') {
    return <h3 key={index} className="mt-2 font-serif text-2xl text-ink">{block.text}</h3>;
  }
  if (block.kind === 'quote') {
    return <blockquote key={index} className="border-l-2 border-terracota pl-5 font-serif text-xl italic text-ink">{block.text}</blockquote>;
  }
  if (block.kind === 'list') {
    return <ul key={index} className="list-disc space-y-1.5 pl-6 text-ink-soft">{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
  }
  if (block.kind === 'image') {
    return (
      <figure key={index} className="my-4 overflow-hidden rounded-[24px]">
        <Image src={block.url} alt={block.alt} width={800} height={450} unoptimized className="max-h-96 w-full object-cover" />
        {block.alt ? <figcaption className="mt-2 text-center text-xs text-muted">{block.alt}</figcaption> : null}
      </figure>
    );
  }
  return <p key={index} className="text-base leading-[1.75] text-ink-soft">{block.text}</p>;
}

export function MagazineArticleView({
  title,
  excerpt,
  content,
  tags,
  coverImage,
  publishedAt,
}: MagazineArticleViewProps): ReactElement {
  const blocks = parseArticleBlocks(content);
  const minutes = estimateReadingMinutes(content);

  return (
    <Island as="article" size="lg" tone="glass-strong" className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Pill tone="oliva">{tags[0] ?? 'Editorial'}</Pill>
        <span>•</span>
        <span>{formatShortDate(publishedAt ?? new Date())}</span>
        <span>•</span>
        <span>{String(minutes)} min de lectura</span>
      </div>
      <Heading as="h1" size="section">{title || 'Título de tu publicación'}</Heading>
      <p className="font-serif text-xl italic leading-relaxed text-ink-soft">{excerpt || 'Bajada o entradilla editorial del artículo.'}</p>
      {coverImage ? <Image src={coverImage.url} alt={coverImage.alt} width={960} height={480} unoptimized className="max-h-[420px] w-full rounded-[28px] object-cover" /> : null}
      <div className="flex flex-col gap-4 border-t border-ink/10 pt-6">
        {blocks.map(renderBlock)}
      </div>
    </Island>
  );
}
