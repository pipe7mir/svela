import { CustomDecorator, SetMetadata } from '@nestjs/common';

export const PUBLIC_CACHE_SECONDS_KEY = 'publicCacheSeconds';
export const DEFAULT_PUBLIC_CACHE_SECONDS = 60;

export function PublicCache(
  seconds = DEFAULT_PUBLIC_CACHE_SECONDS,
): CustomDecorator {
  return SetMetadata(PUBLIC_CACHE_SECONDS_KEY, seconds);
}
