import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

const ALLOWED_TAGS = new Set([
  'promotions',
  'services',
  'plans',
  'posts',
  'faqs',
  'settings',
  'home',
]);

const HTTP_UNAUTHORIZED = 401;
const HTTP_BAD_REQUEST = 400;

export async function POST(request: Request): Promise<NextResponse> {
  const secret = request.headers.get('x-revalidate-secret');
  const expected = process.env.REVALIDATE_SECRET ?? 'dev-revalidate-secret';

  if (!secret || secret !== expected) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: HTTP_UNAUTHORIZED });
  }

  const body = (await request.json().catch(() => ({}))) as { tag?: string };
  if (!body.tag || !ALLOWED_TAGS.has(body.tag)) {
    return NextResponse.json({ message: 'Invalid tag' }, { status: HTTP_BAD_REQUEST });
  }

  revalidateTag(body.tag);
  return NextResponse.json({ revalidated: true, tag: body.tag });
}
