import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Heading, Island, Text } from '@/components/ui';
import { formatShortDate } from '@/lib/format';

import type { Post } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface PostRowProps {
  post: Post;
}

export function PostRow({ post }: PostRowProps): ReactElement {
  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <Island size="sm" tone="glass" interactive className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted">
            {formatShortDate(post.publishedAt ?? post.createdAt)}
          </span>
          <Heading as="h3" size="sub">
            {post.title}
          </Heading>
          <Text size="sm" tone="muted">
            {post.excerpt}
          </Text>
        </div>
        <ArrowRight size={18} strokeWidth={1.5} className="shrink-0 text-terracota-cta" />
      </Island>
    </Link>
  );
}
