import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Isotipo } from '@/components/brand';
import { formatShortDate, readingMinutes } from '@/lib/format';

import type { Post } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const TINTS = ['bg-blob-terracota/40', 'bg-blob-ocre/40', 'bg-blob-oliva/40'] as const;

export interface ArticleCardProps {
  post: Post;
  index: number;
}

export function ArticleCard({ post, index }: ArticleCardProps): ReactElement {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-base card-lift card-neutral group flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] md:w-[340px]"
    >
      <div className={`relative flex h-44 items-center justify-center ${TINTS[index % 3] ?? ''}`}>
        {post.coverImage ? (
          <Image src={post.coverImage.url} alt={post.coverImage.alt} fill sizes="340px" className="object-cover" />
        ) : (
          <Isotipo size={64} />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          Escrito por Sandra
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="text-xs text-muted">
          {formatShortDate(post.publishedAt ?? post.createdAt)} · {readingMinutes(post.content)} min de lectura
        </span>
        <h3 className="font-serif text-2xl leading-tight text-ink">{post.title}</h3>
        <p className="line-clamp-3 text-sm text-ink-soft">{post.excerpt}</p>
        <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-terracota-cta">
          Leer <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
